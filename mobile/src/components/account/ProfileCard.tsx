import { StyleSheet, Text, View } from "react-native";
import { useTheme } from "@/theme/ThemeProvider";
import { fonts, fontSize, radius, spacing } from "@/theme/tokens";
import type { User } from "@/types/user";
import { formatDate } from "@/utils/formatDate";

export function ProfileCard({ user }: { user: User }) {
  const { colors } = useTheme();

  const rows = [
    { label: "Name", value: user.name },
    { label: "Email", value: user.email },
    ...(user.createdAt
      ? [{ label: "Member since", value: formatDate(user.createdAt) }]
      : []),
  ];
  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      {rows.map((row) => (
        <View key={row.label} style={styles.block}>
          <Text style={[styles.label, { color: colors.mutedForeground }]}>
            {row.label}
          </Text>
          <Text style={[styles.value, { color: colors.foreground }]}>
            {row.value}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.xl,
    borderWidth: 1,
    padding: spacing.lg,
    gap: spacing.lg,
  },
  block: { gap: spacing.xs },
  label: { fontFamily: fonts.regular, fontSize: fontSize.sm },
  value: { fontFamily: fonts.medium, fontSize: fontSize.base },
});
