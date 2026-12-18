import { Platform, View, type ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import type { ReactNode } from "react";

import { Text } from "@/components/ui/Text";
import { money } from "@/lib/format";
import { useAppColorScheme, useThemeColors } from "@/lib/theme";
import { cn } from "@/lib/utils";

import { Icon } from "./Icon";

/** The lift under a card: a soft shadow of the ink in light, none in the dark. */
export function useLift(): ViewStyle {
  const c = useThemeColors();
  if (useAppColorScheme() === "dark") return {};
  return { shadowColor: c.foreground, shadowOpacity: 0.07, shadowRadius: 14, shadowOffset: { width: 0, height: 5 }, elevation: 2 };
}

/** A price set like a place-card numeral, "+ HST" small on the same baseline. */
export function Price({ amount, size = 34, hst = true }: { amount: number; size?: number; hst?: boolean }) {
  return (
    <View style={{ flexDirection: "row", alignItems: "baseline", gap: 6 }}>
      <Text className="font-display text-foreground" style={{ fontSize: size, lineHeight: Math.round(size * 1.2) }}>
        {money(amount)}
      </Text>
      {hst ? <Text variant="caption">+ HST</Text> : null}
    </View>
  );
}

export function Stars({ size = 16 }: { size?: number }) {
  const c = useThemeColors();
  return (
    <View className="flex-row gap-[2px]" accessibilityLabel="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <Icon key={i} sf="star.fill" md="star" size={size} color={c.gold} />
      ))}
    </View>
  );
}

/** Label on the left, amount on the right. */
export function SumRow({ label, value, strong, muted }: { label: string; value: string; strong?: boolean; muted?: boolean }) {
  return (
    <View className="flex-row items-baseline justify-between gap-item py-[6px]">
      <Text className={cn("flex-1 text-[15px] leading-[22px]", strong && "font-body-semi text-[17px]", muted && "text-muted-foreground")}>
        {label}
      </Text>
      <Text
        className={cn("text-[15px] leading-[22px]", strong && "font-body-semi text-[17px]", muted && "text-muted-foreground")}
        style={{ fontVariant: ["tabular-nums"] }}
      >
        {value}
      </Text>
    </View>
  );
}

/** The action that stays in thumb reach under a booking step, above the home indicator. */
export function BottomBar({ children }: { children: ReactNode }) {
  const insets = useSafeAreaInsets();
  return (
    <View
      className="border-t-hairline border-border bg-background px-margin pt-item"
      style={{ paddingBottom: Math.max(insets.bottom, Platform.OS === "web" ? 16 : 12) + 4 }}
    >
      {children}
    </View>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <View className={cn("rounded-control bg-muted", className)} />;
}
