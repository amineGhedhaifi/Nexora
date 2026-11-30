import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { Chip } from "@/components/ui/Chip";
import { useCategories } from "@/hooks/useCategories";
import { useTheme } from "@/theme/ThemeProvider";
import { fonts, fontSize, spacing } from "@/theme/tokens";

export function CategoryChips() {
  const { colors } = useTheme();
  const router = useRouter();
  const { categories, loading, error } = useCategories();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.foreground }]}>
          Shop by category
        </Text>
        <Text
          onPress={() => router.push("/shop")}
          accessibilityRole="link"
          style={[styles.link, { color: colors.link }]}
        >
          See all
        </Text>
      </View>

      {loading ? (
        <Text style={[styles.muted, { color: colors.mutedForeground }]}>
          Loading categories…
        </Text>
      ) : error ? (
        <Text style={[styles.muted, { color: colors.destructive }]}>{error}</Text>
      ) : categories.length === 0 ? (
        <Text style={[styles.muted, { color: colors.mutedForeground }]}>
          No categories available
        </Text>
      ) : (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chips}
        >
          <Chip label="All" selected onPress={() => router.push("/shop")} />
          {categories.map((category) => (
            <Chip
              key={category.id}
              label={category.name}
              onPress={() =>
                router.push({
                  pathname: "/shop",
                  params: { category: category.slug },
                })
              }
            />
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 10 },
  header: {
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "space-between",
    paddingHorizontal: spacing.lg,
  },
  title: { fontFamily: fonts.bold, fontSize: fontSize.xl, letterSpacing: -0.4 },
  link: { fontFamily: fonts.semibold, fontSize: fontSize.sm },
  chips: { gap: spacing.sm, paddingHorizontal: spacing.lg },
  muted: {
    fontFamily: fonts.regular,
    fontSize: fontSize.sm,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    textAlign: "center",
  },
});
