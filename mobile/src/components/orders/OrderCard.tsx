import { Pressable, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { Price } from "@/components/shared/Price";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { useTheme } from "@/theme/ThemeProvider";
import { fonts, fontSize, radius, spacing } from "@/theme/tokens";
import type { Order } from "@/types/order";
import { formatDate } from "@/utils/formatDate";

export function OrderCard({ order }: { order: Order }) {
  const { colors } = useTheme();
  const router = useRouter();

  const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Pressable
      onPress={() =>
        router.push({ pathname: "/orders/[id]", params: { id: order.id } })
      }
      accessibilityRole="button"
      accessibilityLabel={`Order ${order.id}`}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          opacity: pressed ? 0.9 : 1,
        },
      ]}
    >
      <View style={styles.top}>
        <View style={styles.titleBlock}>
          <Text
            style={[styles.id, { color: colors.foreground }]}
            numberOfLines={1}
            ellipsizeMode="middle"
          >
            {order.id}
          </Text>

          <Text style={[styles.date, { color: colors.mutedForeground }]}>
            {formatDate(order.createdAt)}
          </Text>
        </View>

        <View style={styles.badge}>
          <StatusBadge status={order.status} />
        </View>
      </View>

      <View style={[styles.bottom, { borderColor: colors.border }]}>
        <Text style={[styles.count, { color: colors.mutedForeground }]}>
          {itemCount} {itemCount === 1 ? "item" : "items"}
        </Text>

        <Price value={order.total} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.xl,
    borderWidth: 1,
    padding: spacing.lg,
    gap: spacing.md,
  },
  top: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: spacing.md,
  },
  titleBlock: {
    flex: 1,
    minWidth: 0,
    gap: spacing.xs,
  },
  id: {
    fontFamily: fonts.semibold,
    fontSize: fontSize.base,
    flexShrink: 1,
  },
  date: {
    fontFamily: fonts.regular,
    fontSize: fontSize.sm,
  },
  badge: {
    flexShrink: 0,
  },
  bottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: spacing.md,
    borderTopWidth: 1,
  },
  count: {
    fontFamily: fonts.regular,
    fontSize: fontSize.sm,
  },
});
