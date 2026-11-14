import { Pressable, StyleSheet, Text, View } from "react-native";
import Svg, { Path } from "react-native-svg";
import { fonts, radius } from "@/theme/tokens";
import { useTheme } from "@/theme/ThemeProvider";

const APP_NAME = "Nexora";

export function Logo({ onPress }: { onPress?: () => void }) {
  const { colors } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole="button"
      accessibilityLabel={`${APP_NAME} home`}
      style={styles.row}
    >
      <View style={[styles.mark, { backgroundColor: colors.primary }]}>
        <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
          <Path
            d="M6 19V5l12 14V5"
            stroke={colors.primaryForeground}
            strokeWidth={2.75}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      </View>
      <Text style={[styles.name, { color: colors.foreground }]}>
        {APP_NAME}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 8 },
  mark: {
    width: 32,
    height: 32,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  name: { fontFamily: fonts.bold, fontSize: 18, letterSpacing: -0.4 },
});
