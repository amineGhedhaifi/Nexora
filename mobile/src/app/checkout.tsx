import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Stack, useRouter } from "expo-router";
import { OrderItemRow } from "@/components/orders/OrderItemRow";
import { Price } from "@/components/shared/Price";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/context/CartProvider";
import { useTheme } from "@/theme/ThemeProvider";
import { fonts, fontSize, radius, spacing } from "@/theme/tokens";
import { ShippingForm } from "@/components/checkout/ShippingForm";
import type { OrderItem, ShippingInfo } from "@/types/order";

// Guess: matches the mock orders. Verify against the backend when wiring.
const SHIPPING_COST = 5;

export default function CheckoutScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const { items, subtotal } = useCart();

  const total = subtotal + SHIPPING_COST;

  // An order line is a snapshot, so we copy the fields the order will keep.
  const orderItems: OrderItem[] = items.map(({ product, quantity }) => ({
    productId: product.id,
    name: product.name,
    price: product.price,
    image: product.imageUrl,
    quantity,
  }));
  const handlePlaceOrder = (shippingInfo: ShippingInfo) => {
    // TODO (next step): create the order from orderItems, shippingInfo,
    // subtotal, SHIPPING_COST and total, clear the cart, and go to confirmation.
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Stack.Screen
        options={{
          headerShown: true,
          title: "Checkout",
          headerTitleAlign: "center",
          headerTitleStyle: {
            fontFamily: fonts.semibold,
            color: colors.foreground,
          },
          headerBackButtonDisplayMode: "minimal",
          headerShadowVisible: false,
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.foreground,
        }}
      />

      {items.length === 0 ? (
        <View style={styles.empty}>
          <Text style={[styles.emptyTitle, { color: colors.foreground }]}>
            Your cart is empty
          </Text>
          <Button
            label="Browse products"
            onPress={() => router.replace("/shop")}
          />
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          automaticallyAdjustKeyboardInsets
        >
          <View
            style={[
              styles.card,
              { backgroundColor: colors.card, borderColor: colors.border },
            ]}
          >
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
              Your items
            </Text>
            {orderItems.map((item) => (
              <OrderItemRow key={item.productId} item={item} />
            ))}
          </View>

          <View
            style={[
              styles.card,
              { backgroundColor: colors.card, borderColor: colors.border },
            ]}
          >
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
              Summary
            </Text>
            <View style={styles.summaryRow}>
              <Text style={[styles.detail, { color: colors.mutedForeground }]}>
                Subtotal
              </Text>
              <Price value={subtotal} />
            </View>
            <View style={styles.summaryRow}>
              <Text style={[styles.detail, { color: colors.mutedForeground }]}>
                Shipping
              </Text>
              <Price value={SHIPPING_COST} />
            </View>
            <View
              style={[
                styles.summaryRow,
                styles.totalRow,
                { borderColor: colors.border },
              ]}
            >
              <Text style={[styles.totalLabel, { color: colors.foreground }]}>
                Total
              </Text>
              <Price value={total} />
            </View>
          </View>
          <View
            style={[
              styles.card,
              { backgroundColor: colors.card, borderColor: colors.border },
            ]}
          >
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
              Shipping information
            </Text>
            <ShippingForm
              submitLabel="Place order"
              onSubmit={handlePlaceOrder}
            />
          </View>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: spacing.lg, gap: spacing.lg },
  card: {
    borderRadius: radius.xl,
    borderWidth: 1,
    padding: spacing.lg,
    gap: spacing.lg,
  },
  sectionTitle: { fontFamily: fonts.semibold, fontSize: fontSize.lg },
  detail: { fontFamily: fonts.regular, fontSize: fontSize.base },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  totalRow: { paddingTop: spacing.md, borderTopWidth: 1 },
  totalLabel: { fontFamily: fonts.semibold, fontSize: fontSize.lg },
  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.md,
    padding: spacing.lg,
  },
  emptyTitle: { fontFamily: fonts.semibold, fontSize: fontSize.xl },
});
