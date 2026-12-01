import { StyleSheet, Text, View, useWindowDimensions } from "react-native";
import { useRouter } from "expo-router";
import { ProductCard } from "@/components/products/ProductCard";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { useNewArrivals } from "@/hooks/useNewArrivals";
import { spacing } from "@/theme/tokens";

const GAP = spacing.md;
const LIMIT = 4;

export function NewArrivals() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const cardWidth = (width - spacing.lg * 2 - GAP) / 2;
  const { products, loading, error } = useNewArrivals(LIMIT);

  return (
    <View style={styles.container}>
      <SectionHeading title="New arrivals" />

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
        <View style={styles.grid}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} width={cardWidth} />
          ))}
        </View>
      )}

      {!loading && !error && products.length > 0 ? (
        <View style={styles.footer}>
          <Button
            label="View all products"
            variant="outline"
            onPress={() => router.push("/shop")}
          />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.md },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: GAP,
    paddingHorizontal: spacing.lg,
  },
  footer: { paddingHorizontal: spacing.lg },
  muted: {
    fontSize: 14,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    textAlign: "center",
  },
});
