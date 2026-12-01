// hooks/useProducts.ts
import { useCallback, useEffect, useState } from "react";
import { getProducts } from "@/lib/api/products";
import type { Product } from "@/types/product";

type UseProductsArgs = {
  category: string | null;
  q: string | null;
  page: number; // 1-based
  limit: number;
};

type Result = {
  key: string;
  products: Product[];
  totalPages: number;
  error: string | null;
};

export function useProducts({ category, q, page, limit }: UseProductsArgs) {
  const [reloadKey, setReloadKey] = useState(0);
  const [result, setResult] = useState<Result | null>(null);

  const requestKey = `${category ?? ""}|${q ?? ""}|${page}|${limit}|${reloadKey}`;

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const data = await getProducts({ category, q, page, limit });
        if (cancelled) return;
        setResult({
          key: requestKey,
          products: data.products,
          totalPages: data.pagination.totalPages,
          error: null,
        });
      } catch (e) {
        if (cancelled) return;
        setResult((prev) => ({
          key: requestKey,
          products: [],
          totalPages: prev?.totalPages ?? 0,
          error: e instanceof Error ? e.message : "Failed to load products",
        }));
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [requestKey, category, q, page, limit]);

  const refetch = useCallback(() => setReloadKey((k) => k + 1), []);

  const isCurrent = result?.key === requestKey;
  const loading = !isCurrent;
  const error = isCurrent ? result.error : null;
  const products = isCurrent ? result.products : [];
  // Keep the last known totalPages while loading so the pagination bar doesn't flicker.
  const totalPages = Math.max(1, result?.totalPages ?? 1);

  return { products, loading, error, refetch, totalPages };
}
