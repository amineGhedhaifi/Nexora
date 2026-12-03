import { useCallback, useEffect, useState } from "react";
import { useFocusEffect } from "expo-router";
import { useAuth } from "@/context/AuthProvider";
import {
  getGuestTrackingToken,
  getOrderApi,
  mapBackendOrder,
} from "@/lib/api/orders";
import type { Order } from "@/types/order";

export function useOrder(orderId: string | undefined) {
  const { isAuthenticated } = useAuth();
  const [loading, setLoading] = useState(true);
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchOrder = useCallback(async () => {
    if (!orderId) {
      setOrder(null);
      setLoading(false);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      let backendOrder;
      if (isAuthenticated) {
        const data = await getOrderApi(orderId);
        backendOrder = data.order;
      } else {
        const trackingToken = await getGuestTrackingToken(orderId);
        if (!trackingToken) {
          setOrder(null);
          setError("Tracking token not found for this order.");
          setLoading(false);
          return;
        }
        const data = await getOrderApi(orderId, trackingToken);
        backendOrder = data.order;
      }
      setOrder(mapBackendOrder(backendOrder));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load order");
      setOrder(null);
    } finally {
      setLoading(false);
    }
  }, [orderId, isAuthenticated]);

  useEffect(() => {
    (async () => {
      await fetchOrder();
    })();
  }, [fetchOrder]);

  // Refresh guest order status when the screen regains focus.
  useFocusEffect(
    useCallback(() => {
      if (!isAuthenticated && orderId) {
        void (async () => {
          try {
            const trackingToken = await getGuestTrackingToken(orderId);
            if (!trackingToken) return;
            const data = await getOrderApi(orderId, trackingToken);
            setOrder(mapBackendOrder(data.order));
            setError(null);
          } catch {
            // Keep the last known state on refresh failure; never
            // delete locally stored orders due to temporary network issues.
          }
        })();
      }
    }, [isAuthenticated, orderId]),
  );

  const refetch = useCallback(() => {
    void fetchOrder();
  }, [fetchOrder]);

  return { order, loading, error, refetch };
}
