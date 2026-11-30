import { useCallback, useEffect, useState } from "react";
import { getCategories } from "@/lib/api/categories";
import type { Category } from "@/types/category";

type UseCategoriesReturn = {
  categories: Category[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
};

export function useCategories(): UseCategoriesReturn {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await getCategories();
        if (mounted) setCategories(data);
      } catch (err) {
        if (mounted)
          setError(err instanceof Error ? err.message : "Failed to load categories");
      } finally {
        if (mounted) setLoading(false);
      }
    }

    load();

    return () => {
      mounted = false;
    };
  }, []);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getCategories();
      setCategories(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load categories");
    } finally {
      setLoading(false);
    }
  }, []);

  return { categories, loading, error, refetch };
}
