import { StyleSheet, Text, View } from "react-native";
import { Price } from "@/components/shared/Price";
import { ProductImage } from "@/components/shared/ProductImage";
import { useTheme } from "@/theme/ThemeProvider";
import { fonts, fontSize, radius, spacing } from "@/theme/tokens";
import type { OrderItem } from "@/types/order";

export function OrderItemRow({ item }: { item: OrderItem }) {
  const { colors } = useTheme();

  return (
    <View style={styles.row}>
      <ProductImage uri={item.image} label={item.name} style={styles.image} />
      <View style={styles.info}>
        <Text
          numberOfLines={2}
          style={[styles.name, { color: colors.foreground }]}
        >
          {item.name}
        </Text>
        <Text style={[styles.qty, { color: colors.mutedForeground }]}>
          Qty: {item.quantity}
        </Text>
      </View>
      <Price value={item.price * item.quantity} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  image: { width: 64, height: 64, borderRadius: radius.lg },
  info: { flex: 1, gap: spacing.xs },
  name: { fontFamily: fonts.medium, fontSize: fontSize.base },
  qty: { fontFamily: fonts.regular, fontSize: fontSize.sm },
});
