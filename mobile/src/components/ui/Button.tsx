import {
  Pressable,
  StyleSheet,
  Text,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { useTheme } from "@/theme/ThemeProvider";
import { fonts, fontSize, radius } from "@/theme/tokens";

type Props = {
  label: string;
  onPress: () => void;
  variant?: "primary" | "outline";
  style?: StyleProp<ViewStyle>;
  textColor?: string;
};

export function Button({
  label,
  onPress,
  variant = "primary",
  style,
  textColor,
}: Props) {
  const { colors } = useTheme();
  const primary = variant === "primary";

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [
        styles.base,
        primary
          ? { backgroundColor: pressed ? colors.primaryHover : colors.primary }
          : {
              backgroundColor: pressed ? colors.accent : "transparent",
              borderWidth: 1,
              borderColor: colors.input,
            },
        style,
      ]}
    >
      <Text
        style={[
          styles.label,
          {
            color:
              textColor ??
              (primary ? colors.primaryForeground : colors.accentForeground),
          },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 48,
    borderRadius: radius.lg,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  label: { fontFamily: fonts.semibold, fontSize: fontSize.base },
});
