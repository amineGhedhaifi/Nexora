import { StyleSheet, Text, View } from "react-native";
import { useRouter, type Href } from "expo-router";
import { useTheme } from "@/theme/ThemeProvider";
import { fonts, fontSize, spacing } from "@/theme/tokens";

type Props = { title: string; actionLabel?: string; actionHref?: Href };

export function SectionHeading({ title, actionLabel, actionHref }: Props) {
  const { colors } = useTheme();
  const router = useRouter();

  return (
    <View style={styles.row}>
      <Text
        accessibilityRole="header"
        style={[styles.title, { color: colors.foreground }]}
      >
        {title}
      </Text>
      {actionLabel && actionHref ? (
        <Text
          onPress={() => router.push(actionHref)}
          accessibilityRole="link"
          style={[styles.action, { color: colors.link }]}
        >
          {actionLabel}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "space-between",
    paddingHorizontal: spacing.lg,
  },
  title: { fontFamily: fonts.bold, fontSize: fontSize.xl, letterSpacing: -0.4 },
  action: { fontFamily: fonts.semibold, fontSize: fontSize.sm },
});
