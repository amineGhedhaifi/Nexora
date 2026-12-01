import { apiFetch } from "./client";
import type { Product } from "@/types/product";

interface ApiProduct {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  price: string | number;
  stock: number;
  imageUrl?: string | null;
  category?: { id: string; name: string; slug: string } | null;
  createdAt?: string;
}

interface ApiFeaturedResponse {
  products?: ApiProduct[];
  pagination?: unknown;
}

function mapProduct(api: ApiProduct): Product {
  const price = Number(api.price);
  return {
    id: api.id,
    name: api.name,
    slug: api.slug,
    description: api.description ?? "",
    price: Number.isFinite(price) ? price : 0,
    imageUrl: api.imageUrl || null,
    category: api.category?.slug ?? "",
  };
}

export async function getFeaturedProducts(limit = 6): Promise<Product[]> {
  const data = await apiFetch<ApiFeaturedResponse>(
    `/api/products?page=1&limit=${limit}`
  );
  return (data.products ?? []).map(mapProduct);
}

interface ApiNewArrivalsResponse {
  products?: ApiProduct[];
  pagination?: unknown;
}

export async function getNewArrivals(limit = 4): Promise<Product[]> {
  const data = await apiFetch<ApiNewArrivalsResponse>(
    `/api/products?page=1&limit=${limit}`
  );
  return (data.products ?? []).map(mapProduct);
}
