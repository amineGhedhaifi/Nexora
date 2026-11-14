import { Alert, ScrollView, StyleSheet, Text, View } from "react-native";
import { Button } from "@/components/ui/Button";
import { Stack, useLocalSearchParams } from "expo-router";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { MOCK_ORDERS } from "@/data/orders";
import { useTheme } from "@/theme/ThemeProvider";
import { fonts, fontSize, radius, spacing } from "@/theme/tokens";
import { formatDate } from "@/utils/formatDate";
import { OrderStatusTracker } from "@/components/orders/OrderStatusTracker";
import { OrderItemRow } from "@/components/orders/OrderItemRow";
import { Price } from "@/components/shared/Price";

const handleCancel = () => {
  Alert.alert("Cancel this order?", "This can't be undone.", [
    { text: "Keep order", style: "cancel" },
    {
      text: "Cancel order",
      style: "destructive",
      onPress: () => {
        // TODO: call the backend to cancel (and update the orders state)
      },
    },
  ]);
};

export default function OrderDetailsScreen() {
  const { colors } = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();

  const order = MOCK_ORDERS.find((o) => o.id === id);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Stack.Screen
        options={{
          headerShown: true,
          title: "Order Details",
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

      {order ? (
        <ScrollView contentContainerStyle={styles.content}>
          <View
            style={[
              styles.card,
              { backgroundColor: colors.card, borderColor: colors.border },
            ]}
          >
            <View style={styles.row}>
              <View style={styles.titleBlock}>
                <Text style={[styles.label, { color: colors.mutedForeground }]}>
                  Order number
                </Text>
                <Text style={[styles.id, { color: colors.foreground }]}>
                  {order.id}
                </Text>
              </View>
              <StatusBadge status={order.status} />
            </View>

            <View style={styles.titleBlock}>
              <Text style={[styles.label, { color: colors.mutedForeground }]}>
                Placed on
              </Text>
              <Text style={[styles.value, { color: colors.foreground }]}>
                {formatDate(order.createdAt)}
              </Text>
            </View>
          </View>
          <View
            style={[
              styles.card,
              { backgroundColor: colors.card, borderColor: colors.border },
            ]}
          >
            <OrderStatusTracker status={order.status} />
          </View>
          {order.status === "ordered" && (
            <Button
              label="Cancel order"
              variant="outline"
              onPress={handleCancel}
              textColor={colors.destructive}
            />
          )}
          <View
            style={[
              styles.card,
              { backgroundColor: colors.card, borderColor: colors.border },
            ]}
          >
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
              Items
            </Text>
            {order.items.map((item) => (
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
              Shipping information
            </Text>
            <View style={styles.block}>
              <Text style={[styles.value, { color: colors.foreground }]}>
                {order.shippingInfo.firstName} {order.shippingInfo.lastName}
              </Text>
              <Text style={[styles.detail, { color: colors.mutedForeground }]}>
                {order.shippingInfo.address}
              </Text>
              <Text style={[styles.detail, { color: colors.mutedForeground }]}>
                {order.shippingInfo.postalCode} {order.shippingInfo.city},{" "}
                {order.shippingInfo.country}
              </Text>
            </View>
            <View style={styles.block}>
              <Text style={[styles.detail, { color: colors.mutedForeground }]}>
                {order.shippingInfo.phone}
              </Text>
              <Text style={[styles.detail, { color: colors.mutedForeground }]}>
                {order.shippingInfo.email}
              </Text>
            </View>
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
              <Price value={order.subtotal} />
            </View>
            <View style={styles.summaryRow}>
              <Text style={[styles.detail, { color: colors.mutedForeground }]}>
                Shipping
              </Text>
              <Price value={order.shippingCost} />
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
              <Price value={order.total} />
            </View>
          </View>
        </ScrollView>
      ) : (
        <Text style={[styles.empty, { color: colors.mutedForeground }]}>
          Order not found
        </Text>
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
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: spacing.md,
  },
  titleBlock: { gap: spacing.xs },
  label: { fontFamily: fonts.regular, fontSize: fontSize.sm },
  id: { fontFamily: fonts.bold, fontSize: fontSize.xl },
  value: { fontFamily: fonts.medium, fontSize: fontSize.base },
  empty: {
    fontFamily: fonts.regular,
    fontSize: fontSize.base,
    textAlign: "center",
    marginTop: spacing.xl,
  },
  sectionTitle: { fontFamily: fonts.semibold, fontSize: fontSize.lg },
  block: { gap: spacing.xs },
  detail: { fontFamily: fonts.regular, fontSize: fontSize.base },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  totalRow: { paddingTop: spacing.md, borderTopWidth: 1 },
  totalLabel: { fontFamily: fonts.semibold, fontSize: fontSize.lg },
});
