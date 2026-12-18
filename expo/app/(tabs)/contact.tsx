import { Image } from "expo-image";
import * as Linking from "expo-linking";
import * as WebBrowser from "expo-web-browser";
import type { AndroidSymbol, SFSymbol } from "expo-symbols";
import { Pressable, ScrollView, View } from "react-native";

import { Icon } from "@/components/app/Icon";
import { useTabInsets } from "@/components/app/useTabInsets";
import { Text } from "@/components/ui/Text";
import { useBooking } from "@/lib/booking";
import { jakePhoto } from "@/lib/images";
import { readable } from "@/lib/layout";
import { hairline, useThemeColors } from "@/lib/theme";

type Row = { label: string; detail?: string; sf: SFSymbol; md: AndroidSymbol; onPress: () => void };

function Rows({ rows }: { rows: Row[] }) {
  const c = useThemeColors();
  return (
    <View className="mx-margin overflow-hidden rounded-card bg-card">
      {rows.map((row, i) => (
        <Pressable
          key={row.label}
          accessibilityRole="button"
          onPress={row.onPress}
          className="min-h-[56px] flex-row items-center gap-item px-inset active:bg-muted"
        >
          <Icon sf={row.sf} md={row.md} size={20} color={c.primary} />
          <View
            className="min-h-[56px] flex-1 flex-row items-center gap-item py-stack"
            style={i < rows.length - 1 ? { borderBottomWidth: hairline, borderBottomColor: c.border } : undefined}
          >
            <View className="flex-1">
              <Text>{row.label}</Text>
              {row.detail ? <Text className="text-[15px] leading-[20px] text-muted-foreground">{row.detail}</Text> : null}
            </View>
            <Icon sf="chevron.right" md="chevron_right" size={14} color={c.mutedForeground} />
          </View>
        </Pressable>
      ))}
    </View>
  );
}

// Used until the catalogue has loaded, so calling Jake never waits on the network.
const fallback = { phone: "613-837-4488", email: "hersky.ott@gmail.com" };

export default function ContactScreen() {
  const pad = useTabInsets();
  const { catalog } = useBooking();
  const contact = catalog.data?.contact;
  const phone = contact?.phone ?? fallback.phone;
  const email = contact?.email ?? fallback.email;
  const digits = phone.replace(/\D/g, "");
  const open = (url: string) => void Linking.openURL(url).catch(() => {});
  const web = (url: string) => void WebBrowser.openBrowserAsync(url).catch(() => {});

  const reach: Row[] = [
    { label: "Call Jake", detail: phone, sf: "phone", md: "call", onPress: () => open(`tel:${digits}`) },
    { label: "Text Jake", detail: phone, sf: "message", md: "chat_bubble", onPress: () => open(`sms:${digits}`) },
    { label: "Email", detail: email, sf: "envelope", md: "mail", onPress: () => open(`mailto:${email}`) },
  ];
  const more: Row[] = contact
    ? [
        { label: "beatmasterdj.ca", sf: "globe", md: "public", onPress: () => web(contact.website) },
        { label: "Privacy policy", sf: "lock", md: "lock", onPress: () => web(contact.privacyUrl) },
        { label: "Terms", sf: "doc.text", md: "description", onPress: () => web(contact.termsUrl) },
      ]
    : [];

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={[readable, pad, { gap: 32 }]}
    >
      <View className="gap-item px-margin">
        <View className="overflow-hidden rounded-hero border-hairline border-border">
          <Image
            source={jakePhoto}
            contentFit="cover"
            transition={200}
            accessibilityLabel="Jake Hersky behind the decks"
            style={{ width: "100%", aspectRatio: 16 / 9 }}
          />
        </View>
        <Text className="pt-stack font-display text-[34px] leading-[41px]">Beatmaster DJ</Text>
        <Text className="text-[15px] leading-[21px] text-muted-foreground">
          Jake Hersky, DJ Hersky. Weddings and events in Ottawa. Replies within 24 hours.
        </Text>
      </View>
      <Rows rows={reach} />
      {more.length ? <Rows rows={more} /> : null}
    </ScrollView>
  );
}
