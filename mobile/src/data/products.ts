import { Image } from "react-native";
import type { Product } from "@/types/product";

// Mock only: turns a bundled image into a URI, like a real product image URL.
const local = (source: number): string | null =>
  Image.resolveAssetSource(source)?.uri ?? null;

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "1",
    slug: "wireless-headphones",
    name: "Wireless Headphones",
    price: 129,
    description:
      "Over-ear wireless headphones with active noise cancelling, deep bass, and up to 30 hours of battery life.",
    imageUrl: local(require("../../assets/images/products/headphones.webp")),
    category: "electronics",
  },
  {
    id: "2",
    slug: "pour-over-coffee-set",
    name: "Pour-over Coffee Set",
    price: 54,
    description:
      "A complete pour-over set with a glass server, reusable filter, and ceramic dripper for a clean, balanced cup.",
    imageUrl: local(require("../../assets/images/products/pour-over.webp")),
    category: "home",
  },
  {
    id: "3",
    slug: "classic-shirt",
    name: "Classic Cotton Shirt",
    price: 39,
    description:
      "A classic-fit shirt in soft, breathable cotton. Easy to dress up or down, and it holds its shape wash after wash.",
    imageUrl: local(require("../../assets/images/products/shirt.webp")),
    category: "clothing",
  },
  {
    id: "4",
    slug: "insulated-bottle",
    name: "Insulated Water Bottle",
    price: 24,
    description:
      "A double-wall insulated bottle that keeps drinks cold for 24 hours or hot for 12. Leak-proof lid, BPA-free.",
    imageUrl: local(require("../../assets/images/products/bottle.webp")),
    category: "home",
  },
];

export const SHOP_CATEGORIES = [
  { slug: "electronics", name: "Electronics" },
  { slug: "home", name: "Home" },
  { slug: "clothing", name: "Clothing" },
];
