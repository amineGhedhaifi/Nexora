import { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router, useLocalSearchParams } from "expo-router";
import { ProductCard } from "@/components/products/ProductCard";
import { SearchInput } from "@/components/ui/SearchInput";
import { Chip } from "@/components/ui/Chip";
import { Button } from "@/components/ui/Button";
import { useTheme } from "@/theme/ThemeProvider";
import { fonts, fontSize, spacing } from "@/theme/tokens";
import type { Product } from "@/types/product";
import { useCategories } from "@/hooks/useCategories";
import { useProducts } from "@/hooks/useProducts";

const DEBOUNCE_MS = 400;
const PAGE_LIMIT = 4;
const MAX_VISIBLE_PAGES = 5;

function getPageWindow(page: number, totalPages: number): number[] {
  const count = Math.min(MAX_VISIBLE_PAGES, totalPages);
  let start = Math.max(1, page - Math.floor(count / 2));
  start = Math.min(start, totalPages - count + 1);
  return Array.from({ length: count }, (_, i) => start + i);
}

type PaginationProps = {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
};

function Pagination({ page, totalPages, onChange }: PaginationProps) {
  const { colors } = useTheme();
  const canPrev = page > 1;
  const canNext = page < totalPages;

  return (
    <View style={styles.pagination}>
      <Pressable
        disabled={!canPrev}
        onPress={() => onChange(page - 1)}
        style={[styles.pageBtn, { opacity: canPrev ? 1 : 0.35 }]}
        accessibilityRole="button"
        accessibilityLabel="Previous page"
      >
        <Text style={[styles.pageText, { color: colors.foreground }]}>‹</Text>
      </Pressable>

      {getPageWindow(page, totalPages).map((p) => {
        const selected = p === page;
        return (
          <Pressable
            key={p}
            onPress={() => onChange(p)}
            style={[
              styles.pageBtn,
              {
                backgroundColor: selected ? colors.foreground : "transparent",
              },
            ]}
            accessibilityRole="button"
            accessibilityLabel={`Page ${p}`}
            accessibilityState={{ selected }}
          >
            <Text
              style={[
                styles.pageText,
                { color: selected ? colors.background : colors.foreground },
              ]}
            >
              {p}
            </Text>
          </Pressable>
        );
      })}

      <Pressable
        disabled={!canNext}
        onPress={() => onChange(page + 1)}
        style={[styles.pageBtn, { opacity: canNext ? 1 : 0.35 }]}
        accessibilityRole="button"
        accessibilityLabel="Next page"
      >
        <Text style={[styles.pageText, { color: colors.foreground }]}>›</Text>
      </Pressable>
    </View>
  );
}

export default function ShopScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { category: urlCategory } = useLocalSearchParams<{
    category?: string;
  }>();
  const { categories } = useCategories();

  const cardWidth = (width - spacing.lg * 2 - spacing.md) / 2;
  const category = urlCategory ?? null;

  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const listRef = useRef<FlatList<Product>>(null);

  // Page resets to 1 automatically whenever category or search changes,
  // without firing an extra request for the old page + new filter.
  const filterKey = `${category ?? ""}|${debouncedQuery}`;
  const [pageState, setPageState] = useState({ key: filterKey, page: 1 });
  const page = pageState.key === filterKey ? pageState.page : 1;

  const goToPage = useCallback(
    (p: number) => {
      setPageState({ key: filterKey, page: p });
      listRef.current?.scrollToOffset({ offset: 0, animated: false });
    },
    [filterKey],
  );

  const { products, loading, error, refetch, totalPages } = useProducts({
    category,
    q: debouncedQuery || null,
    page,
    limit: PAGE_LIMIT,
  });

  useEffect(() => {
    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => {
      setDebouncedQuery(query);
    }, DEBOUNCE_MS);
    return () => {
      if (debounceTimer.current) clearTimeout(debounceTimer.current);
    };
  }, [query]);

  const handleSearchChange = useCallback((text: string) => {
    setQuery(text);
  }, []);

  const renderItem = useCallback(
    ({ item }: { item: Product }) => (
      <ProductCard product={item} width={cardWidth} />
    ),
    [cardWidth],
  );

  const renderEmpty = () => (
    <Text style={[styles.empty, { color: colors.mutedForeground }]}>
      {query ? `No products match "${query}"` : "No products found"}
    </Text>
  );

  const renderError = () => (
    <View style={styles.emptyWrapper}>
      <Text style={[styles.error, { color: colors.destructive }]}>{error}</Text>
      <Button label="Try again" variant="outline" onPress={refetch} />
    </View>
  );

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
          Find something you&apos;ll love
        </Text>
      </View>

      <View style={styles.searchWrap}>
        <SearchInput value={query} onChangeText={handleSearchChange} />
      </View>

      <View style={styles.chipsWrap}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chips}
          keyboardShouldPersistTaps="handled"
        >
          <Chip
            label="All"
            selected={category === null}
            onPress={() => router.replace("/shop")}
          />
          {categories.map((c) => (
            <Chip
              key={c.slug}
              label={c.name}
              selected={category === c.slug}
              onPress={() =>
                router.replace({
                  pathname: "/shop",
                  params: { category: c.slug },
                })
              }
            />
          ))}
        </ScrollView>
      </View>

      <View style={styles.content}>
        {loading ? (
          <View style={styles.loadingWrapper}>
            <ActivityIndicator size="large" color={colors.foreground} />
          </View>
        ) : error ? (
          renderError()
        ) : products.length === 0 ? (
          renderEmpty()
        ) : (
          <FlatList
            ref={listRef}
            data={products}
            keyExtractor={(item) => item.id}
            numColumns={2}
            columnWrapperStyle={styles.row}
            contentContainerStyle={styles.list}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag"
            renderItem={renderItem}
          />
        )}
      </View>

      {!error && totalPages > 1 && (
        <Pagination page={page} totalPages={totalPages} onChange={goToPage} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, gap: spacing.lg },
  header: { paddingHorizontal: spacing.lg, gap: spacing.xs },
  title: { fontFamily: fonts.bold, fontSize: fontSize["3xl"] },
  subtitle: { fontFamily: fonts.regular, fontSize: fontSize.base },
  searchWrap: { paddingHorizontal: spacing.lg },
  chipsWrap: { flexGrow: 0, flexShrink: 0 },
  chips: { paddingHorizontal: spacing.lg, gap: spacing.sm },
  content: { flex: 1, minHeight: 0 },
  row: { gap: spacing.md },
  list: {
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
    paddingBottom: spacing.lg,
  },
  empty: {
    fontFamily: fonts.regular,
    fontSize: fontSize.base,
    textAlign: "center",
    marginTop: spacing.xl,
  },
  error: {
    fontFamily: fonts.regular,
    fontSize: fontSize.base,
    textAlign: "center",
  },
  emptyWrapper: {
    alignItems: "center",
    gap: spacing.sm,
    paddingVertical: spacing.xl,
  },
  loadingWrapper: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  pagination: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: spacing.sm,
    paddingBottom: spacing.lg,
  },
  pageBtn: {
    minWidth: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.sm,
  },
  pageText: { fontFamily: fonts.bold, fontSize: fontSize.base },
});
