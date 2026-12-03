import { useRouter } from "expo-router";
import { Button } from "@/components/ui/Button";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { OrderCard } from "@/components/orders/OrderCard";
import { useTheme } from "@/theme/ThemeProvider";
import { fonts, fontSize, spacing } from "@/theme/tokens";
import { useOrders } from "@/hooks/useOrders";

export default function OrdersScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { orders, loading, error, refetch } = useOrders();

  if (loading) {
    return (
      <View
        style={[
          styles.container,
          { backgroundColor: colors.background, paddingTop: insets.top },
        ]}
      >
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.foreground }]}>Orders</Text>
        </View>
        <View style={styles.loading}>
          <Text style={[styles.loadingText, { color: colors.mutedForeground }]}>
            Loading orders…
          </Text>
        </View>
      </View>
    );
  }

  if (error) {
    return (
      <View
        style={[
          styles.container,
          { backgroundColor: colors.background, paddingTop: insets.top },
        ]}
      >
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.foreground }]}>Orders</Text>
        </View>
        <View style={styles.error}>
          <Text style={[styles.errorText, { color: colors.destructive }]}>
            {error}
          </Text>
          <Button label="Try again" onPress={refetch} />
        </View>
      </View>
    );
  }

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
              Once you place an order, you will be able to track it here.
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
  loading: { flex: 1, justifyContent: "center", alignItems: "center" },
  loadingText: {
    fontFamily: fonts.regular,
    fontSize: fontSize.base,
    textAlign: "center",
  },
  error: { flex: 1, justifyContent: "center", alignItems: "center", gap: spacing.md },
  errorText: {
    fontFamily: fonts.regular,
    fontSize: fontSize.base,
    textAlign: "center",
  },
});
