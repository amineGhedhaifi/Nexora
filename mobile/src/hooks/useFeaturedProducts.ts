import { useCallback, useEffect, useState } from "react";
import { getFeaturedProducts } from "@/lib/api/products";
import type { Product } from "@/types/product";

type UseFeaturedProductsReturn = {
  products: Product[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
};

export function useFeaturedProducts(limit = 6): UseFeaturedProductsReturn {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await getFeaturedProducts(limit);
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
      const data = await getFeaturedProducts(limit);
      setProducts(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load products");
    } finally {
      setLoading(false);
    }
  }, [limit]);

  return { products, loading, error, refetch };
}
