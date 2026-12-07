import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

import { usePalette } from "@/hooks/use-palette";

export default function Index() {
  const palette = usePalette();

  return (
    <View style={[styles.container, { backgroundColor: palette.background }]}>
      <Text style={[styles.title, { color: palette.text }]}>Revelation Reversed</Text>
      <Text style={[styles.subtitle, { color: palette.textSecondary }]}>
        Revelation 1 is coming.
      </Text>
      <Link href="/settings" style={[styles.link, { color: palette.gold }]}>
        Settings
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: "600",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 15,
    marginTop: 12,
  },
  link: {
    fontSize: 15,
    marginTop: 32,
    padding: 12,
  },
});
