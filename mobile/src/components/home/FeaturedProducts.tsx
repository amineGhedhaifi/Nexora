import { FlatList, StyleSheet, Text, View } from "react-native";
import { ProductCard } from "@/components/products/ProductCard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { useFeaturedProducts } from "@/hooks/useFeaturedProducts";
import { spacing } from "@/theme/tokens";

const CARD_WIDTH = 164;

export function FeaturedProducts() {
  const { products, loading, error } = useFeaturedProducts(6);

  return (
    <View style={styles.container}>
      <SectionHeading
        title="Featured products"
        actionLabel="See all"
        actionHref="/shop"
      />

      {loading ? (
        <Text style={[styles.muted, { color: "#9ca3af" }]}>
          Loading products…
        </Text>
      ) : error ? (
        <Text style={[styles.muted, { color: "#ef4444" }]}>{error}</Text>
      ) : products.length === 0 ? (
        <Text style={[styles.muted, { color: "#9ca3af" }]}>
          No products available
        </Text>
      ) : (
        <FlatList
          horizontal
          data={products}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ProductCard product={item} width={CARD_WIDTH} />
          )}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.list}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.md },
  list: { paddingHorizontal: spacing.lg },
  separator: { width: spacing.md },
  muted: {
    fontSize: 14,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    textAlign: "center",
  },
});
