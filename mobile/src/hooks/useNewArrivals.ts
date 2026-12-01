import { useCallback, useEffect, useState } from "react";
import { getNewArrivals } from "@/lib/api/products";
import type { Product } from "@/types/product";

type UseNewArrivalsReturn = {
  products: Product[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
};

export function useNewArrivals(limit = 4): UseNewArrivalsReturn {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await getNewArrivals(limit);
        if (mounted) setProducts(data);
      } catch (err) {
        if (mounted)
          setError(
            err instanceof Error ? err.message : "Failed to load products"
          );
      } finally {
        if (mounted) setLoading(false);
      }
    }

    load();

    return () => {
      mounted = false;
    };
  }, [limit]);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getNewArrivals(limit);
      setProducts(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load products");
    } finally {
      setLoading(false);
    }
  }, [limit]);

  return { products, loading, error, refetch };
}
