import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LoginForm } from "@/components/account/LoginForm";
import { ProfileCard } from "@/components/account/ProfileCard";
import { RegisterForm } from "@/components/account/RegisterForm";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/context/AuthProvider";
import { useTheme } from "@/theme/ThemeProvider";
import { fonts, fontSize, spacing } from "@/theme/tokens";

export default function AccountScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { user, logout } = useAuth();
  const [mode, setMode] = useState<"login" | "register">("login");

  const isLogin = mode === "login";

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + spacing.sm },
      ]}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={[styles.title, { color: colors.foreground }]}>Account</Text>

      {user ? (
        <>
          <ProfileCard user={user} />
          <Button
            label="Log out"
            variant="outline"
            onPress={logout}
            textColor={colors.destructive}
            style={{ borderColor: colors.destructive }}
          />
        </>
      ) : (
        <>
          {isLogin ? <LoginForm /> : <RegisterForm />}

          <Pressable
            onPress={() => setMode(isLogin ? "register" : "login")}
            accessibilityRole="button"
            accessibilityLabel={
              isLogin ? "Switch to create an account" : "Switch to log in"
            }
            style={styles.switch}
          >
            <Text
              style={[styles.switchText, { color: colors.mutedForeground }]}
            >
              {isLogin ? "New here? " : "Already have an account? "}
              <Text style={{ color: colors.link, fontFamily: fonts.semibold }}>
                {isLogin ? "Create an account" : "Log in"}
              </Text>
            </Text>
          </Pressable>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing["2xl"],
    gap: spacing.lg,
  },
  title: { fontFamily: fonts.bold, fontSize: fontSize["3xl"] },
  switch: {
    alignItems: "center",
    justifyContent: "center",
    minHeight: 44,
  },
  switchText: { fontFamily: fonts.regular, fontSize: fontSize.base },
});
