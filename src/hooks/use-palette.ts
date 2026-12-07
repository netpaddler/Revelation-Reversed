import { useColorScheme } from "react-native";

import { palettes, type Palette } from "@/theme";

// The palette for reading surfaces. Follows the phone setting unless the
// reader has forced Light or Dark in Settings (see src/utils/appearance.ts).
export function usePalette(): Palette {
  return useColorScheme() === "light" ? palettes.light : palettes.dark;
}
