import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { Chip } from "@/components/ui/Chip";
import { MOCK_CATEGORIES } from "@/data/categories";
import { useTheme } from "@/theme/ThemeProvider";
import { fonts, fontSize, spacing } from "@/theme/tokens";

export function CategoryChips() {
  const { colors } = useTheme();
  const router = useRouter();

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

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chips}
      >
        <Chip label="All" selected onPress={() => router.push("/shop")} />
        {MOCK_CATEGORIES.map((category) => (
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
});
