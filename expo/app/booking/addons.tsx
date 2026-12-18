import { router } from "expo-router";
import type { AndroidSymbol, SFSymbol } from "expo-symbols";
import { Pressable, View } from "react-native";

import { BookingStep } from "@/components/app/BookingStep";
import { Icon } from "@/components/app/Icon";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { useBooking } from "@/lib/booking";
import { money } from "@/lib/format";
import { tick } from "@/lib/haptics";
import { useThemeColors } from "@/lib/theme";
import { cn } from "@/lib/utils";

const icons: Record<string, { sf: SFSymbol; md: AndroidSymbol }> = {
  "cold-sparklers": { sf: "sparkles", md: "auto_awesome" },
  "photo-booth-basic": { sf: "camera", md: "photo_camera" },
  "photo-booth-prints": { sf: "camera", md: "photo_camera" },
  "extra-hours": { sf: "clock", md: "schedule" },
  karaoke: { sf: "mic", md: "mic" },
  "dry-ice": { sf: "wind", md: "air" },
};
const other = { sf: "plus", md: "add" } as const;

export default function AddonsScreen() {
  const { catalog, draft, toggleAddon, totals, selected } = useBooking();
  const c = useThemeColors();
  const addons = catalog.data?.addons ?? [];

  return (
    <BookingStep
      title="Add-ons"
      step={1}
      footer={
        <View className="gap-stack">
          <Text className="text-center text-[15px] leading-[21px] text-muted-foreground">
            {selected ? `${selected.pkg.name} package` : ""}
            {draft.addonIds.length ? ` + ${draft.addonIds.length} add-on${draft.addonIds.length > 1 ? "s" : ""}` : ""}
            {totals ? ` · ${money(totals.subtotal)} + HST` : ""}
          </Text>
          <Button onPress={() => router.push("/booking/details")}>
            {draft.addonIds.length ? "Continue" : "Continue without add-ons"}
          </Button>
        </View>
      }
    >
      <Text className="font-display text-[28px] leading-[34px]">Anything extra for the night?</Text>
      <View className="gap-item pt-stack">
        {addons.map((addon) => {
          const on = draft.addonIds.includes(addon.id);
          const icon = icons[addon.id] ?? other;
          return (
            <Pressable
              key={addon.id}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: on }}
              accessibilityLabel={`${addon.name}, ${money(addon.price)} plus HST`}
              onPress={() => {
                tick();
                toggleAddon(addon.id);
              }}
              className={cn(
                "min-h-[72px] flex-row items-start gap-item rounded-card border-hairline bg-card p-inset active:opacity-80",
                on ? "border-primary bg-secondary" : "border-border",
              )}
            >
              <View className="pt-[2px]">
                <Icon sf={icon.sf} md={icon.md} size={22} color={c.primary} />
              </View>
              <View className="flex-1 gap-inline">
                <Text className="font-body-semi">{addon.name}</Text>
                <Text className="text-[15px] leading-[21px] text-muted-foreground">{addon.description}</Text>
                <Text className="font-display text-[20px] leading-[26px]">
                  {money(addon.price)} <Text variant="caption">+ HST</Text>
                </Text>
              </View>
              <Icon
                key={on ? "on" : "off"}
                sf={on ? "checkmark.circle.fill" : "circle"}
                md={on ? "check_circle" : "circle"}
                size={26}
                color={on ? c.primary : c.border}
              />
            </Pressable>
          );
        })}
      </View>
    </BookingStep>
  );
}
