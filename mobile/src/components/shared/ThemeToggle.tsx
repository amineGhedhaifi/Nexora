import { Pressable, StyleSheet, Text, View } from "react-native";
import { useTheme, type ThemePreference } from "@/theme/ThemeProvider";
import { fonts, fontSize, MIN_TOUCH, radius } from "@/theme/tokens";

const OPTIONS: { value: ThemePreference; label: string }[] = [
  { value: "system", label: "System" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

export function ThemeToggle() {
  const { colors, preference, setPreference } = useTheme();

  return (
    <View
      accessibilityRole="radiogroup"
      style={[
        styles.track,
        { backgroundColor: colors.muted, borderColor: colors.border },
      ]}
    >
      {OPTIONS.map((option) => {
        const selected = preference === option.value;
        return (
          <Pressable
            key={option.value}
            onPress={() => setPreference(option.value)}
            accessibilityRole="radio"
            accessibilityState={{ selected }}
            style={[
              styles.segment,
              selected && { backgroundColor: colors.primary },
            ]}
          >
            <Text
              style={[
                styles.label,
                {
                  color: selected
                    ? colors.primaryForeground
                    : colors.mutedForeground,
                },
              ]}
            >
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    flexDirection: "row",
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: 3,
  },
  segment: {
    flex: 1,
    minHeight: MIN_TOUCH - 8,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius.md,
    paddingHorizontal: 12,
  },
  label: { fontFamily: fonts.medium, fontSize: fontSize.sm },
});
