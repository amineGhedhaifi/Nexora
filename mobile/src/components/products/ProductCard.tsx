import { Pressable, Text, StyleSheet, View } from "react-native";
import { useRouter } from "expo-router";
import { Price } from "@/components/shared/Price";
import { ProductImage } from "@/components/shared/ProductImage";
import { useTheme } from "@/theme/ThemeProvider";
import { fonts, fontSize, radius, spacing } from "@/theme/tokens";
import type { Product } from "@/types/product";

export function ProductCard({
  product,
  width,
}: {
  product: Product;
  width?: number;
}) {
  const { colors } = useTheme();
  const router = useRouter();

  return (
    <Pressable
      onPress={() =>
        router.push({ pathname: "/products/[id]", params: { id: product.id } })
      }
      accessibilityRole="button"
      accessibilityLabel={product.name}
      style={({ pressed }) => [
        styles.card,
        {
          width,
          backgroundColor: colors.card,
          borderColor: colors.border,
          opacity: pressed ? 0.9 : 1,
        },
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
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: radius.xl, borderWidth: 1, overflow: "hidden" },
  image: { width: "100%", aspectRatio: 1 },
  info: { padding: spacing.md, gap: spacing.xs },
  name: {
    fontFamily: fonts.medium,
    fontSize: fontSize.sm,
    lineHeight: 19,
    minHeight: 38,
  },
});
