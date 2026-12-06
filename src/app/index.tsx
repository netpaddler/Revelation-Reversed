import { StyleSheet, Text, View } from "react-native";

import { colors } from "@/theme";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Revelation Reversed</Text>
      <Text style={styles.subtitle}>Revelation 1 is coming.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.background,
    padding: 24,
  },
  title: {
    color: colors.text,
    fontSize: 32,
    fontWeight: "600",
    textAlign: "center",
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 15,
    marginTop: 12,
  },
});
