import { router, useLocalSearchParams } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import { useState } from "react";
import { ActivityIndicator, View } from "react-native";

import { BookingStep } from "@/components/app/BookingStep";
import { Price, SumRow } from "@/components/app/parts";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { ApiError, createBookingCheckout } from "@/lib/api.gen";
import { useBooking } from "@/lib/booking";
import { clockTime, money } from "@/lib/format";
import { useThemeColors } from "@/lib/theme";

export default function PaymentScreen() {
  const { signature } = useLocalSearchParams<{ signature?: string }>();
  const { draft, selected, selectedAddons, totals, setPending } = useBooking();
  const c = useThemeColors();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const pay = async () => {
    if (!selected || !totals || busy) return;
    if (!signature) {
      router.back();
      return;
    }
    setBusy(true);
    setError(null);
    const d = draft.details;
    try {
      const checkout = await createBookingCheckout({
        packageId: selected.pkg.id,
        addonIds: draft.addonIds,
        firstName: d.firstName.trim(),
        lastName: d.lastName.trim(),
        email: d.email.trim(),
        phone: d.phone.trim(),
        eventDate: d.eventDate,
        eventLocation: d.eventLocation.trim(),
        signature,
        agreed: true,
        ...(d.eventTime ? { eventTime: clockTime(d.eventTime) } : {}),
        ...(d.eventType.trim() ? { eventType: d.eventType.trim() } : {}),
        ...(d.notes.trim() ? { notes: d.notes.trim() } : {}),
      });
      setPending({
        sessionId: checkout.sessionId,
        checkoutUrl: checkout.checkoutUrl,
        deposit: checkout.deposit,
        balance: checkout.balance,
        packageName: `${selected.category.title}, ${selected.pkg.name}`,
      });
      await WebBrowser.openBrowserAsync(checkout.checkoutUrl);
      router.replace("/booking/confirmed");
    } catch (e) {
      setError(
        e instanceof ApiError && e.status === 429
          ? "Too many tries in a row. Wait a few minutes, then try again."
          : e instanceof ApiError && e.status === 400
            ? "Something in your booking needs another look. Go back and check your details."
            : "The payment page didn't open. Check your connection and try again, or call Jake at 613-837-4488.",
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <BookingStep
      title="Deposit"
      step={4}
      footer={
        <View className="gap-stack">
          {error ? <Text className="text-center text-[15px] leading-[21px] text-destructive">{error}</Text> : null}
          {busy ? (
            <View className="min-h-[52px] flex-row items-center justify-center gap-stack rounded-control bg-primary">
              <ActivityIndicator color={c.primaryForeground} />
              <Text className="font-body-semi text-primary-foreground">Opening secure payment</Text>
            </View>
          ) : (
            <Button onPress={() => void pay()}>{totals ? `Pay ${money(totals.deposit)} deposit` : "Pay deposit"}</Button>
          )}
          <Text variant="caption" className="text-center">
            Card payment by Stripe opens in your browser.
          </Text>
        </View>
      }
    >
      {selected && totals ? (
        <>
          <Text className="text-[15px] leading-[21px] text-muted-foreground">Due today to secure your date</Text>
          <Price amount={totals.deposit} size={56} hst={false} />
          <View className="mt-item rounded-card bg-card p-inset">
            <SumRow label={`${selected.category.title}, ${selected.pkg.name} package`} value={money(selected.pkg.price)} />
            {selectedAddons.map((addon) => (
              <SumRow key={addon.id} label={addon.name} value={money(addon.price)} muted />
            ))}
            <View className="my-stack h-hairline bg-border" />
            <SumRow label="Subtotal" value={money(totals.subtotal)} />
            <SumRow label="HST (13%)" value={money(totals.hst)} />
            <SumRow label="Total" value={money(totals.total)} strong />
            <View className="my-stack h-hairline bg-border" />
            <SumRow label="Deposit today (50%)" value={money(totals.deposit)} strong />
            <SumRow label="Balance on the day of your event" value={money(totals.balance)} muted />
          </View>
          <Text variant="caption" className="pt-stack">
            Your booking is confirmed once the deposit is received. You'll get a confirmation email within 24 hours.
          </Text>
        </>
      ) : null}
    </BookingStep>
  );
}
