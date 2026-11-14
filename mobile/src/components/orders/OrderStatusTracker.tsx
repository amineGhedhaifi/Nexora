import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/theme/ThemeProvider";
import { fonts, fontSize, spacing } from "@/theme/tokens";
import type { OrderStatus } from "@/types/order";

const STEPS = [
  { status: "ordered", label: "Ordered" },
  { status: "shipping", label: "Shipping" },
  { status: "delivered", label: "Delivered" },
] as const;

const DOT = 28;
const LINE = 3;

export function OrderStatusTracker({ status }: { status: OrderStatus }) {
  const { colors } = useTheme();

  if (status === "cancelled") {
    return (
      <View style={styles.cancelled}>
        <Ionicons name="close-circle" size={24} color={colors.destructive} />
        <Text style={[styles.cancelledText, { color: colors.destructive }]}>
          This order was cancelled
        </Text>
      </View>
    );
  }

  const current = STEPS.findIndex((s) => s.status === status);

  return (
    <View
      style={styles.row}
      accessible
      accessibilityLabel={`Order status: ${STEPS[current].label}, step ${
        current + 1
      } of ${STEPS.length}`}
    >
      {STEPS.map((step, index) => {
        const reached = index <= current;
        const isLast = index === STEPS.length - 1;

        return (
          <View key={step.status} style={styles.step}>
            {!isLast && (
              <View
                style={[
                  styles.line,
                  {
                    backgroundColor:
                      index < current ? colors.primary : colors.border,
                  },
                ]}
              />
            )}

            <View
              style={[
                styles.dot,
                {
                  backgroundColor: reached ? colors.primary : colors.card,
                  borderColor: reached ? colors.primary : colors.border,
                },
              ]}
            >
              {reached && (
                <Ionicons
                  name="checkmark"
                  size={16}
                  color={colors.primaryForeground}
                />
              )}
            </View>

            <Text
              style={[
                styles.label,
                {
                  color: reached ? colors.foreground : colors.mutedForeground,
                  fontFamily:
                    index === current ? fonts.semibold : fonts.regular,
                },
              ]}
            >
              {step.label}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row" },
  step: { flex: 1, alignItems: "center", gap: spacing.sm },
  line: {
    position: "absolute",
    top: (DOT - LINE) / 2,
    left: "50%",
    right: "-50%",
    height: LINE,
  },
  dot: {
    width: DOT,
    height: DOT,
    borderRadius: DOT / 2,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  label: { fontSize: fontSize.sm },
  cancelled: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  cancelledText: { fontFamily: fonts.semibold, fontSize: fontSize.base },
});
