import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useAuth } from "@/context/AuthProvider";
import type { Product } from "@/types/product";
import {
  fetchCart as fetchCartApi,
  addCartItemApi,
  updateCartItemApi,
  removeCartItemApi,
  clearCartApi,
} from "@/lib/api/cart";

export type CartItem = { product: Product; quantity: number };

type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  addItem: (product: Product) => void;
  setQuantity: (productId: string, quantity: number) => void;
  clearCart: () => Promise<void>;
  loading: boolean;
  error: string | null;
};

const GUEST_CART_KEY = "nexora.cart.guest";

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loaded = useRef(false);
  const mergedRef = useRef<Set<string>>(new Set());
  const mutationRef = useRef(0);
  const wasAuthenticated = useRef(false);

  // Reconcile local state with the authoritative backend cart.
  const reconcile = useCallback(async () => {
    const seq = ++mutationRef.current;
    try {
      const fresh = await fetchCartApi();
      if (seq === mutationRef.current) {
        setItems(fresh);
        setError(null);
      }
    } catch (err) {
      if (seq === mutationRef.current) {
        setError(
          err instanceof Error ? err.message : "Failed to sync cart",
        );
        setLoading(false);
      }
    }
  }, []);

  // ---- Guest persistence ----

  const loadGuestCart = useCallback(async () => {
    const seq = ++mutationRef.current;
    try {
      const raw = await AsyncStorage.getItem(GUEST_CART_KEY).catch(() => null);
      if (raw) {
        let parsed: CartItem[];
        try {
          parsed = JSON.parse(raw);
        } catch {
          await AsyncStorage.removeItem(GUEST_CART_KEY).catch(() => {});
          if (seq === mutationRef.current) setItems([]);
          return;
        }
        if (seq === mutationRef.current) setItems(parsed);
      } else if (seq === mutationRef.current) {
        setItems([]);
      }
    } catch {
      if (seq === mutationRef.current) setItems([]);
    } finally {
      if (seq === mutationRef.current) setLoading(false);
    }
  }, []);

  // ---- Authenticated API ----

  const loadAuthenticatedCart = useCallback(async () => {
    const seq = ++mutationRef.current;
    try {
      const fresh = await fetchCartApi();
      if (seq === mutationRef.current) {
        setItems(fresh);
        setError(null);
      }
    } catch (err) {
      if (seq === mutationRef.current) {
        setError(
          err instanceof Error ? err.message : "Failed to load cart",
        );
        setItems([]);
      }
    } finally {
      if (seq === mutationRef.current) setLoading(false);
    }
  }, []);

  // ---- Guest -> authenticated merge (login) ----

  const mergeGuestCart = useCallback(async () => {
    const seq = ++mutationRef.current;

    const loadBackend = async () => {
      if (seq === mutationRef.current && isAuthenticated) {
        await loadAuthenticatedCart();
      }
    };

    const raw = await AsyncStorage.getItem(GUEST_CART_KEY).catch(() => null);
    if (seq !== mutationRef.current || !raw) {
      await loadBackend();
      return;
    }

    let guestItems: CartItem[];
    try {
      guestItems = JSON.parse(raw);
    } catch {
      await AsyncStorage.removeItem(GUEST_CART_KEY).catch(() => {});
      await loadBackend();
      return;
    }

    if (guestItems.length === 0) {
      await AsyncStorage.removeItem(GUEST_CART_KEY).catch(() => {});
      await loadBackend();
      return;
    }

    // Skip items already merged on a previous (partial) attempt.
    const pending = guestItems.filter(
      (i) => !mergedRef.current.has(i.product.id),
    );
    if (pending.length === 0) {
      await AsyncStorage.removeItem(GUEST_CART_KEY).catch(() => {});
      await loadBackend();
      return;
    }

    setLoading(true);
    let allSucceeded = true;

    for (const item of pending) {
      if (seq !== mutationRef.current) {
        setLoading(false);
        return;
      }
      try {
        // POST increments quantity server-side, so re-sending would duplicate.
        await addCartItemApi(item.product.id, item.quantity);
        mergedRef.current.add(item.product.id);
      } catch {
        allSucceeded = false;
        break;
      }
    }

    if (seq !== mutationRef.current) {
      setLoading(false);
      return;
    }

    // Never clear the guest cart until the entire merge succeeds.
    if (allSucceeded && isAuthenticated) {
      await AsyncStorage.removeItem(GUEST_CART_KEY).catch(() => {});
      mergedRef.current.clear();
    } else if (!allSucceeded) {
      setError(
        "Some cart items could not be synced. Guest items remain saved locally.",
      );
    }

    // Always load the authoritative backend cart so authenticated carts
    // are persistent across logins and app restarts.
    await loadBackend();
    if (seq === mutationRef.current) setLoading(false);
  }, [isAuthenticated, loadAuthenticatedCart]);

  // ---- Mutations ----

  const addItem = useCallback(
    (product: Product) => {
      setItems((prev) => {
        const existing = prev.find((i) => i.product.id === product.id);
        if (existing) {
          return prev.map((i) =>
            i.product.id === product.id
              ? { ...i, quantity: i.quantity + 1 }
              : i,
          );
        }
        return [...prev, { product, quantity: 1 }];
      });

      if (!isAuthenticated) return;

      const seq = ++mutationRef.current;
      addCartItemApi(product.id, 1)
        .then(() => {
          if (seq === mutationRef.current) reconcile();
        })
        .catch((err: unknown) => {
          if (seq === mutationRef.current) {
            setError(
              err instanceof Error ? err.message : "Failed to add item",
            );
          }
        });
    },
    [isAuthenticated, reconcile],
  );

  const setQuantity = useCallback(
    (productId: string, quantity: number) => {
      setItems((prev) =>
        quantity <= 0
          ? prev.filter((i) => i.product.id !== productId)
          : prev.map((i) =>
              i.product.id === productId ? { ...i, quantity } : i,
            ),
      );

      if (!isAuthenticated) return;

      const seq = ++mutationRef.current;
      const request =
        quantity <= 0
          ? removeCartItemApi(productId)
          : updateCartItemApi(productId, quantity);

      request
        .then(() => {
          if (seq === mutationRef.current) reconcile();
        })
        .catch((err: unknown) => {
          if (seq === mutationRef.current) {
            setError(
              err instanceof Error
                ? err.message
                : "Failed to update cart item",
            );
          }
        });
    },
    [isAuthenticated, reconcile],
  );

  // ---- Clear cart ----

  const clearCart = useCallback(async () => {
    setItems([]);
    if (isAuthenticated) {
      try {
        await clearCartApi();
      } catch {
        // Local state already cleared; ignore backend clear failures.
      }
    } else {
      await AsyncStorage.removeItem(GUEST_CART_KEY).catch(() => {});
    }
  }, [isAuthenticated]);

  // ---- Effects ----

  // Wait for AuthProvider session restoration before loading any cart.
  // Never load guest data while authenticated.
  useEffect(() => {
    if (authLoading) return;
    if (loaded.current) return;

    const timer = setTimeout(() => {
      if (isAuthenticated) {
        loadAuthenticatedCart();
      } else {
        loadGuestCart();
      }
      loaded.current = true;
    }, 0);

    return () => clearTimeout(timer);
  }, [authLoading, isAuthenticated, loadAuthenticatedCart, loadGuestCart]);

  // Merge guest cart into the account cart after login.
  useEffect(() => {
    if (!isAuthenticated || !loaded.current) return;
    mergeGuestCart();
  }, [isAuthenticated, loaded, mergeGuestCart]);

  // Logout: clear authenticated cart data immediately and start fresh as guest.
  useEffect(() => {
    const prevWasAuthenticated = wasAuthenticated.current;
    wasAuthenticated.current = isAuthenticated;

    if (!(prevWasAuthenticated && !isAuthenticated)) return;

    const timer = setTimeout(() => {
      setItems([]);
      setError(null);
      mergedRef.current = new Set();
      loaded.current = false;
      AsyncStorage.removeItem(GUEST_CART_KEY).catch(() => {});
      loadGuestCart();
      loaded.current = true;
    }, 0);

    return () => clearTimeout(timer);
  }, [isAuthenticated, loadGuestCart]);

  const value = useMemo(
    () => ({
      items,
      itemCount: items.reduce((sum, i) => sum + i.quantity, 0),
      subtotal: items.reduce(
        (sum, i) => sum + i.product.price * i.quantity,
        0,
      ),
      addItem,
      setQuantity,
      clearCart,
      loading,
      error,
    }),
    [items, addItem, setQuantity, clearCart, loading, error],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
