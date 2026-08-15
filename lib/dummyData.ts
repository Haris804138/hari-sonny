// Hardcoded demo data for a backend-free presentation.
//
// Every export here matches the response shape of the corresponding backend
// endpoint (see the types in lib/api.ts), so the admin pages can render a
// fully functional-looking interface without any network calls. Remove this
// module and restore the `*Api` calls to go back to live data.

import type {
  AdminOrderCustomer,
  AdminOrderDetail,
  AdminOrderListItem,
  AdminOrderSummary,
  AdminUserDto,
  BuyerResponse,
  Page,
  ProductDetails,
  ReviewResponse,
  RoleResponse,
} from "./api";

// Wrap a plain array in the Spring `Page<T>` envelope the pages expect.
export function makePage<T>(content: T[], size = 100): Page<T> {
  return {
    content,
    totalElements: content.length,
    totalPages: Math.max(1, Math.ceil(content.length / size)),
    size,
    number: 0,
    numberOfElements: content.length,
    first: true,
    last: true,
    empty: content.length === 0,
  };
}

// ---- Products --------------------------------------------------------------

export const DUMMY_PRODUCTS: ProductDetails[] = [
  {
    productId: 1001,
    productName: "Wireless Noise-Cancelling Headphones",
    productDescription:
      "Over-ear headphones with adaptive noise cancellation and 30-hour battery life for all-day listening.",
    productSpecifications:
      "Bluetooth 5.3 • 40mm drivers • USB-C fast charge • Weight 250g",
    productPrice: 199.99,
    productImages: "",
    productKeyFeatures: "Adaptive ANC, multipoint pairing, foldable design",
    inventoryCount: 42,
    timesViewed: 3820,
    totalPurchased: 612,
    averageRating: 4.7,
    reviewsCount: 214,
  },
  {
    productId: 1002,
    productName: "Smart Fitness Watch Series 6",
    productDescription:
      "Track workouts, heart rate, sleep, and SpO2 with a bright always-on AMOLED display.",
    productSpecifications:
      "1.4in AMOLED • 5ATM water resistant • 7-day battery • GPS",
    productPrice: 149.0,
    productImages: "",
    productKeyFeatures: "Built-in GPS, 100+ sport modes, sleep tracking",
    inventoryCount: 8,
    timesViewed: 2960,
    totalPurchased: 487,
    averageRating: 4.5,
    reviewsCount: 178,
  },
  {
    productId: 1003,
    productName: "Portable Bluetooth Speaker",
    productDescription:
      "Pocket-sized speaker with punchy bass, IPX7 waterproofing, and 12 hours of playtime.",
    productSpecifications: "IPX7 • 12h battery • TWS pairing • 360° sound",
    productPrice: 59.99,
    productImages: "",
    productKeyFeatures: "Waterproof, stereo pairing, built-in mic",
    inventoryCount: 0,
    timesViewed: 1740,
    totalPurchased: 356,
    averageRating: 4.3,
    reviewsCount: 132,
  },
  {
    productId: 1004,
    productName: "4K Action Camera",
    productDescription:
      "Capture your adventures in 4K60 with electronic stabilization and a waterproof housing.",
    productSpecifications: "4K60 • EIS 3.0 • 20MP photo • 10m waterproof",
    productPrice: 249.5,
    productImages: "",
    productKeyFeatures: "Waterproof case, voice control, live streaming",
    inventoryCount: 25,
    timesViewed: 2210,
    totalPurchased: 298,
    averageRating: 4.6,
    reviewsCount: 96,
  },
  {
    productId: 1005,
    productName: "Ergonomic Wireless Mouse",
    productDescription:
      "Sculpted for comfort with silent clicks, adjustable DPI, and a rechargeable battery.",
    productSpecifications: "2.4GHz + BT • 800-4000 DPI • USB-C • 70-day battery",
    productPrice: 34.99,
    productImages: "",
    productKeyFeatures: "Silent clicks, multi-device, rechargeable",
    inventoryCount: 120,
    timesViewed: 4110,
    totalPurchased: 934,
    averageRating: 4.4,
    reviewsCount: 301,
  },
  {
    productId: 1006,
    productName: "Mechanical Gaming Keyboard",
    productDescription:
      "Hot-swappable mechanical keyboard with per-key RGB and a durable aluminum frame.",
    productSpecifications: "Hot-swap • RGB • N-key rollover • Detachable USB-C",
    productPrice: 89.99,
    productImages: "",
    productKeyFeatures: "Hot-swappable switches, RGB, aluminum body",
    inventoryCount: 15,
    timesViewed: 1980,
    totalPurchased: 265,
    averageRating: 4.8,
    reviewsCount: 143,
  },
  {
    productId: 1007,
    productName: "USB-C Fast Charger 65W",
    productDescription:
      "Compact GaN charger that powers laptops, tablets, and phones from a single port.",
    productSpecifications: "65W GaN • PD 3.0 • Foldable pins • Compact",
    productPrice: 39.99,
    productImages: "",
    productKeyFeatures: "GaN tech, universal PD, travel-friendly",
    inventoryCount: 60,
    timesViewed: 1520,
    totalPurchased: 421,
    averageRating: 4.6,
    reviewsCount: 118,
  },
  {
    productId: 1008,
    productName: "Stainless Steel Water Bottle",
    productDescription:
      "Double-walled vacuum bottle that keeps drinks cold for 24 hours or hot for 12.",
    productSpecifications: "750ml • 18/8 steel • Leak-proof • BPA-free",
    productPrice: 24.99,
    productImages: "",
    productKeyFeatures: "24h cold, leak-proof lid, powder-coated finish",
    inventoryCount: 5,
    timesViewed: 990,
    totalPurchased: 512,
    averageRating: 4.5,
    reviewsCount: 205,
  },
  {
    productId: 1009,
    productName: "Organic Cotton T-Shirt",
    productDescription:
      "Soft, breathable everyday tee made from 100% GOTS-certified organic cotton.",
    productSpecifications: "100% organic cotton • Unisex fit • Pre-shrunk",
    productPrice: 19.99,
    productImages: "",
    productKeyFeatures: "Organic cotton, unisex fit, six colorways",
    inventoryCount: 200,
    timesViewed: 3300,
    totalPurchased: 1280,
    averageRating: 4.2,
    reviewsCount: 388,
  },
  {
    productId: 1010,
    productName: 'Leather Laptop Sleeve 15"',
    productDescription:
      "Full-grain leather sleeve with a soft microfiber lining to protect laptops up to 15 inches.",
    productSpecifications: 'Full-grain leather • Fits 15" • Microfiber lining',
    productPrice: 45.0,
    productImages: "",
    productKeyFeatures: "Full-grain leather, slim profile, magnetic flap",
    inventoryCount: 33,
    timesViewed: 1220,
    totalPurchased: 176,
    averageRating: 4.7,
    reviewsCount: 64,
  },
];

export function getDummyProduct(id: number | string): ProductDetails {
  const numeric = Number(id);
  return (
    DUMMY_PRODUCTS.find((p) => p.productId === numeric) ?? DUMMY_PRODUCTS[0]
  );
}

// ---- Store profile ---------------------------------------------------------
// Central store record used by the dashboard header. Product-derived figures
// (counts, review totals, rating) are computed from DUMMY_PRODUCTS so nothing
// is hardcoded twice.

export type StoreProfile = {
  storeName: string;
  merchantId: string;
  totalProducts: number;
  activeProducts: number;
  rating: number;
  reviewsCount: number;
  since: string;
  location: string;
  status: "Active" | "Inactive";
  plan: "Standard" | "Premium";
};

const _totalReviews = DUMMY_PRODUCTS.reduce(
  (sum, p) => sum + (p.reviewsCount ?? 0),
  0
);
const _avgRating =
  Math.round(
    (DUMMY_PRODUCTS.reduce((sum, p) => sum + (p.averageRating ?? 0), 0) /
      Math.max(DUMMY_PRODUCTS.length, 1)) *
      10
  ) / 10;

export const DUMMY_STORE: StoreProfile = {
  storeName: "Sonny Electronics Store",
  merchantId: "MID-100294",
  totalProducts: DUMMY_PRODUCTS.length,
  activeProducts: DUMMY_PRODUCTS.filter((p) => p.inventoryCount > 0).length,
  rating: _avgRating,
  reviewsCount: _totalReviews,
  since: "2023-05-01",
  location: "San Francisco, CA",
  status: "Active",
  plan: "Standard",
};

// ---- Orders ----------------------------------------------------------------

export const DUMMY_ORDER_SUMMARY: AdminOrderSummary = {
  totalOrders: 1284,
  pending: 42,
  processing: 87,
  shipped: 156,
  delivered: 999,
  pendingDelta: 12,
  processingDelta: 5,
  shippedDelta: -3,
  deliveredDelta: 8,
};

export const DUMMY_ORDERS: AdminOrderListItem[] = [
  { orderId: 50231, customerName: "Olivia Bennett", itemSummary: "Wireless Headphones +2 more", orderDate: "2026-08-12", status: "Delivered", orderType: "Standard" },
  { orderId: 50230, customerName: "Liam Carter", itemSummary: "Smart Fitness Watch", orderDate: "2026-08-12", status: "Shipped", orderType: "Express" },
  { orderId: 50229, customerName: "Emma Rodriguez", itemSummary: "4K Action Camera", orderDate: "2026-08-11", status: "Processing", orderType: "Standard" },
  { orderId: 50228, customerName: "Noah Patel", itemSummary: "Mechanical Keyboard +1 more", orderDate: "2026-08-11", status: "Pending", orderType: "Standard" },
  { orderId: 50227, customerName: "Ava Thompson", itemSummary: "Ergonomic Wireless Mouse", orderDate: "2026-08-10", status: "Delivered", orderType: "Express" },
  { orderId: 50226, customerName: "William Nguyen", itemSummary: "Bluetooth Speaker +3 more", orderDate: "2026-08-10", status: "Shipped", orderType: "Standard" },
  { orderId: 50225, customerName: "Sophia Martinez", itemSummary: "USB-C Fast Charger", orderDate: "2026-08-09", status: "Processing", orderType: "Standard" },
  { orderId: 50224, customerName: "James Wilson", itemSummary: "Leather Laptop Sleeve", orderDate: "2026-08-09", status: "Delivered", orderType: "Express" },
  { orderId: 50223, customerName: "Isabella Lee", itemSummary: "Organic Cotton T-Shirt +4 more", orderDate: "2026-08-08", status: "Pending", orderType: "Standard" },
  { orderId: 50222, customerName: "Benjamin Clark", itemSummary: "Stainless Steel Water Bottle", orderDate: "2026-08-08", status: "Delivered", orderType: "Standard" },
];

const DUMMY_ORDER_CUSTOMERS: Record<string, AdminOrderCustomer> = {
  default: {
    fullName: "Olivia Bennett",
    email: "olivia.bennett@example.com",
    phone: "+1 (415) 555-0138",
    shippingAddress: "482 Maple Avenue, Apt 5B, San Francisco, CA 94110",
  },
};

export function getDummyOrderDetail(id: number | string): AdminOrderDetail {
  const numeric = Number(id) || 50231;
  const listItem = DUMMY_ORDERS.find((o) => o.orderId === numeric);
  const subtotal = 259.97;
  const tax = 20.8;
  const shipping = 9.99;
  return {
    orderId: numeric,
    orderDate: listItem?.orderDate ?? "2026-08-12",
    status: listItem?.status?.toUpperCase() ?? "PROCESSING",
    paymentStatus: "PAID",
    totalAmount: subtotal + tax + shipping,
    totals: { subtotal, tax, shipping, total: subtotal + tax + shipping },
    items: [
      { productName: "Wireless Noise-Cancelling Headphones", quantity: 1, price: 199.99 },
      { productName: "USB-C Fast Charger 65W", quantity: 1, price: 39.99 },
      { productName: "Stainless Steel Water Bottle", quantity: 1, price: 19.99 },
    ],
    timeline: [
      { status: "PENDING" },
      { status: "PROCESSING" },
      { status: "SHIPPED" },
    ],
  };
}

export function getDummyOrderCustomer(
  id: number | string
): AdminOrderCustomer {
  const listItem = DUMMY_ORDERS.find((o) => o.orderId === Number(id));
  if (!listItem) return DUMMY_ORDER_CUSTOMERS.default;
  return {
    ...DUMMY_ORDER_CUSTOMERS.default,
    fullName: listItem.customerName,
    email: `${listItem.customerName.toLowerCase().replace(/\s+/g, ".")}@example.com`,
  };
}

// ---- Customers -------------------------------------------------------------

export const DUMMY_CUSTOMERS: BuyerResponse[] = [
  { id: "c-1", userName: "Olivia Bennett", email: "olivia.bennett@example.com", phone: "+1 (415) 555-0138", status: "Active", createdAt: "2024-03-14", updatedAt: "2026-08-01", lastLogin: "2026-08-13", totalPayments: 18, numberOfOrders: 24, totalSpending: 4820, averageOrderAmount: 201, firstPurchaseDate: "2024-03-20", lastPurchaseDate: "2026-08-10", totalAddresses: 2, verified: true },
  { id: "c-2", userName: "Liam Carter", email: "liam.carter@example.com", phone: "+1 (312) 555-0164", status: "Active", createdAt: "2024-06-02", updatedAt: "2026-07-22", lastLogin: "2026-08-12", totalPayments: 9, numberOfOrders: 11, totalSpending: 1890, averageOrderAmount: 172, firstPurchaseDate: "2024-06-10", lastPurchaseDate: "2026-08-08", totalAddresses: 1, verified: true },
  { id: "c-3", userName: "Emma Rodriguez", email: "emma.rodriguez@example.com", phone: "+1 (206) 555-0199", status: "Pending", createdAt: "2025-11-19", updatedAt: "2026-08-05", lastLogin: "2026-08-11", totalPayments: 1, numberOfOrders: 1, totalSpending: 249, averageOrderAmount: 249, firstPurchaseDate: "2026-07-30", lastPurchaseDate: "2026-07-30", totalAddresses: 1, verified: false },
  { id: "c-4", userName: "Noah Patel", email: "noah.patel@example.com", phone: "+1 (646) 555-0122", status: "Active", createdAt: "2023-09-08", updatedAt: "2026-08-03", lastLogin: "2026-08-13", totalPayments: 31, numberOfOrders: 38, totalSpending: 7640, averageOrderAmount: 201, firstPurchaseDate: "2023-09-15", lastPurchaseDate: "2026-08-11", totalAddresses: 3, verified: true },
  { id: "c-5", userName: "Ava Thompson", email: "ava.thompson@example.com", phone: "+1 (503) 555-0177", status: "Blocked", createdAt: "2024-01-25", updatedAt: "2026-06-14", lastLogin: "2026-05-30", totalPayments: 4, numberOfOrders: 5, totalSpending: 640, averageOrderAmount: 128, firstPurchaseDate: "2024-02-01", lastPurchaseDate: "2026-05-28", totalAddresses: 1, verified: true },
  { id: "c-6", userName: "William Nguyen", email: "william.nguyen@example.com", phone: "+1 (713) 555-0155", status: "Active", createdAt: "2025-04-11", updatedAt: "2026-08-09", lastLogin: "2026-08-10", totalPayments: 6, numberOfOrders: 7, totalSpending: 1320, averageOrderAmount: 188, firstPurchaseDate: "2025-04-18", lastPurchaseDate: "2026-08-06", totalAddresses: 2, verified: true },
  { id: "c-7", userName: "Sophia Martinez", email: "sophia.martinez@example.com", phone: "+1 (305) 555-0143", status: "Active", createdAt: "2023-12-03", updatedAt: "2026-07-28", lastLogin: "2026-08-09", totalPayments: 22, numberOfOrders: 27, totalSpending: 5210, averageOrderAmount: 193, firstPurchaseDate: "2023-12-10", lastPurchaseDate: "2026-08-05", totalAddresses: 2, verified: true },
  { id: "c-8", userName: "Benjamin Clark", email: "benjamin.clark@example.com", phone: "+1 (602) 555-0188", status: "Pending", createdAt: "2026-02-16", updatedAt: "2026-08-02", lastLogin: "2026-08-08", totalPayments: 2, numberOfOrders: 2, totalSpending: 310, averageOrderAmount: 155, firstPurchaseDate: "2026-03-01", lastPurchaseDate: "2026-07-20", totalAddresses: 1, verified: false },
];

// ---- Admin users -----------------------------------------------------------

export const DUMMY_ADMIN_USERS: AdminUserDto[] = [
  { id: "a-1", userName: "John Doe", role: "Super Admin", createdAt: "2023-05-01", lastLogin: "2026-08-14", email: "john.doe@sonny.com", verified: true },
  { id: "a-2", userName: "Sarah Kim", role: "Manager", createdAt: "2023-08-12", lastLogin: "2026-08-13", email: "sarah.kim@sonny.com", verified: true },
  { id: "a-3", userName: "David Owusu", role: "Editor", createdAt: "2024-01-20", lastLogin: "2026-08-11", email: "david.owusu@sonny.com", verified: true },
  { id: "a-4", userName: "Priya Nair", role: "Support", createdAt: "2024-04-05", lastLogin: "2026-08-09", email: "priya.nair@sonny.com", verified: false },
  { id: "a-5", userName: "Marco Rossi", role: "Manager", createdAt: "2024-07-18", lastLogin: "2026-08-12", email: "marco.rossi@sonny.com", verified: true },
  { id: "a-6", userName: "Chloe Dubois", role: "Editor", createdAt: "2025-02-27", lastLogin: "2026-08-10", email: "chloe.dubois@sonny.com", verified: false },
];

// ---- Roles -----------------------------------------------------------------

export const DUMMY_ROLES: RoleResponse[] = [
  { id: 1, name: "Super Admin", description: "Full access to every module and setting", view: true, create: true, edit: true, delete: true, export: true, approve: true, createdAt: "2023-05-01", updatedAt: "2026-01-10" },
  { id: 2, name: "Manager", description: "Manages catalog, orders, and customers", view: true, create: true, edit: true, delete: false, export: true, approve: true, createdAt: "2023-06-15", updatedAt: "2026-02-04" },
  { id: 3, name: "Editor", description: "Creates and edits product content", view: true, create: true, edit: true, delete: false, export: false, approve: false, createdAt: "2024-01-20", updatedAt: "2026-03-22" },
  { id: 4, name: "Viewer", description: "Read-only access to reports and dashboards", view: true, create: false, edit: false, delete: false, export: true, approve: false, createdAt: "2024-05-11", updatedAt: "2026-04-30" },
];

// ---- Reviews ---------------------------------------------------------------

export const DUMMY_REVIEWS: ReviewResponse[] = [
  { id: 9001, buyerUserName: "Olivia Bennett", productId: 1001, description: "Incredible sound and the noise cancellation is a game changer on flights.", rating: 5, createdAt: "2026-08-10", updatedAt: "2026-08-10" },
  { id: 9002, buyerUserName: "Liam Carter", productId: 1002, description: "Battery easily lasts a week. GPS is accurate on runs.", rating: 4, createdAt: "2026-08-09", updatedAt: "2026-08-09" },
  { id: 9003, buyerUserName: "Emma Rodriguez", productId: 1004, description: "Great stabilization but the app could be more intuitive.", rating: 4, createdAt: "2026-08-08", updatedAt: "2026-08-08" },
  { id: 9004, buyerUserName: "Noah Patel", productId: 1006, description: "Best keyboard I've owned. Hot-swap switches are fantastic.", rating: 5, createdAt: "2026-08-07", updatedAt: "2026-08-07" },
  { id: 9005, buyerUserName: "Ava Thompson", productId: 1003, description: "Sound is decent but bass distorts at high volume.", rating: 3, createdAt: "2026-08-06", updatedAt: "2026-08-06" },
  { id: 9006, buyerUserName: "William Nguyen", productId: 1005, description: "Comfortable and truly silent clicks. Highly recommend.", rating: 5, createdAt: "2026-08-05", updatedAt: "2026-08-05" },
  { id: 9007, buyerUserName: "Sophia Martinez", productId: 1008, description: "Keeps water cold all day, but the paint chips easily.", rating: 3, createdAt: "2026-08-04", updatedAt: "2026-08-04" },
  { id: 9008, buyerUserName: "Benjamin Clark", productId: 1009, description: "Soft fabric and a perfect fit. Ordered three more.", rating: 5, createdAt: "2026-08-03", updatedAt: "2026-08-03" },
];
