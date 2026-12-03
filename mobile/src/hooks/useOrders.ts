import { useCallback, useEffect, useState } from "react";
import { useAuth } from "@/context/AuthProvider";
import {
  getGuestOrders,
  getMyOrdersApi,
  mapBackendOrder,
} from "@/lib/api/orders";
import type { Order } from "@/types/order";

export function useOrders() {
  const { isAuthenticated } = useAuth();
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState<Order[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        setLoading(true);
        setError(null);

        let fetched: Order[];
        if (isAuthenticated) {
          const data = await getMyOrdersApi();
          fetched = data.orders.map((backend) => mapBackendOrder(backend));
        } else {
          fetched = await getGuestOrders();
        }

        if (cancelled) return;
        setOrders(fetched);
      } catch (e) {
        if (cancelled) return;
        setError(e instanceof Error ? e.message : "Failed to load orders");
        setOrders([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [isAuthenticated]);

  const refetch = useCallback(() => {
    if (isAuthenticated) {
      void getMyOrdersApi().then((data) => {
        setOrders(data.orders.map((backend) => mapBackendOrder(backend)));
        setError(null);
      }).catch((e) => {
        setError(e instanceof Error ? e.message : "Failed to load orders");
        setOrders([]);
      });
    } else {
      void getGuestOrders().then((fetched) => {
        setOrders(fetched);
        setError(null);
      }).catch((e) => {
        setError(e instanceof Error ? e.message : "Failed to load orders");
        setOrders([]);
      });
    }
  }, [isAuthenticated]);

  return { orders, loading, error, refetch };
}
