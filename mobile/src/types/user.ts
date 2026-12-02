export type UserRole = "CLIENT" | "ADMIN";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  /** Returned by /auth/register and /auth/me, not by /auth/login or /auth/refresh. */
  createdAt?: string;
}

/** What login and refresh return: the user plus a short-lived access token. */
export interface AuthSession {
  user: User;
  accessToken: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export const AUTH_STORAGE_KEYS = {
  accessToken: "nexora.access_token",
  refreshToken: "nexora.refresh_token",
  user: "nexora.user",
} as const;
