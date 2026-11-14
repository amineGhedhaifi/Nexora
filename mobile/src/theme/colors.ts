export type ColorTokens = {
  background: string;
  foreground: string;
  surface: string;
  card: string;
  cardForeground: string;
  popover: string;
  popoverForeground: string;
  primary: string;
  primaryHover: string;
  primaryForeground: string;
  link: string;
  secondary: string;
  secondaryForeground: string;
  muted: string;
  mutedForeground: string;
  accent: string;
  accentForeground: string;
  destructive: string;
  border: string;
  input: string;
  ring: string;
  success: string;
  successSoft: string;
  warning: string;
  warningSoft: string;
  info: string;
  infoSoft: string;
  overlay: string;
};

export const lightColors: ColorTokens = {
  background: "#f5f3ff",
  foreground: "#1e1333",
  surface: "#ede9fe",
  card: "#ede9fe",
  cardForeground: "#1e1333",
  popover: "#f5f3ff",
  popoverForeground: "#1e1333",
  primary: "#7c3aed",
  primaryHover: "#6d28d9",
  primaryForeground: "#ffffff",
  link: "#6d28d9",
  secondary: "#ede9fe",
  secondaryForeground: "#1e1333",
  muted: "#ede9fe",
  mutedForeground: "#7c6b9e",
  accent: "#ede9fe",
  accentForeground: "#5b21b6",
  destructive: "#dc2626",
  border: "#ddd6fe",
  input: "#c4b5fd",
  ring: "#7c3aed",
  success: "#15803d",
  successSoft: "#f0fdf4",
  warning: "#b45309",
  warningSoft: "#fffbeb",
  info: "#1d4ed8",
  infoSoft: "#eff6ff",
  overlay: "rgba(30, 19, 51, 0.5)",
};

export const darkColors: ColorTokens = {
  background: "#0d0f14",
  foreground: "#f6f7f9",
  surface: "#121419",
  card: "#16181e",
  cardForeground: "#f6f7f9",
  popover: "#1b1d24",
  popoverForeground: "#f6f7f9",
  primary: "#2563eb",
  primaryHover: "#3b82f6",
  primaryForeground: "#fafafa",
  link: "#60a5fa",
  secondary: "#25272e",
  secondaryForeground: "#f6f7f9",
  muted: "#25272e",
  mutedForeground: "#a1a6b0",
  accent: "#212c47",
  accentForeground: "#dbe6fb",
  destructive: "#f87171",
  border: "rgba(255, 255, 255, 0.10)",
  input: "rgba(255, 255, 255, 0.15)",
  ring: "#3b82f6",
  success: "#4ade80",
  successSoft: "rgba(74, 222, 128, 0.15)",
  warning: "#fbbf24",
  warningSoft: "rgba(251, 191, 36, 0.15)",
  info: "#60a5fa",
  infoSoft: "rgba(96, 165, 250, 0.15)",
  overlay: "rgba(0, 0, 0, 0.6)",
};
