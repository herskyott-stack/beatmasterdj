import { router, Stack } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import { useCallback, useEffect, useState } from "react";
import { AppState, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useHeader } from "@/components/app/header";
import { Icon } from "@/components/app/Icon";
import { Skeleton, SumRow } from "@/components/app/parts";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { getBookingPaymentStatus } from "@/lib/api.gen";
import { useBooking } from "@/lib/booking";
import { longDate, money } from "@/lib/format";
import { success } from "@/lib/haptics";
import { readable } from "@/lib/layout";
import { useThemeColors } from "@/lib/theme";

type Status = "checking" | "paid" | "unpaid" | "failed";

export default function ConfirmedScreen() {
  const { draft, reset } = useBooking();
  const pending = draft.pending;
  const c = useThemeColors();
  const insets = useSafeAreaInsets();
  const [status, setStatus] = useState<Status>("checking");
  const header = useHeader(status === "paid" ? "Booked" : "Deposit");
  const sessionId = pending?.sessionId;

  const check = useCallback(() => {
    if (!sessionId) return;
    setStatus((s) => (s === "paid" ? s : "checking"));
    getBookingPaymentStatus({ sessionId })
      .then((result) => {
        if (result.paid) success();
        setStatus((s) => (s === "paid" || result.paid ? "paid" : "unpaid"));
      })
      .catch(() => setStatus((s) => (s === "paid" ? s : "failed")));
  }, [sessionId]);

  // Checked on arrival and each time the person comes back from the payment page.
  useEffect(() => {
    check();
    const sub = AppState.addEventListener("change", (state) => {
      if (state === "active") check();
    });
    return () => sub.remove();
  }, [check]);

  const done = () => {
    reset();
    if (router.canDismiss()) router.dismissAll();
    router.replace("/");
  };

  let body;
  if (!pending) {
    body = (
      <View className="gap-item">
        <Text className="font-body-semi">There's no deposit waiting</Text>
        <Button onPress={() => router.replace("/")}>See packages</Button>
      </View>
    );
  } else if (status === "paid") {
    body = (
      <View className="items-center gap-item pt-pause">
        <Icon sf="checkmark.circle.fill" md="check_circle" size={64} color={c.primary} />
        <Text className="text-center font-display text-[34px] leading-[41px]">Your date is secured</Text>
        <Text className="text-center text-muted-foreground">
          {draft.details.eventDate ? `${longDate(draft.details.eventDate)}. ` : ""}
          Jake has your booking and will be in touch within 24 hours.
        </Text>
        <View className="mt-item w-full rounded-card bg-card p-inset">
          <SumRow label={`${pending.packageName} package`} value="" />
          <SumRow label="Deposit paid" value={money(pending.deposit)} strong />
          <SumRow label="Balance on the day of your event" value={money(pending.balance)} muted />
        </View>
        <Text className="pt-group text-center font-display text-[20px] leading-[26px] text-primary">Beatmaster DJ</Text>
        <View className="w-full pt-item">
          <Button onPress={done}>Done</Button>
        </View>
      </View>
    );
  } else if (status === "checking") {
    body = (
      <View className="gap-item">
        <Text className="text-muted-foreground">Checking your payment</Text>
        <Skeleton className="h-[44px] w-2/3" />
        <Skeleton className="h-[120px] rounded-card" />
      </View>
    );
  } else {
    body = (
      <View className="gap-item">
        <Text className="font-display text-[28px] leading-[34px]">
          {status === "failed" ? "The payment couldn't be checked" : "Your deposit hasn't come through yet"}
        </Text>
        <Text className="text-muted-foreground">
          {status === "failed"
            ? "Check your connection and try again."
            : `Your date is held once the ${money(pending.deposit)} deposit is paid. Jake already has your booking details.`}
        </Text>
        <Button onPress={() => void WebBrowser.openBrowserAsync(pending.checkoutUrl).then(check)}>
          {`Pay ${money(pending.deposit)} deposit`}
        </Button>
        <Button variant="tinted" onPress={check}>
          I've paid, check again
        </Button>
        <Button variant="ghost" onPress={() => router.replace("/booking/addons")}>
          Change my booking
        </Button>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-background">
      <Stack.Screen options={{ ...header, headerBackVisible: status !== "paid" }} />
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={[readable, { padding: 20, paddingBottom: insets.bottom + 32 }]}
      >
        {body}
      </ScrollView>
    </View>
  );
}
