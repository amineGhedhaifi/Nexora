import { useRef, type ComponentRef } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { CategoryChips } from "@/components/home/CategoryChips";
import { Hero } from "@/components/home/Hero";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { NewArrivals } from "@/components/home/NewArrivals";
import { PromoBanner } from "@/components/home/PromoBanner";
import { Logo } from "@/components/shared/Logo";
import { IconButton } from "@/components/ui/IconButton";
import { useTheme } from "@/theme/ThemeProvider";
import { spacing } from "@/theme/tokens";

export default function HomeScreen() {
  const { colors, isDark, setPreference } = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const chipsY = useRef(0);

  const scrollToCategories = () => {
    scrollRef.current?.scrollTo({
      y: Math.max(chipsY.current - spacing.lg, 0),
      animated: true,
    });
  };

  return (
    <ScrollView
      ref={scrollRef}
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + spacing.sm },
      ]}
    >
      <View style={styles.header}>
        <Logo />
        <View style={styles.actions}>
          <IconButton
            icon="search-outline"
            label="Search products"
            onPress={() => router.push("/shop")} // TODO: real search entry
          />
          <IconButton
            icon={isDark ? "sunny-outline" : "moon-outline"}
            label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            onPress={() => setPreference(isDark ? "light" : "dark")}
            onLongPress={() => setPreference("system")}
          />
        </View>
      </View>

      <Hero onCategoriesPress={scrollToCategories} />

      <View onLayout={(e) => (chipsY.current = e.nativeEvent.layout.y)}>
        <CategoryChips />
      </View>

      <FeaturedProducts />

      <PromoBanner />

      <NewArrivals />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.xl, paddingBottom: spacing["2xl"] },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.lg,
  },
  actions: { flexDirection: "row", gap: spacing.sm },
});
