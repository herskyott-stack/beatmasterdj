import { SymbolView, type AndroidSymbol, type SFSymbol } from "expo-symbols";
import type { ColorValue } from "react-native";

import { symbolProps } from "@/lib/symbols";

/** One system symbol on every platform: the SF Symbol on iPhone, its Material twin elsewhere. */
export function Icon({ sf, md, size = 20, color }: { sf: SFSymbol; md: AndroidSymbol; size?: number; color: ColorValue }) {
  return <SymbolView {...symbolProps(sf, { android: md })} size={size} tintColor={color} />;
}
