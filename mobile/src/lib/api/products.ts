import { apiFetch, ApiError } from "./client";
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

interface ApiPagination {
  page?: number;
  limit?: number;
  total?: number;
  totalPages?: number;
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

interface ApiProductDetailResponse {
  product?: ApiProduct;
}

export async function getNewArrivals(limit = 4): Promise<Product[]> {
  const data = await apiFetch<ApiNewArrivalsResponse>(
    `/api/products?page=1&limit=${limit}`
  );
  return (data.products ?? []).map(mapProduct);
}

export async function getProduct(id: string): Promise<Product> {
  const data = await apiFetch<ApiProductDetailResponse>(`/api/products/id/${id}`);
  if (!data.product) {
    throw new ApiError("Product not found.", 404);
  }
  return mapProduct(data.product);
}

export interface ProductFilters {
  category?: string | null;
  q?: string | null;
  page?: number;
  limit?: number;
}

export interface ProductsResponse {
  products: Product[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export async function getProducts(
  filters: ProductFilters,
): Promise<ProductsResponse> {
  const params = new URLSearchParams();
  if (filters.category) params.set("category", filters.category);
  if (filters.q) params.set("q", filters.q);
  if (filters.page) params.set("page", String(filters.page));
  if (filters.limit) params.set("limit", String(filters.limit));

  const data = await apiFetch<{
    products?: ApiProduct[];
    pagination?: ApiPagination;
  }>(`/api/products?${params.toString()}`);

  return {
    products: (data.products ?? []).map(mapProduct),
    pagination: {
      page: data.pagination?.page ?? 1,
      limit: data.pagination?.limit ?? filters.limit ?? 12,
      total: data.pagination?.total ?? 0,
      totalPages: data.pagination?.totalPages ?? 0,
    },
  };
}
