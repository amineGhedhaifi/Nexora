import { useRef, useState, type ComponentRef } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/TextField";
import { useAuth } from "@/context/AuthProvider";
import { useTheme } from "@/theme/ThemeProvider";
import { fonts, fontSize, radius, spacing } from "@/theme/tokens";
import { ApiError } from "@/lib/api";

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;

export function LoginForm() {
  const { colors } = useTheme();
  const { login } = useAuth();
  const passwordRef = useRef<ComponentRef<typeof TextInput>>(null);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (submitting) return;

    const trimmedEmail = email.trim();
    const emailMsg = EMAIL_PATTERN.test(trimmedEmail)
      ? ""
      : "Enter a valid email address";
    const passwordMsg = password ? "" : "Enter your password";

    setEmailError(emailMsg);
    setPasswordError(passwordMsg);
    setFormError("");
    if (emailMsg || passwordMsg) return;

    setSubmitting(true);
    try {
      await login(trimmedEmail, password);
    } catch (error) {
      if (error instanceof ApiError) {
        if (error.status === 0) {
          setFormError(error.message || "Network request failed.");
        } else if (
          error.data &&
          typeof error.data === "object" &&
          "message" in error.data
        ) {
          setFormError(String((error.data as { message: string }).message));
        } else {
          setFormError(error.message || "Login failed.");
        }
      } else {
        setFormError("Login failed. Check your email and password.");
      }
      setSubmitting(false);
    }
  };

  return (
    <View style={styles.form}>
      <Text style={[styles.title, { color: colors.foreground }]}>
        Welcome back
      </Text>

      <TextField
        label="Email"
        value={email}
        onChangeText={setEmail}
        error={emailError}
        placeholder="you@example.com"
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="email"
        textContentType="emailAddress"
        returnKeyType="next"
        onSubmitEditing={() => passwordRef.current?.focus()}
      />

      <TextField
        label="Password"
        value={password}
        onChangeText={setPassword}
        error={passwordError}
        inputRef={passwordRef}
        placeholder="Your password"
        secureTextEntry
        autoCapitalize="none"
        autoComplete="current-password"
        textContentType="password"
        returnKeyType="done"
        onSubmitEditing={handleSubmit}
      />

      {formError ? (
        <Text style={[styles.formError, { color: colors.destructive }]}>
          {formError}
        </Text>
      ) : null}

      <Button label="Log in" onPress={handleSubmit} isLoading={submitting} style={styles.button} />
    </View>
  );
}

const styles = StyleSheet.create({
  form: { gap: spacing.lg },
  title: { fontFamily: fonts.semibold, fontSize: fontSize["2xl"] },
  formError: { fontFamily: fonts.regular, fontSize: fontSize.sm },
  button: { flex: 1, height: 48, borderRadius: radius.lg },
});
