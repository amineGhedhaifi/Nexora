import { useRouter } from "expo-router";
import { Button } from "@/components/ui/Button";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { OrderCard } from "@/components/orders/OrderCard";
import { MOCK_ORDERS } from "@/data/orders";
import { useTheme } from "@/theme/ThemeProvider";
import { fonts, fontSize, spacing } from "@/theme/tokens";

export default function OrdersScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const orders = MOCK_ORDERS;

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
          paddingTop: insets.top + spacing.sm,
        },
      ]}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.foreground }]}>Orders</Text>
      </View>

      <FlatList
        data={orders}
        keyExtractor={(order) => order.id}
        contentContainerStyle={[
          styles.list,
          orders.length === 0 && styles.listEmpty,
        ]}
        renderItem={({ item }) => <OrderCard order={item} />}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={[styles.emptyTitle, { color: colors.foreground }]}>
              No orders yet
            </Text>
            <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>
              Once you place an order, you'll be able to track it here.
            </Text>
            <Button
              label="Browse products"
              onPress={() => router.push("/shop")}
            />
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, gap: spacing.lg },
  header: { paddingHorizontal: spacing.lg },
  title: { fontFamily: fonts.bold, fontSize: fontSize["3xl"] },
  list: {
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
    paddingBottom: spacing["2xl"],
  },
  listEmpty: { flexGrow: 1, justifyContent: "center" },
  empty: { alignItems: "center", gap: spacing.md },
  emptyTitle: { fontFamily: fonts.semibold, fontSize: fontSize.xl },
  emptyText: {
    fontFamily: fonts.regular,
    fontSize: fontSize.base,
    textAlign: "center",
  },
});
