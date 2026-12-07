import { Host, Picker } from "@expo/ui";
import { Link } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import { usePalette } from "@/hooks/use-palette";
import {
  appearanceOptions,
  getAppearance,
  setAppearance,
  type AppearancePreference,
} from "@/utils/appearance";

export default function Settings() {
  const palette = usePalette();
  const [appearance, setChoice] = useState<AppearancePreference>(getAppearance);

  function choose(pref: AppearancePreference) {
    setChoice(pref);
    setAppearance(pref);
  }

  return (
    <View style={[styles.container, { backgroundColor: palette.background }]}>
      <Text style={[styles.heading, { color: palette.text }]}>Settings</Text>

      <View style={styles.row}>
        <View style={styles.rowText}>
          <Text style={[styles.label, { color: palette.text }]}>Appearance</Text>
          <Text style={[styles.hint, { color: palette.textSecondary }]}>
            System follows your phone. Story scenes stay dark either way.
          </Text>
        </View>
        <Host matchContents>
          <Picker
            selectedValue={appearance}
            onValueChange={choose}
            accessibilityLabel="Appearance">
            {appearanceOptions.map((option) => (
              <Picker.Item key={option.value} label={option.label} value={option.value} />
            ))}
          </Picker>
        </Host>
      </View>

      <Link href="/" style={[styles.back, { color: palette.gold }]}>
        Back
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 72,
  },
  heading: {
    fontSize: 28,
    fontWeight: "600",
    marginBottom: 24,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  rowText: {
    flex: 1,
  },
  label: {
    fontSize: 17,
  },
  hint: {
    fontSize: 14,
    marginTop: 4,
  },
  back: {
    fontSize: 15,
    marginTop: 40,
    paddingVertical: 12,
  },
});
