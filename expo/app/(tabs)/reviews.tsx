import * as WebBrowser from "expo-web-browser";
import { useCallback, useEffect, useState } from "react";
import { FlatList, Pressable, View } from "react-native";

import { Skeleton, Stars } from "@/components/app/parts";
import { useTabInsets } from "@/components/app/useTabInsets";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { listReviews, type ListReviewsOutput } from "@/lib/api.gen";
import { readable } from "@/lib/layout";

type Review = ListReviewsOutput["reviews"][number];

function ReviewRow({ review }: { review: Review }) {
  const long = review.paragraphs.join(" ").length > 420;
  const [open, setOpen] = useState(false);
  const shown = long && !open ? review.paragraphs.slice(0, 1) : review.paragraphs;
  return (
    <View className="mx-margin rounded-card border-hairline border-border bg-card p-inset">
      <Stars />
      <View className="mt-item gap-item">
        {shown.map((paragraph) => (
          <Text key={paragraph} className="text-[16px] leading-[24px]">
            {paragraph}
          </Text>
        ))}
      </View>
      {long && !open ? (
        <Pressable accessibilityRole="button" onPress={() => setOpen(true)} className="min-h-[44px] justify-center active:opacity-70">
          <Text className="font-body-semi text-[15px] text-primary">Read the full review</Text>
        </Pressable>
      ) : null}
      <Text className="mt-item text-[13px] leading-[18px] text-muted-foreground">
        <Text className="font-body-semi text-[13px] leading-[18px]">{review.name}</Text> · {review.event} · Google review
      </Text>
    </View>
  );
}

export default function ReviewsScreen() {
  const pad = useTabInsets();
  const [data, setData] = useState<ListReviewsOutput | null>(null);
  const [failed, setFailed] = useState(false);

  const load = useCallback(() => {
    setFailed(false);
    listReviews()
      .then(setData)
      .catch(() => setFailed(true));
  }, []);
  useEffect(load, [load]);

  const header = (
    <View className="px-margin pb-item">
      <Text className="font-display text-[34px] leading-[41px]">Reviews</Text>
      {data ? (
        <View className="mt-item flex-row items-center gap-inset">
          <Text className="font-display text-[64px] leading-[76px]">{data.rating.toFixed(1)}</Text>
          <View className="flex-1 gap-inline">
            <Stars size={20} />
            <Text className="text-[15px] leading-[21px] text-muted-foreground">
              {data.count} five-star reviews on Google. Every single one.
            </Text>
          </View>
        </View>
      ) : null}
    </View>
  );

  const empty = failed ? (
    <View className="mx-margin gap-item rounded-card bg-card p-inset">
      <Text className="font-body-semi">The reviews didn't load</Text>
      <Text className="text-[15px] leading-[21px] text-muted-foreground">Check your connection and try again.</Text>
      <Button onPress={load}>Try again</Button>
    </View>
  ) : (
    <View className="mx-margin gap-item">
      <Skeleton className="h-[76px] w-1/2" />
      <Skeleton className="h-[180px] rounded-card" />
      <Skeleton className="h-[180px] rounded-card" />
    </View>
  );

  return (
    <FlatList
      className="flex-1 bg-background"
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={[readable, pad, { gap: 12 }]}
      data={data?.reviews ?? []}
      keyExtractor={(review) => review.id}
      renderItem={({ item }) => <ReviewRow review={item} />}
      ListHeaderComponent={header}
      ListEmptyComponent={empty}
      ListFooterComponent={
        data ? (
          <View className="gap-item px-margin pt-stack">
            <Text variant="caption" className="text-center">
              {data.note}
            </Text>
            <Button variant="tinted" onPress={() => void WebBrowser.openBrowserAsync(data.googleUrl)}>
              See all reviews on Google
            </Button>
          </View>
        ) : undefined
      }
    />
  );
}
