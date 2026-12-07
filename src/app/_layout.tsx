import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import * as SystemUI from "expo-system-ui";
import { useEffect } from "react";

import { usePalette } from "@/hooks/use-palette";
import { loadAppearance } from "@/utils/appearance";

// Apply the saved Light, Dark, or System choice before the first render.
loadAppearance();

export default function RootLayout() {
  const palette = usePalette();

  useEffect(() => {
    SystemUI.setBackgroundColorAsync(palette.background);
  }, [palette.background]);

  return (
    <>
      <StatusBar style="auto" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: palette.background },
        }}
      />
    </>
  );
}
