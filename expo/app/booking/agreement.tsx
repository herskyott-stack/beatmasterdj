import { router } from "expo-router";
import { useState } from "react";
import { View } from "react-native";

import { BookingStep } from "@/components/app/BookingStep";
import { Toggle } from "@/components/native";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Text } from "@/components/ui/Text";
import { agreementSections } from "@/lib/agreement";
import { useBooking } from "@/lib/booking";
import { clockTime, longDate, money } from "@/lib/format";

export default function AgreementScreen() {
  const { draft, selected, selectedAddons, totals } = useBooking();
  const [agreed, setAgreed] = useState(false);
  const [signature, setSignature] = useState("");
  const [checked, setChecked] = useState(false);
  const d = draft.details;

  const facts: [string, string][] = selected && totals
    ? [
        ["Client", `${d.firstName} ${d.lastName}`],
        ["Event date", longDate(d.eventDate)],
        ["Event time", clockTime(d.eventTime) || "To be decided"],
        ["Location", d.eventLocation],
        ["Package", `${selected.category.title}, ${selected.pkg.name} (${money(selected.pkg.price)})`],
        ...(selectedAddons.length ? [["Add-ons", selectedAddons.map((a) => a.name).join(", ")] as [string, string]] : []),
        ["Total with HST", money(totals.total)],
      ]
    : [];

  const signed = signature.trim().length >= 2;
  const next = () => {
    setChecked(true);
    if (!agreed || !signed) return;
    router.push({ pathname: "/booking/payment", params: { signature: signature.trim() } });
  };

  return (
    <BookingStep title="Service agreement" step={3} footer={<Button onPress={next}>Sign and continue to payment</Button>}>
      <Text className="font-display text-[28px] leading-[34px]">Beatmaster DJ services agreement</Text>
      <View className="rounded-card bg-card p-inset">
        {facts.map(([label, value]) => (
          <View key={label} className="flex-row gap-item py-[5px]">
            <Text className="w-[104px] text-[15px] leading-[21px] text-muted-foreground">{label}</Text>
            <Text className="flex-1 text-[15px] leading-[21px]">{value}</Text>
          </View>
        ))}
      </View>
      {totals
        ? agreementSections(totals.deposit, totals.balance).map((section) => (
            <View key={section.title} className="gap-inline pt-stack">
              <Text className="font-body-semi text-[15px] leading-[21px]">{section.title}</Text>
              <Text className="text-[15px] leading-[22px] text-muted-foreground">{section.body}</Text>
            </View>
          ))
        : null}

      <View className="mt-group gap-item rounded-card bg-card p-inset">
        <Toggle
          label="I agree to these terms"
          detail="I understand the 50% deposit is non-refundable."
          value={agreed}
          onChange={setAgreed}
        />
        {checked && !agreed ? (
          <Text className="text-[13px] leading-[18px] text-destructive">Agree to the terms to continue</Text>
        ) : null}
        <View className="gap-inline">
          <Text className="font-body-medium text-[15px] leading-[21px]">Sign by typing your full name</Text>
          <Input
            accessibilityLabel="Signature: your full legal name"
            value={signature}
            onChangeText={setSignature}
            placeholder="Your full legal name"
            autoCapitalize="words"
            autoComplete="name"
            textContentType="name"
            className="font-display-italic text-[20px]"
          />
          {checked && !signed ? (
            <Text className="text-[13px] leading-[18px] text-destructive">Type your full name to sign</Text>
          ) : signed ? (
            <Text variant="caption">Signed on {longDate(new Date().toLocaleDateString("en-CA"))}</Text>
          ) : null}
        </View>
      </View>
    </BookingStep>
  );
}
