import type { NativeStackNavigationOptions } from "expo-router/native-stack";
import { Platform } from "react-native";

import { useThemeColors } from "@/lib/theme";

/** The native bar for a pushed screen, in the app's ink and stock. */
export function useHeader(title: string): NativeStackNavigationOptions {
  const c = useThemeColors();
  return {
    headerShown: true,
    title,
    headerBackTitle: "Back",
    headerShadowVisible: false,
    headerTintColor: c.primary,
    headerTitleStyle: { color: c.foreground, fontFamily: "Inter_600SemiBold" },
    contentStyle: { backgroundColor: c.background },
    ...(Platform.OS === "ios" ? {} : { headerStyle: { backgroundColor: c.background } }),
  };
}
