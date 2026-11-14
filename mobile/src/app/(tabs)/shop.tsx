import { useMemo, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
  ScrollView,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ProductCard } from "@/components/products/ProductCard";
import { SearchInput } from "@/components/ui/SearchInput";
import { MOCK_PRODUCTS, SHOP_CATEGORIES } from "@/data/products";
import { useTheme } from "@/theme/ThemeProvider";
import { fonts, fontSize, spacing } from "@/theme/tokens";
import { Chip } from "@/components/ui/Chip";

export default function ShopScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);

  const cardWidth = (width - spacing.lg * 2 - spacing.md) / 2;

  const products = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MOCK_PRODUCTS.filter(
      (p) =>
        (category === null || p.category === category) &&
        (!q || p.name.toLowerCase().includes(q)),
    );
  }, [query, category]);

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
          paddingTop: insets.top + spacing.sm,
        },
      ]}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.foreground }]}>Shop</Text>
        <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
          Find something you'll love
        </Text>
      </View>

      <View style={styles.searchWrap}>
        <SearchInput value={query} onChangeText={setQuery} />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chipsScroll}
        contentContainerStyle={styles.chips}
        keyboardShouldPersistTaps="handled"
      >
        <Chip
          label="All"
          selected={category === null}
          onPress={() => setCategory(null)}
        />
        {SHOP_CATEGORIES.map((c) => (
          <Chip
            key={c.slug}
            label={c.name}
            selected={category === c.slug}
            onPress={() => setCategory(c.slug)}
          />
        ))}
      </ScrollView>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        renderItem={({ item }) => (
          <ProductCard product={item} width={cardWidth} />
        )}
        ListEmptyComponent={
          <Text style={[styles.empty, { color: colors.mutedForeground }]}>
            No products match "{query}"
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, gap: spacing.lg },
  header: { paddingHorizontal: spacing.lg, gap: spacing.xs },
  title: { fontFamily: fonts.bold, fontSize: fontSize["3xl"] },
  subtitle: { fontFamily: fonts.regular, fontSize: fontSize.base },
  searchWrap: { paddingHorizontal: spacing.lg },
  chipsScroll: { flexGrow: 0 },
  chips: { paddingHorizontal: spacing.lg, gap: spacing.sm },
  row: { gap: spacing.md },
  list: {
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
    paddingBottom: spacing["2xl"],
  },
  empty: {
    fontFamily: fonts.regular,
    fontSize: fontSize.base,
    textAlign: "center",
    marginTop: spacing.xl,
  },
});
