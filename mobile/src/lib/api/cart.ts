import { apiFetch } from "./client";
import type { Product } from "@/types/product";

export interface CartItem {
  product: Product;
  quantity: number;
}

interface BackendCartItem {
  id: string;
  quantity: number;
  product: {
    id: string;
    name: string;
    slug: string;
    price: string | number;
    description?: string | null;
    imageUrl?: string | null;
    stock?: number;
    isActive?: boolean;
    category?: { id: string; name: string; slug: string } | null;
  };
}

interface BackendCart {
  id: string;
  items: BackendCartItem[];
  totalItems: number;
  totalAmount: string;
}

function mapBackendCartItem(backend: BackendCartItem): CartItem {
  const price = Number(backend.product.price);
  return {
    product: {
      id: backend.product.id,
      slug: backend.product.slug,
      name: backend.product.name,
      price: Number.isFinite(price) ? price : 0,
      description: backend.product.description ?? "",
      imageUrl: backend.product.imageUrl ?? null,
      category: backend.product.category?.slug ?? "",
    },
    quantity: backend.quantity,
  };
}

export async function fetchCart(): Promise<CartItem[]> {
  const data = await apiFetch<{ cart: BackendCart }>("/api/cart");
  return (data.cart?.items ?? []).map(mapBackendCartItem);
}

export async function addCartItemApi(
  productId: string,
  quantity: number,
): Promise<CartItem> {
  const data = await apiFetch<{ message: string; item: BackendCartItem }>(
    "/api/cart/items",
    {
      method: "POST",
      body: JSON.stringify({ productId, quantity }),
    },
  );
  return mapBackendCartItem(data.item);
}

export async function updateCartItemApi(
  productId: string,
  quantity: number,
): Promise<CartItem> {
  const data = await apiFetch<{ message: string; item: BackendCartItem }>(
    `/api/cart/items/${productId}`,
    {
      method: "PATCH",
      body: JSON.stringify({ quantity }),
    },
  );
  return mapBackendCartItem(data.item);
}

export async function removeCartItemApi(productId: string): Promise<void> {
  await apiFetch(`/api/cart/items/${productId}`, { method: "DELETE" });
}

export async function clearCartApi(): Promise<void> {
  await apiFetch("/api/cart", { method: "DELETE" });
}
