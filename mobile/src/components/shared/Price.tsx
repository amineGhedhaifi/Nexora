import { StyleSheet, Text } from "react-native";
import { formatPrice } from "@/lib/format";
import { useTheme } from "@/theme/ThemeProvider";
import { fonts, fontSize } from "@/theme/tokens";

export function Price({ value }: { value: number }) {
  const { colors } = useTheme();
  return (
    <Text style={[styles.price, { color: colors.link }]}>
      {formatPrice(value)}
    </Text>
  );
}

const styles = StyleSheet.create({
  price: { fontFamily: fonts.bold, fontSize: fontSize.base },
});
