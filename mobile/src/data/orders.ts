import { MOCK_PRODUCTS } from "@/data/products";
import type { Order, OrderItem, ShippingInfo } from "@/types/order";

// Mock only: copies a product into an order line.
const toItem = (productIndex: number, quantity: number): OrderItem => {
  const p = MOCK_PRODUCTS[productIndex];
  return {
    productId: p.id,
    name: p.name,
    price: p.price,
    image: p.imageUrl,
    quantity,
  };
};

const shippingInfo: ShippingInfo = {
  firstName: "Sara",
  lastName: "Benali",
  email: "sara@example.com",
  phone: "+213 555 123 456",
  address: "12 Rue Didouche Mourad",
  city: "Algiers",
  postalCode: "16000",
  country: "Algeria",
};

export const MOCK_ORDERS: Order[] = [
  {
    id: "NX-483920",
    items: [toItem(0, 1), toItem(3, 2)],
    shippingInfo,
    subtotal: 177,
    shippingCost: 5,
    total: 182,
    status: "ordered",
    createdAt: "2026-11-04T14:30:00.000Z",
  },
  {
    id: "NX-471205",
    items: [toItem(2, 1), toItem(1, 1)],
    shippingInfo,
    subtotal: 93,
    shippingCost: 5,
    total: 98,
    status: "shipping",
    createdAt: "2026-10-28T09:10:00.000Z",
  },
  {
    id: "NX-455871",
    items: [toItem(3, 1)],
    shippingInfo,
    subtotal: 24,
    shippingCost: 5,
    total: 29,
    status: "delivered",
    createdAt: "2026-10-15T18:45:00.000Z",
  },
];
