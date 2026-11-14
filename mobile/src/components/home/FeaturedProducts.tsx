import { FlatList, StyleSheet, View } from "react-native";
import { ProductCard } from "../products/ProductCard";
import { SectionHeading } from "../shared/SectionHeading";
import { MOCK_PRODUCTS } from "@/data/products";
import { spacing } from "@/theme/tokens";

const CARD_WIDTH = 164;

export function FeaturedProducts() {
  return (
    <View style={styles.container}>
      <SectionHeading
        title="Featured products"
        actionLabel="See all"
        actionHref="/shop"
      />
      <FlatList
        horizontal
        data={MOCK_PRODUCTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProductCard product={item} width={CARD_WIDTH} />
        )}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.md },
  list: { paddingHorizontal: spacing.lg },
  separator: { width: spacing.md },
});
