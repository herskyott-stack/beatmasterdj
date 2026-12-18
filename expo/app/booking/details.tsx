import { router } from "expo-router";
import { useState } from "react";
import { View, type TextInputProps } from "react-native";

import { BookingStep } from "@/components/app/BookingStep";
import { DateField } from "@/components/native";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Text } from "@/components/ui/Text";
import { useBooking, type Details } from "@/lib/booking";
import { fromDateKey, toDateKey } from "@/lib/format";

const required: (keyof Details)[] = ["firstName", "lastName", "email", "phone", "eventDate", "eventLocation"];

function problem(key: keyof Details, value: string): string | null {
  const v = value.trim();
  if (required.includes(key) && !v) return key === "eventDate" ? "Choose your event date" : "This is needed for your booking";
  if (key === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "That email doesn't look complete";
  if (key === "phone" && v.replace(/\D/g, "").length < 7) return "That phone number looks too short";
  return null;
}

function Field({
  label,
  error,
  ...input
}: { label: string; error: string | null | undefined } & TextInputProps) {
  return (
    <View className="gap-inline">
      <Text className="font-body-medium text-[15px] leading-[21px]">{label}</Text>
      <Input accessibilityLabel={label} {...input} />
      {error ? <Text className="text-[13px] leading-[18px] text-destructive">{error}</Text> : null}
    </View>
  );
}

export default function DetailsScreen() {
  const { draft, setDetails } = useBooking();
  const d = draft.details;
  const [checked, setChecked] = useState(false);
  const err = (key: keyof Details) => (checked ? problem(key, d[key]) : null);

  const date = fromDateKey(d.eventDate);
  const time = /^\d{1,2}:\d{2}$/.test(d.eventTime)
    ? new Date(2000, 0, 1, Number(d.eventTime.split(":")[0]), Number(d.eventTime.split(":")[1]))
    : null;

  const next = () => {
    setChecked(true);
    if (required.some((key) => problem(key, d[key])) || problem("email", d.email) || problem("phone", d.phone)) return;
    router.push("/booking/agreement");
  };

  return (
    <BookingStep title="Event details" step={2} footer={<Button onPress={next}>Continue to the agreement</Button>}>
      <Text className="font-display text-[28px] leading-[34px]">Tell Jake about your event</Text>
      <View className="gap-inset pt-stack">
        <Field label="First name" value={d.firstName} onChangeText={(firstName) => setDetails({ firstName })} error={err("firstName")} autoComplete="given-name" textContentType="givenName" autoCapitalize="words" />
        <Field label="Last name" value={d.lastName} onChangeText={(lastName) => setDetails({ lastName })} error={err("lastName")} autoComplete="family-name" textContentType="familyName" autoCapitalize="words" />
        <Field label="Email" value={d.email} onChangeText={(email) => setDetails({ email: email.trim() })} error={err("email")} keyboardType="email-address" autoComplete="email" textContentType="emailAddress" autoCapitalize="none" autoCorrect={false} />
        <Field label="Phone" value={d.phone} onChangeText={(phone) => setDetails({ phone })} error={err("phone")} keyboardType="phone-pad" autoComplete="tel" textContentType="telephoneNumber" />

        <View className="gap-inline rounded-card bg-card px-inset py-stack">
          {date ? (
            <DateField label="Event date" value={date} onChange={(next) => setDetails({ eventDate: toDateKey(next) })} />
          ) : (
            <Button
              variant="tinted"
              onPress={() => {
                // Start the picker a few months out: most dates are booked well ahead.
                const start = new Date();
                start.setMonth(start.getMonth() + 3);
                setDetails({ eventDate: toDateKey(start) });
              }}
            >
              Choose your event date
            </Button>
          )}
          {err("eventDate") ? <Text className="text-[13px] leading-[18px] text-destructive">{err("eventDate")}</Text> : null}
          {time ? (
            <DateField
              label="Start time"
              mode="time"
              value={time}
              onChange={(next) => setDetails({ eventTime: `${next.getHours()}:${String(next.getMinutes()).padStart(2, "0")}` })}
            />
          ) : (
            <Button variant="ghost" onPress={() => setDetails({ eventTime: "18:00" })}>
              Add a start time (optional)
            </Button>
          )}
        </View>

        <Field label="Venue or address" value={d.eventLocation} onChangeText={(eventLocation) => setDetails({ eventLocation })} error={err("eventLocation")} autoComplete="street-address" textContentType="fullStreetAddress" />
        <Field label="Kind of event (optional)" value={d.eventType} onChangeText={(eventType) => setDetails({ eventType })} error={null} placeholder="Wedding, birthday, staff party" />
        <Field label="Notes for Jake (optional)" value={d.notes} onChangeText={(notes) => setDetails({ notes })} error={null} multiline className="min-h-[96px]" textAlignVertical="top" />
      </View>
    </BookingStep>
  );
}
