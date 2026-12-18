import { Image } from "expo-image";
import { router, Stack, useLocalSearchParams } from "expo-router";
import { ScrollView, View } from "react-native";

import { useHeader } from "@/components/app/header";
import { Icon } from "@/components/app/Icon";
import { BottomBar, Price, Skeleton } from "@/components/app/parts";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { useBooking } from "@/lib/booking";
import { impact } from "@/lib/haptics";
import { categoryImage } from "@/lib/images";
import { readable } from "@/lib/layout";
import { useThemeColors } from "@/lib/theme";

export default function PackageScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { catalog, reloadCatalog, choosePackage } = useBooking();
  const c = useThemeColors();

  const category = catalog.data?.categories.find((cat) => cat.packages.some((p) => p.id === id));
  const pkg = category?.packages.find((p) => p.id === id);
  const header = useHeader(category?.title ?? "Package");
  const image = category ? categoryImage(category.id) : undefined;

  if (!pkg || !category) {
    return (
      <View className="flex-1 bg-background">
        <Stack.Screen options={header} />
        <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={[readable, { padding: 20, gap: 12 }]}>
          {catalog.status === "loading" ? (
            <>
              <Skeleton className="h-[200px] rounded-hero" />
              <Skeleton className="h-[40px] w-1/2" />
              <Skeleton className="h-[160px]" />
            </>
          ) : (
            <>
              <Text className="font-body-semi">
                {catalog.status === "error" ? "This package didn't load" : "This package is no longer offered"}
              </Text>
              {catalog.status === "error" ? (
                <Button onPress={reloadCatalog}>Try again</Button>
              ) : (
                <Button onPress={() => router.back()}>See all packages</Button>
              )}
            </>
          )}
        </ScrollView>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-background">
      <Stack.Screen options={header} />
      <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={[readable, { padding: 20, gap: 12 }]}>
        {image ? (
          <View className="overflow-hidden rounded-hero border-hairline border-border">
            <Image source={image} contentFit="cover" transition={200} style={{ width: "100%", aspectRatio: 16 / 9 }} accessibilityLabel={`${category.title} event photo`} />
          </View>
        ) : null}
        <View className="pt-stack">
          <Text className="font-display text-[34px] leading-[41px]">{pkg.name}</Text>
          <Text className="mt-inline text-muted-foreground">{pkg.description}</Text>
        </View>
        <Price amount={pkg.price} size={44} />
        <View className="mt-group gap-item">
          <Text className="font-body-semi">What's included</Text>
          {pkg.features.map((feature) => (
            <View key={feature} className="flex-row items-start gap-item">
              <View className="pt-[3px]">
                <Icon sf="checkmark" md="check" size={18} color={c.primary} />
              </View>
              <Text className="flex-1 text-[16px] leading-[23px]">{feature}</Text>
            </View>
          ))}
        </View>
        <Text variant="caption" className="mt-group">
          13% HST is added at checkout. A 50% deposit secures your date, and the rest is due on the day of your event.
        </Text>
      </ScrollView>
      <BottomBar>
        <Button
          onPress={() => {
            impact();
            choosePackage(pkg.id);
            router.push("/booking/addons");
          }}
        >
          {`Book ${pkg.name}`}
        </Button>
      </BottomBar>
    </View>
  );
}
