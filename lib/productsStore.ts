"use client";

import { create } from "zustand";
import { productsApi, type ProductDetails } from "./api";

export type StockStatus = "In Stock" | "Low Stock" | "Out of Stock";
export type ProductStatus = "Active" | "Inactive";
export type SizeVariant = { size: string; stock: number };

// Superset of the backend ProductDetails with demo-only display fields.
export type Product = ProductDetails & {
  category?: string;
  stockStatus?: StockStatus;
  status?: ProductStatus;
  sizes?: SizeVariant[];
};

export const CATEGORIES = [
  "Electronics",
  "Fashion",
  "Home",
  "Beauty",
  "Mobile",
  "Accessories",
] as const;

export const SIZE_OPTIONS = ["S", "M", "L", "XL", "XXL"] as const;

/** Derive a stock label from the raw inventory count. */
export function deriveStockStatus(count: number): StockStatus {
  if (count <= 0) return "Out of Stock";
  if (count < 10) return "Low Stock";
  return "In Stock";
}

/** Explicit status wins; otherwise fall back to the inventory-derived label. */
export function getStockStatus(p: Product): StockStatus {
  return p.stockStatus ?? deriveStockStatus(p.inventoryCount);
}

export function stockStatusClasses(status: StockStatus): string {
  if (status === "Out of Stock") return "bg-rose-50 text-rose-600 ring-1 ring-rose-100";
  if (status === "Low Stock") return "bg-amber-50 text-amber-600 ring-1 ring-amber-100";
  return "bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100";
}

/** First usable image (http URL or data: URI) from the comma list, or null. */
export function firstProductImage(images?: string): string | null {
  if (!images) return null;
  const first = images
    .split(",")
    .map((s) => s.trim())
    .find((s) => s.startsWith("http") || s.startsWith("data:"));
  return first ?? null;
}

export type NewProductInput = {
  productName: string;
  productPrice: number;
  inventoryCount: number;
  productDescription?: string;
  productSpecifications?: string;
  productKeyFeatures?: string;
  productImages?: string;
  category?: string;
  stockStatus?: StockStatus;
  status?: ProductStatus;
  sizes?: SizeVariant[];
};

type ProductsState = {
  products: Product[];
  addProduct: (input: NewProductInput) => Product;
  addProducts: (inputs: NewProductInput[]) => number;
  updateProduct: (id: number, patch: Partial<Product>) => void;
  deleteProduct: (id: number) => void;
  hydrate: () => Promise<void>;
};

function nextId(products: Product[]): number {
  return products.reduce((max, p) => Math.max(max, p.productId), 1000) + 1;
}

function buildProduct(input: NewProductInput, id: number): Product {
  return {
    productId: id,
    productName: input.productName,
    productDescription: input.productDescription ?? "",
    productSpecifications: input.productSpecifications ?? "",
    productPrice: input.productPrice,
    productImages: input.productImages ?? "",
    productKeyFeatures: input.productKeyFeatures ?? "",
    inventoryCount: input.inventoryCount,
    timesViewed: 0,
    totalPurchased: 0,
    averageRating: 0,
    reviewsCount: 0,
    category: input.category,
    stockStatus: input.stockStatus ?? deriveStockStatus(input.inventoryCount),
    status: input.status ?? "Active",
    sizes: input.sizes ?? [],
  };
}

export const useProductsStore = create<ProductsState>((set, get) => ({
  products: [],

  hydrate: async () => {
    const response = await productsApi.search();
    const content = Array.isArray(response) ? response : [];
    set({
      products: content.map((product) => ({
        ...product,
        stockStatus: deriveStockStatus(product.inventoryCount),
        status: "Active" as ProductStatus,
        sizes: [] as SizeVariant[],
      })),
    });
  },

  addProduct: (input) => {
    const product = buildProduct(input, nextId(get().products));
    // Prepend so the new product shows up immediately on the first page.
    set((state) => ({ products: [product, ...state.products] }));
    return product;
  },

  addProducts: (inputs) => {
    let id = nextId(get().products);
    const created = inputs.map((input) => buildProduct(input, id++));
    set((state) => ({ products: [...created, ...state.products] }));
    return created.length;
  },

  updateProduct: (id, patch) =>
    set((state) => ({
      products: state.products.map((p) =>
        p.productId === id ? { ...p, ...patch } : p
      ),
    })),

  deleteProduct: (id) =>
    set((state) => ({
      products: state.products.filter((p) => p.productId !== id),
    })),
}));
