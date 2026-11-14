import { useRef, useState, type ComponentRef } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/TextField";
import { useAuth } from "@/context/AuthProvider";
import { useTheme } from "@/theme/ThemeProvider";
import { fonts, fontSize, spacing } from "@/theme/tokens";

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;
const MIN_PASSWORD = 8; // placeholder: match your backend's Zod schema

type Errors = {
  name?: string;
  email?: string;
  password?: string;
  confirm?: string;
};

export function RegisterForm() {
  const { colors } = useTheme();
  const { register } = useAuth();
  const emailRef = useRef<ComponentRef<typeof TextInput>>(null);
  const passwordRef = useRef<ComponentRef<typeof TextInput>>(null);
  const confirmRef = useRef<ComponentRef<typeof TextInput>>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const validate = (): Errors => {
    const next: Errors = {};
    if (name.trim().length < 2) next.name = "Enter your full name";
    if (!EMAIL_PATTERN.test(email.trim()))
      next.email = "Enter a valid email address";
    if (password.length < MIN_PASSWORD)
      next.password = `Use at least ${MIN_PASSWORD} characters`;
    if (confirm !== password) next.confirm = "Passwords do not match";
    return next;
  };

  const handleSubmit = async () => {
    if (submitting) return;

    const next = validate();
    setErrors(next);
    setFormError("");
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);
    try {
      await register(name.trim(), email.trim(), password);
    } catch {
      setFormError("Could not create your account. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <View style={styles.form}>
      <Text style={[styles.title, { color: colors.foreground }]}>
        Create an account
      </Text>

      <TextField
        label="Full name"
        value={name}
        onChangeText={setName}
        error={errors.name}
        placeholder="Sara Benali"
        autoCapitalize="words"
        autoComplete="name"
        textContentType="name"
        returnKeyType="next"
        onSubmitEditing={() => emailRef.current?.focus()}
      />

      <TextField
        label="Email"
        value={email}
        onChangeText={setEmail}
        error={errors.email}
        inputRef={emailRef}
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
        error={errors.password}
        inputRef={passwordRef}
        placeholder={`At least ${MIN_PASSWORD} characters`}
        secureTextEntry
        autoCapitalize="none"
        autoComplete="new-password"
        textContentType="newPassword"
        returnKeyType="next"
        onSubmitEditing={() => confirmRef.current?.focus()}
      />

      <TextField
        label="Confirm password"
        value={confirm}
        onChangeText={setConfirm}
        error={errors.confirm}
        inputRef={confirmRef}
        placeholder="Repeat your password"
        secureTextEntry
        autoCapitalize="none"
        autoComplete="new-password"
        textContentType="newPassword"
        returnKeyType="done"
        onSubmitEditing={handleSubmit}
      />

      {formError ? (
        <Text style={[styles.formError, { color: colors.destructive }]}>
          {formError}
        </Text>
      ) : null}

      <Button
        label={submitting ? "Creating account…" : "Create account"}
        onPress={handleSubmit}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  form: { gap: spacing.lg },
  title: { fontFamily: fonts.semibold, fontSize: fontSize["2xl"] },
  formError: { fontFamily: fonts.regular, fontSize: fontSize.sm },
});
