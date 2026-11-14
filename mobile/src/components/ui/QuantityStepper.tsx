import { StyleSheet, Text, View } from "react-native";
import { IconButton } from "@/components/ui/IconButton";
import { useTheme } from "@/theme/ThemeProvider";
import { fonts, fontSize, spacing } from "@/theme/tokens";

type Props = {
  value: number;
  onChange: (next: number) => void;
};

export function QuantityStepper({ value, onChange }: Props) {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <IconButton
        icon={value === 1 ? "trash-outline" : "remove"}
        label={value === 1 ? "Remove from cart" : "Decrease quantity"}
        onPress={() => onChange(value - 1)}
      />
      <Text
        accessibilityLabel={`Quantity ${value}`}
        style={[styles.value, { color: colors.foreground }]}
      >
        {value}
      </Text>
      <IconButton
        icon="add"
        label="Increase quantity"
        onPress={() => onChange(value + 1)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  value: {
    fontFamily: fonts.semibold,
    fontSize: fontSize.base,
    minWidth: 24,
    textAlign: "center",
  },
});
