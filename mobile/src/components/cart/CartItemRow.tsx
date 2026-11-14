import { StyleSheet, Text, View } from "react-native";
import { Price } from "@/components/shared/Price";
import { ProductImage } from "../shared/ProductImage";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { useCart } from "@/context/CartProvider";
import type { CartItem } from "@/context/CartProvider";
import { useTheme } from "@/theme/ThemeProvider";
import { fonts, fontSize, radius, spacing } from "@/theme/tokens";

export function CartItemRow({ item }: { item: CartItem }) {
  const { colors } = useTheme();
  const { setQuantity } = useCart();
  const { product, quantity } = item;

  return (
    <View
      style={[
        styles.row,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      <ProductImage
        uri={product.imageUrl}
        label={product.name}
        style={styles.image}
      />
      <View style={styles.info}>
        <Text
          numberOfLines={2}
          style={[styles.name, { color: colors.foreground }]}
        >
          {product.name}
        </Text>
        <Price value={product.price} />
        <QuantityStepper
          value={quantity}
          onChange={(next) => setQuantity(product.id, next)}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.xl,
    borderWidth: 1,
  },
  image: { width: 80, height: 80, borderRadius: radius.lg },
  info: { flex: 1, gap: spacing.xs, justifyContent: "center" },
  name: { fontFamily: fonts.medium, fontSize: fontSize.base },
});
