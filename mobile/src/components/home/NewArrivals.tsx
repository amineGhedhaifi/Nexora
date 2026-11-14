import { StyleSheet, View, useWindowDimensions } from "react-native";
import { useRouter } from "expo-router";
import { ProductCard } from "@/components/products/ProductCard";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { MOCK_PRODUCTS } from "@/data/products";
import { spacing } from "@/theme/tokens";

const GAP = spacing.md;

export function NewArrivals() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const cardWidth = (width - spacing.lg * 2 - GAP) / 2;

  // Mock: reversed so it differs from Featured. The real data will come from the API.
  const products = [...MOCK_PRODUCTS].reverse();

  return (
    <View style={styles.container}>
      <SectionHeading title="New arrivals" />
      <View style={styles.grid}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} width={cardWidth} />
        ))}
      </View>
      <View style={styles.footer}>
        <Button
          label="View all products"
          variant="outline"
          onPress={() => router.push("/shop")}
        />
      </View>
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
});
