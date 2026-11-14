import { StyleSheet, Text, View } from "react-native";
import { useTheme } from "@/theme/ThemeProvider";
import { fonts, fontSize, radius, spacing } from "@/theme/tokens";
import type { OrderStatus } from "@/types/order";

const LABELS: Record<OrderStatus, string> = {
  ordered: "Ordered",
  shipping: "Shipping",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

export function StatusBadge({ status }: { status: OrderStatus }) {
  const { colors } = useTheme();

  const palette: Record<OrderStatus, { bg: string; fg: string }> = {
    ordered: { bg: colors.infoSoft, fg: colors.info },
    shipping: { bg: colors.warningSoft, fg: colors.warning },
    delivered: { bg: colors.successSoft, fg: colors.success },
    cancelled: { bg: colors.muted, fg: colors.destructive },
  };
  const { bg, fg } = palette[status];

  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <Text style={[styles.label, { color: fg }]}>{LABELS[status]}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
  },
  label: { fontFamily: fonts.semibold, fontSize: fontSize.xs },
});
