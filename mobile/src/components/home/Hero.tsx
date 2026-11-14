import { StyleSheet, Text, View } from "react-native";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { Button } from "@/components/ui/Button";
import { useTheme } from "@/theme/ThemeProvider";
import { fonts, fontSize, radius, spacing } from "@/theme/tokens";

type Props = { onCategoriesPress: () => void };

export function Hero({ onCategoriesPress }: Props) {
  const { colors } = useTheme();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.textBlock}>
        <Text style={[styles.title, { color: colors.foreground }]}>
          New season, new arrivals
        </Text>
        <Text style={[styles.tagline, { color: colors.foreground }]}>
          Everything you need, delivered to your door.
        </Text>
        <Text style={[styles.body, { color: colors.mutedForeground }]}>
          Electronics, fashion, home essentials and more. Order in minutes, with
          no account required.
        </Text>
        <View style={styles.actions}>
          <Button
            label="Shop now"
            onPress={() => router.push("/shop")}
            style={styles.flex}
          />
          <Button
            label="Categories"
            variant="outline"
            onPress={onCategoriesPress}
            style={styles.flex}
          />
        </View>
      </View>

      <View style={styles.collage}>
        <Image
          source={require("../../../assets/images/hero/headphones.webp")}
          style={[styles.large, { backgroundColor: colors.muted }]}
          contentFit="cover"
          accessibilityLabel="Headphones"
        />
        <View style={styles.column}>
          <Image
            source={require("../../../assets/images/hero/pour-over.webp")}
            style={[styles.small, { backgroundColor: colors.muted }]}
            contentFit="cover"
            accessibilityLabel="Pour-over coffee set"
          />
          <Image
            source={require("../../../assets/images/hero/shirt.webp")}
            style={[styles.small, { backgroundColor: colors.muted }]}
            contentFit="cover"
            accessibilityLabel="Shirt"
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: spacing.lg, gap: spacing.xl },
  textBlock: { gap: spacing.md },
  title: {
    fontFamily: fonts.bold,
    fontSize: 32,
    lineHeight: 36,
    letterSpacing: -0.9,
  },
  tagline: {
    fontFamily: fonts.semibold,
    fontSize: fontSize.base,
    lineHeight: 23,
  },
  body: { fontFamily: fonts.regular, fontSize: fontSize.sm, lineHeight: 21 },
  actions: { flexDirection: "row", gap: 10, paddingTop: spacing.xs },
  flex: { flex: 1 },
  collage: { flexDirection: "row", gap: 10, height: 196 },
  large: { flex: 1.15, height: "100%", borderRadius: radius.xl },
  column: { flex: 1, gap: 10 },
  small: { flex: 1, borderRadius: radius.xl },
});
