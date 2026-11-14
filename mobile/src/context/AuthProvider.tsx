import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { User } from "@/types/user";

type AuthContextValue = {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  // Mock only: pretends the account was created. Replaced by an API call later.
  const register = useCallback(
    async (name: string, email: string, _password: string) => {
      setUser({
        id: "1",
        name,
        email,
        role: "CLIENT",
        createdAt: new Date().toISOString(),
      });
    },
    [],
  );

  // Mock only: pretends the login worked. Replaced by an API call later.
  const login = useCallback(async (email: string, _password: string) => {
    setUser({
      id: "1",
      name: email.split("@")[0] || "Sara",
      email: email || "sara@example.com",
      role: "CLIENT",
      createdAt: "2026-09-12T10:00:00.000Z",
    });
  }, []);

  const logout = useCallback(() => setUser(null), []);

  const value = useMemo(
    () => ({ user, login, register, logout }),
    [user, login, register, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
