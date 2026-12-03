import { useRef, useState, type ComponentRef } from "react";
import { StyleSheet, TextInput, View, type TextInputProps } from "react-native";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/TextField";
import { useAuth } from "@/context/AuthProvider";
import { spacing } from "@/theme/tokens";
import type { ShippingInfo } from "@/types/order";

type Field = keyof ShippingInfo;

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;

const FIELDS: {
  key: Field;
  label: string;
  placeholder: string;
  props?: TextInputProps;
}[] = [
  {
    key: "firstName",
    label: "First name",
    placeholder: "Sara",
    props: { autoCapitalize: "words", autoComplete: "given-name" },
  },
  {
    key: "lastName",
    label: "Last name",
    placeholder: "Benali",
    props: { autoCapitalize: "words", autoComplete: "family-name" },
  },
  {
    key: "email",
    label: "Email",
    placeholder: "you@example.com",
    props: {
      keyboardType: "email-address",
      autoCapitalize: "none",
      autoCorrect: false,
      autoComplete: "email",
    },
  },
  {
    key: "phone",
    label: "Phone",
    placeholder: "+213 555 123 456",
    props: { keyboardType: "phone-pad", autoComplete: "tel" },
  },
  {
    key: "address",
    label: "Address",
    placeholder: "Street and number",
    props: { autoCapitalize: "words", autoComplete: "street-address" },
  },
  {
    key: "city",
    label: "City",
    placeholder: "Algiers",
    props: { autoCapitalize: "words" },
  },
  {
    key: "postalCode",
    label: "Postal code",
    placeholder: "16000",
    props: { autoComplete: "postal-code" },
  },
  {
    key: "country",
    label: "Country",
    placeholder: "Algeria",
    props: { autoCapitalize: "words", autoComplete: "country" },
  },
];

type Props = {
  submitLabel: string;
  onSubmit: (info: ShippingInfo) => void;
  isLoading?: boolean;
};

export function ShippingForm({ submitLabel, onSubmit, isLoading = false }: Props) {
  const { user } = useAuth();
  const inputs = useRef<
    Partial<Record<Field, ComponentRef<typeof TextInput> | null>>
  >({});

  const [values, setValues] = useState<ShippingInfo>({
    firstName: "",
    lastName: "",
    email: user?.email ?? "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    country: "",
  });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});

  const validate = () => {
    const next: Partial<Record<Field, string>> = {};
    for (const { key, label } of FIELDS) {
      if (!values[key].trim()) next[key] = `${label} is required`;
    }
    if (!next.email && !EMAIL_PATTERN.test(values.email.trim()))
      next.email = "Enter a valid email address";
    if (!next.phone && values.phone.replace(/\D/g, "").length < 8)
      next.phone = "Enter a valid phone number";
    return next;
  };

  const handleSubmit = () => {
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const trimmed = Object.fromEntries(
      Object.entries(values).map(([k, v]) => [k, v.trim()]),
    ) as unknown as ShippingInfo;
    onSubmit(trimmed);
  };

  return (
    <View style={styles.form}>
      {FIELDS.map((field, index) => {
        const isLast = index === FIELDS.length - 1;
        return (
          <TextField
            key={field.key}
            label={field.label}
            placeholder={field.placeholder}
            value={values[field.key]}
            onChangeText={(text) =>
              setValues((prev) => ({ ...prev, [field.key]: text }))
            }
            error={errors[field.key]}
            inputRef={(el) => {
              inputs.current[field.key] = el;
            }}
            returnKeyType={isLast ? "done" : "next"}
            onSubmitEditing={() =>
              isLast
                ? handleSubmit()
                : inputs.current[FIELDS[index + 1].key]?.focus()
            }
            {...field.props}
          />
        );
      })}

      <Button label={submitLabel} onPress={handleSubmit} isLoading={isLoading} />
    </View>
  );
}

const styles = StyleSheet.create({
  form: { gap: spacing.lg },
});
