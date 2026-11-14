import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Button } from "@/components/ui/Button";
import { useTheme } from "@/theme/ThemeProvider";
import { fonts, fontSize, radius, spacing } from "@/theme/tokens";

export function PromoBanner() {
  const { colors } = useTheme();
  const router = useRouter();

  return (
    <View style={styles.wrapper}>
      <View style={[styles.card, { backgroundColor: colors.primary }]}>
        <Ionicons
          name="bag-check-outline"
          size={28}
          color={colors.primaryForeground}
        />
        <Text style={[styles.title, { color: colors.primaryForeground }]}>
          No account? No problem.
        </Text>
        <Text style={[styles.body, { color: colors.primaryForeground }]}>
          Check out as a guest and track your order anytime from the Orders tab.
        </Text>
        <Button
          label="Track an order"
          onPress={() => router.push("/orders")}
          style={[styles.button, { backgroundColor: colors.primaryForeground }]}
          textColor={colors.primary}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { paddingHorizontal: spacing.lg },
  card: { borderRadius: radius["2xl"], padding: spacing.xl, gap: spacing.sm },
  title: { fontFamily: fonts.bold, fontSize: fontSize.xl, letterSpacing: -0.4 },
  body: {
    fontFamily: fonts.regular,
    fontSize: fontSize.sm,
    lineHeight: 21,
    opacity: 0.92,
  },
  button: { marginTop: spacing.sm, alignSelf: "flex-start" },
});
