import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import { useState } from "react";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/theme/ThemeProvider";

type Props = {
  uri: string | null;
  label: string;
  style?: StyleProp<ViewStyle>;
};

export function ProductImage({ uri, label, style }: Props) {
  const { colors } = useTheme();
  const [error, setError] = useState(false);
  const hasImage = Boolean(uri) && !error;

  return (
    <View style={[styles.box, { backgroundColor: colors.muted }, style]}>
      {hasImage ? (
        <Image
          source={{ uri: uri as string }}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          transition={150}
          accessibilityLabel={label}
          onError={() => setError(true)}
        />
      ) : (
        <Ionicons
          name="image-outline"
          size={28}
          color={colors.mutedForeground}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: "center", justifyContent: "center", overflow: "hidden" },
});
