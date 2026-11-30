import { apiFetch } from "./client";
import type { Category } from "@/types/category";

export async function getCategories(): Promise<Category[]> {
  const data = await apiFetch<{ categories?: Category[] }>("/api/categories");
  return data.categories ?? [];
}
