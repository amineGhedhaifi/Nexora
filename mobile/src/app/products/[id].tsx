import { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useRouter, Stack, useLocalSearchParams } from "expo-router";
import { Price } from "@/components/shared/Price";
import { ProductImage } from "@/components/shared/ProductImage";
import { getProduct } from "@/lib/api/products";
import type { Product } from "@/types/product";
import { useTheme } from "@/theme/ThemeProvider";
import { fonts, fontSize, spacing } from "@/theme/tokens";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/context/CartProvider";

export default function ProductScreen() {
  const { colors } = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;

    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getProduct(id);
        if (mounted.current) setProduct(data);
      } catch (err) {
        if (!mounted.current) return;
        setError(err instanceof Error ? err.message : "Failed to load product");
      } finally {
        if (mounted.current) setLoading(false);
      }
    };

    load();

    return () => {
      mounted.current = false;
    };
  }, [id]);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const refetch = useCallback(() => {
    mounted.current = true;
    setLoading(true);
    setError(null);
    getProduct(id)
      .then((data) => {
        if (mounted.current) setProduct(data);
      })
      .catch((err) => {
        if (mounted.current)
          setError(
            err instanceof Error ? err.message : "Failed to load product",
          );
      })
      .finally(() => {
        if (mounted.current) setLoading(false);
      });
  }, [id]);

  const handleAdd = () => {
    if (!product) return;
    addItem(product);
    setAdded(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1500);
  };

  if (loading) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Stack.Screen
          options={{
            headerShown: true,
            title: "Product Details",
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
        <View style={styles.content}>
          <ActivityIndicator size="large" color={colors.foreground} />
        </View>
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Stack.Screen
          options={{
            headerShown: true,
            title: "Product Details",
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
        <View style={styles.emptyState}>
          <Text style={[styles.empty, { color: colors.mutedForeground }]}>
            {error}
          </Text>
          <Button
            label="Try again"
            variant="outline"
            onPress={refetch}
            style={styles.retryButton}
          />
        </View>
      </View>
    );
  }

  if (!product) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Stack.Screen
          options={{
            headerShown: true,
            title: "Product Details",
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
        <Text style={[styles.empty, { color: colors.mutedForeground }]}>
          Product not found
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Stack.Screen
        options={{
          headerShown: true,
          title: "Product Details",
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
        <ProductImage
          uri={product.imageUrl}
          label={product.name}
          style={styles.image}
        />
        <View style={styles.info}>
          <Text style={[styles.name, { color: colors.foreground }]}>
            {product.name}
          </Text>
          <Price value={product.price} />

          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
            Description
          </Text>
          <Text style={[styles.description, { color: colors.mutedForeground }]}>
            {product.description}
          </Text>
        </View>
      </ScrollView>
      <View
        style={[
          styles.actions,
          {
            backgroundColor: colors.background,
            borderColor: colors.border,
            paddingBottom: insets.bottom + spacing.md,
          },
        ]}
      >
        <Button
          label={added ? "Added ✓" : "Add to cart"}
          variant="outline"
          onPress={handleAdd}
          style={styles.actionButton}
        />
        <Button
          label="Checkout"
          onPress={() => router.push("/cart")}
          style={styles.actionButton}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingBottom: spacing["2xl"] },
  image: { width: "100%", aspectRatio: 1 },
  info: { padding: spacing.lg, gap: spacing.sm },
  name: { fontFamily: fonts.bold, fontSize: fontSize["2xl"] },
  sectionTitle: {
    fontFamily: fonts.semibold,
    fontSize: fontSize.lg,
    marginTop: spacing.md,
  },
  description: {
    fontFamily: fonts.regular,
    fontSize: fontSize.base,
    lineHeight: 24,
  },
  empty: {
    fontFamily: fonts.regular,
    fontSize: fontSize.base,
    textAlign: "center",
    marginTop: spacing.xl,
  },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.lg,
  },
  retryButton: {
    marginTop: spacing.md,
  },
  actions: {
    flexDirection: "row",
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    borderTopWidth: 1,
  },
  actionButton: { flex: 1 },
});
