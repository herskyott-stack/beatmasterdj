import { router, Stack } from "expo-router";
import type { ReactNode } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";

import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { useBooking } from "@/lib/booking";
import { readable } from "@/lib/layout";

import { useHeader } from "./header";
import { BottomBar, Skeleton } from "./parts";

/**
 * One step of the booking: the native bar, the step count, scrolling content and the pinned action.
 * Without a chosen package it sends the person back to pick one.
 */
export function BookingStep({
  title,
  step,
  children,
  footer,
}: {
  title: string;
  step: number;
  children: ReactNode;
  footer: ReactNode;
}) {
  const header = useHeader(title);
  const { catalog, reloadCatalog, selected } = useBooking();

  let body: ReactNode = children;
  let bar: ReactNode = footer;
  if (!selected) {
    bar = null;
    body =
      catalog.status === "loading" ? (
        <View className="gap-item">
          <Skeleton className="h-[72px]" />
          <Skeleton className="h-[72px]" />
          <Skeleton className="h-[72px]" />
        </View>
      ) : catalog.status === "error" ? (
        <View className="gap-item">
          <Text className="font-body-semi">Your booking didn't load</Text>
          <Text className="text-[15px] leading-[21px] text-muted-foreground">Check your connection and try again.</Text>
          <Button onPress={reloadCatalog}>Try again</Button>
        </View>
      ) : (
        <View className="gap-item">
          <Text className="font-body-semi">Pick a package to start your booking</Text>
          <Button onPress={() => router.replace("/")}>See packages</Button>
        </View>
      );
  }

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : "height"}>
      <View className="flex-1 bg-background">
        <Stack.Screen options={header} />
        <ScrollView
          contentInsetAdjustmentBehavior="automatic"
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={[readable, { padding: 20, gap: 12 }]}
        >
          <Text variant="caption">Step {step} of 4</Text>
          {body}
        </ScrollView>
        {bar ? <BottomBar>{bar}</BottomBar> : null}
      </View>
    </KeyboardAvoidingView>
  );
}
