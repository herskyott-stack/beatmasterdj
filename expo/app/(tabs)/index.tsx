import { Image } from "expo-image";
import { router } from "expo-router";
import { useState } from "react";
import { FlatList, Pressable, ScrollView, View } from "react-native";

import { Icon } from "@/components/app/Icon";
import { Price, Skeleton, useLift } from "@/components/app/parts";
import { useTabInsets } from "@/components/app/useTabInsets";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { useBooking, type Category, type Package } from "@/lib/booking";
import { money } from "@/lib/format";
import { tick } from "@/lib/haptics";
import { categoryImage } from "@/lib/images";
import { readable } from "@/lib/layout";
import { useThemeColors } from "@/lib/theme";
import { cn } from "@/lib/utils";

const SHOWN_FEATURES = 4;

function PackageCard({ pkg }: { pkg: Package }) {
  const c = useThemeColors();
  const lift = useLift();
  const more = pkg.features.length - SHOWN_FEATURES;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${pkg.name} package, ${money(pkg.price)} flat fee. See what's included.`}
      onPress={() => router.push({ pathname: "/package/[id]", params: { id: pkg.id } })}
      className={cn(
        "mx-margin rounded-card border-hairline bg-card p-inset active:opacity-80",
        pkg.featured ? "border-gold" : "border-border",
      )}
      style={lift}
    >
      <View className="flex-row items-start justify-between gap-item">
        <View className="flex-1">
          <Text className="font-display text-[22px] leading-[28px]">{pkg.name}</Text>
          <Text className="mt-inline text-[15px] leading-[21px] text-muted-foreground">{pkg.description}</Text>
        </View>
        {pkg.featured ? (
          <View className="rounded-full bg-primary px-[10px] py-[4px]">
            <Text className="font-body-semi text-[13px] leading-[18px] text-primary-foreground">Most popular</Text>
          </View>
        ) : null}
      </View>
      <View className="mt-item">
        <Price amount={pkg.price} />
      </View>
      <View className="mt-item gap-stack">
        {pkg.features.slice(0, SHOWN_FEATURES).map((feature) => (
          <View key={feature} className="flex-row items-start gap-stack">
            <View className="pt-[2px]">
              <Icon sf="checkmark" md="check" size={16} color={c.primary} />
            </View>
            <Text className="flex-1 text-[15px] leading-[21px]">{feature}</Text>
          </View>
        ))}
      </View>
      <View className="mt-item flex-row items-center justify-between">
        <Text className="font-body-semi text-[15px] leading-[21px] text-primary">
          {more > 0 ? `${more} more included` : "See the details"}
        </Text>
        <Icon sf="chevron.right" md="chevron_right" size={16} color={c.primary} />
      </View>
    </Pressable>
  );
}

function CategoryChips({ categories, value, onChange }: { categories: Category[]; value: string; onChange: (id: string) => void }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, gap: 8 }}>
      {categories.map((category) => {
        const on = category.id === value;
        return (
          <Pressable
            key={category.id}
            accessibilityRole="button"
            accessibilityState={{ selected: on }}
            onPress={() => {
              tick();
              onChange(category.id);
            }}
            className={cn(
              "min-h-[44px] items-center justify-center rounded-full px-4 active:opacity-80",
              on ? "bg-primary" : "bg-secondary",
            )}
          >
            <Text className={cn("font-body-semi text-[15px] leading-[20px]", on ? "text-primary-foreground" : "text-secondary-foreground")}>
              {category.title}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

export default function PackagesScreen() {
  const { catalog, reloadCatalog, draft, selected } = useBooking();
  const pad = useTabInsets();
  const c = useThemeColors();
  const [categoryId, setCategoryId] = useState("weddings");

  const categories = catalog.data?.categories ?? [];
  const category = categories.find((cat) => cat.id === categoryId) ?? categories[0];
  const image = category ? categoryImage(category.id) : undefined;

  const header = (
    <View className="gap-item pb-item">
      <View className="px-margin">
        <Text className="font-display text-[34px] leading-[41px]">Packages</Text>
        <Text className="text-[15px] leading-[21px] text-muted-foreground">
          Pick your event, then the package that fits it.
        </Text>
      </View>
      {selected ? (
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push(draft.pending ? "/booking/confirmed" : "/booking/addons")}
          className="mx-margin min-h-[56px] flex-row items-center gap-item rounded-card bg-secondary px-inset py-item active:opacity-80"
        >
          <Icon sf="calendar" md="calendar_today" size={20} color={c.secondaryForeground} />
          <View className="flex-1">
            <Text className="font-body-semi text-[15px] leading-[21px] text-secondary-foreground">
              {draft.pending ? "Finish your deposit" : "Continue your booking"}
            </Text>
            <Text className="text-[13px] leading-[18px] text-secondary-foreground">
              {selected.category.title} · {selected.pkg.name}
            </Text>
          </View>
          <Icon sf="chevron.right" md="chevron_right" size={16} color={c.secondaryForeground} />
        </Pressable>
      ) : null}
      {category ? <CategoryChips categories={categories} value={category.id} onChange={setCategoryId} /> : null}
      {image ? (
        <View className="mx-margin overflow-hidden rounded-hero border-hairline border-border">
          <Image source={image} contentFit="cover" transition={200} style={{ width: "100%", aspectRatio: 16 / 9 }} accessibilityLabel={`${category?.title} event photo`} />
        </View>
      ) : null}
    </View>
  );

  const empty =
    catalog.status === "error" ? (
      <View className="mx-margin gap-item rounded-card bg-card p-inset">
        <Text className="font-body-semi">The packages didn't load</Text>
        <Text className="text-[15px] leading-[21px] text-muted-foreground">Check your connection and try again.</Text>
        <Button onPress={reloadCatalog}>Try again</Button>
      </View>
    ) : (
      <View className="mx-margin gap-item">
        <Skeleton className="h-[44px] w-2/3 rounded-full" />
        <Skeleton className="h-[190px] rounded-hero" />
        <Skeleton className="h-[230px] rounded-card" />
        <Skeleton className="h-[230px] rounded-card" />
      </View>
    );

  return (
    <FlatList
      className="flex-1 bg-background"
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={[readable, pad, { gap: 12 }]}
      data={category?.packages ?? []}
      keyExtractor={(pkg) => pkg.id}
      renderItem={({ item }) => <PackageCard pkg={item} />}
      ListHeaderComponent={header}
      ListEmptyComponent={empty}
      ListFooterComponent={
        category ? (
          <Text variant="caption" className="px-margin pt-stack text-center">
            Flat fee — no taxes added. A 50% deposit secures your date.
          </Text>
        ) : undefined
      }
    />
  );
}
