import { FlatList, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { CartItemRow } from "@/components/cart/CartItemRow";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/context/CartProvider";
import { useTheme } from "@/theme/ThemeProvider";
import { fonts, fontSize, spacing } from "@/theme/tokens";
import { Price } from "@/components/shared/Price";

export default function CartScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { items, itemCount, subtotal } = useCart();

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
        <Text style={[styles.title, { color: colors.foreground }]}>Cart</Text>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.product.id}
        contentContainerStyle={[
          styles.list,
          items.length === 0 && styles.listEmpty,
        ]}
        renderItem={({ item }) => <CartItemRow item={item} />}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={[styles.emptyTitle, { color: colors.foreground }]}>
              Your cart is empty
            </Text>
            <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>
              Add something you like and it will show up here.
            </Text>
            <Button
              label="Browse products"
              onPress={() => router.push("/shop")}
            />
          </View>
        }
      />
      {items.length > 0 && (
        <View
          style={[
            styles.summary,
            { backgroundColor: colors.background, borderColor: colors.border },
          ]}
        >
          <View style={styles.summaryRow}>
            <Text
              style={[styles.summaryLabel, { color: colors.mutedForeground }]}
            >
              Items
            </Text>
            <Text style={[styles.summaryValue, { color: colors.foreground }]}>
              {itemCount}
            </Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={[styles.totalLabel, { color: colors.foreground }]}>
              Total
            </Text>
            <Price value={subtotal} />
          </View>
          <Button label="Checkout" onPress={() => router.push("/checkout")} />
        </View>
      )}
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
  summary: {
    gap: spacing.md,
    padding: spacing.lg,
    borderTopWidth: 1,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  summaryLabel: { fontFamily: fonts.regular, fontSize: fontSize.base },
  summaryValue: { fontFamily: fonts.medium, fontSize: fontSize.base },
  totalLabel: { fontFamily: fonts.semibold, fontSize: fontSize.lg },
});
