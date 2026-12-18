import { DarkTheme, DefaultTheme, type Theme } from "expo-router";
import { colorScheme, useColorScheme } from "nativewind";
import { type ColorValue, DynamicColorIOS, Platform, StyleSheet } from "react-native";

export { innerRadius, radius } from "./radius";

// Spacing steps in pt; the same names as the Tailwind spacing tokens.
export const space = { inline: 4, stack: 8, item: 12, inset: 16, margin: 20, group: 32, pause: 48, hero: 96 } as const;

// One device pixel: the width of every separator line (`border-hairline`, `h-hairline` in classes).
export const hairline = StyleSheet.hairlineWidth;

// Hex mirror of the RGB channels in global.css — change a token in both places.
export const palette = {
  light: {
    background: "#fffbf6",
    foreground: "#2e241b",
    card: "#ffffff",
    cardForeground: "#2e241b",
    primary: "#7a5c2e",
    primaryForeground: "#fffbf6",
    secondary: "#ead9c8",
    secondaryForeground: "#2e241b",
    muted: "#f7efe6",
    mutedForeground: "#6b5a48",
    destructive: "#b3261e",
    destructiveForeground: "#ffffff",
    border: "#e8dccd",
    input: "#f5ece1",
    gold: "#b9975b",
  },
  dark: {
    background: "#1a140f",
    foreground: "#f8f1e7",
    card: "#261e17",
    cardForeground: "#f8f1e7",
    primary: "#d9b77a",
    primaryForeground: "#1a140f",
    secondary: "#3a2e23",
    secondaryForeground: "#f8f1e7",
    muted: "#2e251d",
    mutedForeground: "#beb09e",
    destructive: "#ff7a6e",
    destructiveForeground: "#1a140f",
    border: "#3d3228",
    input: "#2e251d",
    gold: "#d9b77a",
  },
} as const;

export type ColorScheme = keyof typeof palette;
export type ThemeColors = (typeof palette)[ColorScheme];

// NativeWind's store is what `dark:` utilities read, so hook colors and utilities cannot disagree.
export function useAppColorScheme(): ColorScheme {
  return useColorScheme().colorScheme === "dark" ? "dark" : "light";
}

export function useThemeColors(): ThemeColors {
  return palette[useAppColorScheme()];
}

/**
 * A color with a light and a dark value, for style props on every platform (`DynamicColorIOS` throws on Android).
 *
 * iOS swaps it natively when the appearance changes. Android and web return the value for the scheme at the time
 * of the call, so call it while rendering a component that re-renders on a scheme change (one using `useThemeColors`).
 */
export function dynamicColor(light: string, dark: string): ColorValue {
  if (Platform.OS === "ios") return DynamicColorIOS({ light, dark });
  return colorScheme.get() === "dark" ? dark : light;
}

function navigationTheme(scheme: ColorScheme, base: Theme): Theme {
  const colors = palette[scheme];
  return {
    ...base,
    colors: {
      primary: colors.primary,
      background: colors.background,
      card: colors.card,
      text: colors.foreground,
      border: colors.border,
      notification: colors.destructive,
    },
  };
}

export const navigationThemes: Record<ColorScheme, Theme> = {
  light: navigationTheme("light", DefaultTheme),
  dark: navigationTheme("dark", DarkTheme),
};
