import AsyncStorage from "@react-native-async-storage/async-storage";
import { apiFetch } from "./client";
import type { Order, OrderItem, ShippingInfo } from "@/types/order";

export interface BackendOrderItem {
  id: string;
  productId: string;
  quantity: number;
  unitPrice: string | number;
  product: {
    id: string;
    name: string;
    slug: string;
    imageUrl: string | null;
  };
}

export interface BackendOrder {
  id: string;
  userId: string | null;
  trackingToken: string | null;
  status:
    | "PENDING"
    | "CONFIRMED"
    | "SHIPPED"
    | "DELIVERED"
    | "CANCELLED";
  totalAmount: string;
  customerName: string;
  customerPhone: string;
  shippingAddress: string;
  createdAt: string;
  items: BackendOrderItem[];
}

export interface CreateOrderInput {
  customerName: string;
  customerPhone: string;
  shippingAddress: string;
  items: { productId: string; quantity: number }[];
}

export interface CreateOrderResponse {
  message: string;
  order: BackendOrder;
  trackingToken?: string;
}

export interface OrdersPageResult {
  orders: BackendOrder[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export async function createOrderApi(
  input: CreateOrderInput,
): Promise<CreateOrderResponse> {
  return apiFetch<CreateOrderResponse>("/api/orders", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function getMyOrdersApi(): Promise<OrdersPageResult> {
  return apiFetch<OrdersPageResult>("/api/orders");
}

export async function getOrderApi(
  orderId: string,
  trackingToken?: string,
): Promise<{ order: BackendOrder }> {
  const query = trackingToken
    ? `?trackingToken=${encodeURIComponent(trackingToken)}`
    : "";
  return apiFetch<{ order: BackendOrder }>(`/api/orders/${orderId}${query}`);
}

export async function cancelOrderApi(
  orderId: string,
  trackingToken?: string,
): Promise<{ order: BackendOrder }> {
  const query = trackingToken
    ? `?trackingToken=${encodeURIComponent(trackingToken)}`
    : "";
  return apiFetch<{ order: BackendOrder }>(
    `/api/orders/${orderId}/cancel${query}`,
    { method: "PATCH" },
  );
}

export function mapBackendStatus(
  status: BackendOrder["status"],
): Order["status"] {
  switch (status) {
    case "PENDING":
      return "ordered";
    case "CONFIRMED":
    case "SHIPPED":
      return "shipping";
    case "DELIVERED":
      return "delivered";
    case "CANCELLED":
      return "cancelled";
  }
}

export function mapBackendOrder(
  backend: BackendOrder,
  shippingInfo?: ShippingInfo,
): Order {
  const [firstName, ...rest] = backend.customerName.split(" ");
  const lastName = rest.join(" ");

  return {
    id: backend.id,
    items: backend.items.map(
      (item): OrderItem => ({
        productId: item.productId,
        name: item.product.name,
        price:
          typeof item.unitPrice === "number" && Number.isFinite(item.unitPrice)
            ? item.unitPrice
            : Number(item.unitPrice) || 0,
        image: item.product.imageUrl,
        quantity: item.quantity,
      }),
    ),
    shippingInfo: shippingInfo ?? {
      firstName,
      lastName,
      email: "",
      phone: backend.customerPhone,
      address: backend.shippingAddress,
      city: "",
      postalCode: "",
      country: "",
    },
    subtotal: Number(backend.totalAmount) || 0,
    shippingCost: 0,
    total: Number(backend.totalAmount) || 0,
    status: mapBackendStatus(backend.status),
    createdAt: backend.createdAt,
    trackingToken: backend.trackingToken ?? undefined,
  };
}

const GUEST_ORDERS_KEY = "nexora.orders.guest";

async function readGuestOrders(): Promise<Order[]> {
  try {
    const raw = await AsyncStorage.getItem(GUEST_ORDERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeGuestOrders(orders: Order[]): Promise<void> {
  await AsyncStorage.setItem(GUEST_ORDERS_KEY, JSON.stringify(orders));
}

export async function saveGuestOrder(order: Order): Promise<void> {
  const orders = await readGuestOrders();
  const existingIndex = orders.findIndex((o) => o.id === order.id);
  if (existingIndex >= 0) {
    orders[existingIndex] = order;
  } else {
    orders.unshift(order);
  }
  await writeGuestOrders(orders);
}

export async function getGuestOrders(): Promise<Order[]> {
  return readGuestOrders();
}

export async function getGuestOrder(id: string): Promise<Order | null> {
  const orders = await readGuestOrders();
  return orders.find((o) => o.id === id) ?? null;
}

export async function getGuestTrackingToken(
  id: string,
): Promise<string | undefined> {
  const order = await getGuestOrder(id);
  return order?.trackingToken;
}
