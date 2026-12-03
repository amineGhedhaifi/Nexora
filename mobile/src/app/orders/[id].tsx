import { Alert, ScrollView, StyleSheet, Text, View } from "react-native";
import { Button } from "@/components/ui/Button";
import { Stack, useLocalSearchParams } from "expo-router";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { useTheme } from "@/theme/ThemeProvider";
import { fonts, fontSize, radius, spacing } from "@/theme/tokens";
import { formatDate } from "@/utils/formatDate";
import { OrderStatusTracker } from "@/components/orders/OrderStatusTracker";
import { OrderItemRow } from "@/components/orders/OrderItemRow";
import { Price } from "@/components/shared/Price";
import { useOrder } from "@/hooks/useOrder";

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

  const { order, loading, error, refetch } = useOrder(id);

  if (loading) {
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

        <View style={styles.loading}>
          <Text style={[styles.loadingText, { color: colors.mutedForeground }]}>
            Loading order…
          </Text>
        </View>
      </View>
    );
  }

  if (!order) {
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

        {error ? (
          <View style={styles.error}>
            <Text style={[styles.errorText, { color: colors.destructive }]}>
              {error}
            </Text>

            <Button label="Try again" onPress={refetch} />
          </View>
        ) : (
          <Text style={[styles.empty, { color: colors.mutedForeground }]}>
            Order not found
          </Text>
        )}
      </View>
    );
  }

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

      <ScrollView contentContainerStyle={styles.content}>
        {/* Order information */}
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

              <Text
                style={[styles.id, { color: colors.foreground }]}
                numberOfLines={1}
                ellipsizeMode="middle"
              >
                {order.id}
              </Text>
            </View>

            <View style={styles.badge}>
              <StatusBadge status={order.status} />
            </View>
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

        {/* Order status */}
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

        {/* Items */}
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

        {/* Shipping information */}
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

        {/* Summary */}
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
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: spacing.lg,
    gap: spacing.lg,
  },
  card: {
    borderRadius: radius.xl,
    borderWidth: 1,
    padding: spacing.lg,
    gap: spacing.lg,
  },
  row: {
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
  badge: {
    flexShrink: 0,
  },
  label: {
    fontFamily: fonts.regular,
    fontSize: fontSize.sm,
  },
  id: {
    fontFamily: fonts.bold,
    fontSize: fontSize.xl,
    flexShrink: 1,
  },
  value: {
    fontFamily: fonts.medium,
    fontSize: fontSize.base,
  },
  empty: {
    fontFamily: fonts.regular,
    fontSize: fontSize.base,
    textAlign: "center",
    marginTop: spacing.xl,
  },
  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    fontFamily: fonts.regular,
    fontSize: fontSize.base,
    textAlign: "center",
  },
  error: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: spacing.md,
  },
  errorText: {
    fontFamily: fonts.regular,
    fontSize: fontSize.base,
    textAlign: "center",
  },
  sectionTitle: {
    fontFamily: fonts.semibold,
    fontSize: fontSize.lg,
  },
  block: {
    gap: spacing.xs,
  },
  detail: {
    fontFamily: fonts.regular,
    fontSize: fontSize.base,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  totalRow: {
    paddingTop: spacing.md,
    borderTopWidth: 1,
  },
  totalLabel: {
    fontFamily: fonts.semibold,
    fontSize: fontSize.lg,
  },
});
