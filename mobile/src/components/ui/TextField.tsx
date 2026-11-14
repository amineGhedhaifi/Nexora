import { useState, type ComponentRef, type Ref } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputProps,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/theme/ThemeProvider";
import { fonts, fontSize, MIN_TOUCH, radius, spacing } from "@/theme/tokens";

type TextInputHandle = ComponentRef<typeof TextInput>;

type Props = Omit<TextInputProps, "style"> & {
  label: string;
  error?: string;
  inputRef?: Ref<TextInputHandle>;
};

export function TextField({
  label,
  error,
  inputRef,
  secureTextEntry,
  ...inputProps
}: Props) {
  const { colors } = useTheme();
  const [hidden, setHidden] = useState(true);
  const isPassword = Boolean(secureTextEntry);

  return (
    <View style={styles.wrapper}>
      <Text style={[styles.label, { color: colors.foreground }]}>{label}</Text>

      <View
        style={[
          styles.field,
          {
            backgroundColor: colors.card,
            borderColor: error ? colors.destructive : colors.input,
          },
        ]}
      >
        <TextInput
          {...inputProps}
          ref={inputRef}
          secureTextEntry={isPassword && hidden}
          placeholderTextColor={colors.mutedForeground}
          accessibilityLabel={label}
          style={[styles.input, { color: colors.foreground }]}
        />

        {isPassword && (
          <Pressable
            onPress={() => setHidden((h) => !h)}
            accessibilityRole="button"
            accessibilityLabel={hidden ? "Show password" : "Hide password"}
            hitSlop={8}
          >
            <Ionicons
              name={hidden ? "eye-outline" : "eye-off-outline"}
              size={20}
              color={colors.mutedForeground}
            />
          </Pressable>
        )}
      </View>

      {error ? (
        <Text style={[styles.error, { color: colors.destructive }]}>
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: spacing.xs },
  label: { fontFamily: fonts.medium, fontSize: fontSize.sm },
  field: {
    flexDirection: "row",
    alignItems: "center",
    height: MIN_TOUCH + 4,
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
    borderRadius: radius.lg,
    borderWidth: 1,
  },
  input: { flex: 1, fontFamily: fonts.regular, fontSize: fontSize.base },
  error: { fontFamily: fonts.regular, fontSize: fontSize.sm },
});
