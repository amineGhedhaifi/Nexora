import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import * as SecureStore from "expo-secure-store";
import { apiFetch, ApiError } from "@/lib/api";
import type { User } from "@/types/user";
import { AUTH_STORAGE_KEYS } from "@/types/user";

type AuthContextValue = {
  user: User | null;
  accessToken: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshSession: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function restoreSession() {
      try {
        const [storedUser, storedToken] = await Promise.all([
          SecureStore.getItemAsync(AUTH_STORAGE_KEYS.user),
          SecureStore.getItemAsync(AUTH_STORAGE_KEYS.accessToken),
        ]);

        if (mounted && storedUser && storedToken) {
          setUser(JSON.parse(storedUser) as User);
          setAccessToken(storedToken);
        }
      } catch {
        // Ignore restore errors; unauthenticated state is the safe default.
      } finally {
        if (mounted) {
          setIsLoading(false);
        }
      }
    }

    restoreSession();

    return () => {
      mounted = false;
    };
  }, []);

  const register = useCallback(
    async (name: string, email: string, password: string) => {
      await apiFetch<{ status: string; data: { user: User } }>(
        "/api/auth/register",
        {
          method: "POST",
          body: JSON.stringify({ name, email, password }),
        },
      );
    },
    [],
  );

  const login = useCallback(
    async (email: string, password: string) => {
      const response = await apiFetch<{
        status: string;
        data: { user: User; accessToken: string; refreshToken: string };
      }>("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });

      const { user: loggedInUser, accessToken, refreshToken } = response.data;

      await SecureStore.setItemAsync(
        AUTH_STORAGE_KEYS.accessToken,
        accessToken,
      );
      await SecureStore.setItemAsync(
        AUTH_STORAGE_KEYS.refreshToken,
        refreshToken,
      );
      await SecureStore.setItemAsync(
        AUTH_STORAGE_KEYS.user,
        JSON.stringify(loggedInUser),
      );

      setUser(loggedInUser);
      setAccessToken(accessToken);
    },
    [],
  );

  const logout = useCallback(async () => {
    const refreshToken = await SecureStore.getItemAsync(
      AUTH_STORAGE_KEYS.refreshToken,
    );

    try {
      if (refreshToken) {
        await fetch(`${process.env.EXPO_PUBLIC_API_URL}/api/auth/logout`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ refreshToken }),
        });
      }
    } catch {
      // Best-effort backend logout; always clear local state regardless.
    }

    await SecureStore.deleteItemAsync(AUTH_STORAGE_KEYS.accessToken);
    await SecureStore.deleteItemAsync(AUTH_STORAGE_KEYS.refreshToken);
    await SecureStore.deleteItemAsync(AUTH_STORAGE_KEYS.user);

    setUser(null);
    setAccessToken(null);
  }, []);

  const refreshSession = useCallback(async () => {
    const storedRefreshToken = await SecureStore.getItemAsync(
      AUTH_STORAGE_KEYS.refreshToken,
    );

    if (!storedRefreshToken) {
      throw new ApiError("No refresh token available", 401);
    }

    const response = await fetch(`${process.env.EXPO_PUBLIC_API_URL}/api/auth/refresh`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ refreshToken: storedRefreshToken }),
    });

    if (!response.ok) {
      throw new ApiError("Refresh failed", response.status);
    }

    const data = await response.json();
    const newAccessToken = data.data?.accessToken as string | undefined;
    const newRefreshToken = data.data?.refreshToken as string | undefined;

    if (!newAccessToken || !newRefreshToken) {
      throw new ApiError("Invalid refresh response", 401);
    }

    await SecureStore.setItemAsync(AUTH_STORAGE_KEYS.accessToken, newAccessToken);
    await SecureStore.setItemAsync(AUTH_STORAGE_KEYS.refreshToken, newRefreshToken);

    setAccessToken(newAccessToken);
  }, []);

  const value = useMemo(
    () => ({
      user,
      accessToken,
      isLoading,
      isAuthenticated: !!user && !!accessToken,
      login,
      register,
      logout,
      refreshSession,
    }),
    [user, accessToken, isLoading, login, register, logout, refreshSession],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
