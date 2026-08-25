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
//
// Orders are generated from a single seed list so every screen agrees: the list
// row, the summary cards, the detail page, the returns queue, and the tracking
// timeline all read from the same records. Line items reference real products
// from DUMMY_PRODUCTS, so names, prices, and totals never drift apart.

export type OrderStatus = "Pending" | "Processing" | "Shipped" | "Delivered";

// Stand-in product photos from /public for the demo catalog.
const PRODUCT_IMAGES: Record<number, string> = {
  1001: "/pic1.png",
  1002: "/product-watch.png",
  1003: "/pic2.png",
  1004: "/pic3.png",
  1005: "/pic4.png",
  1006: "/s1.png",
  1007: "/s2.png",
  1008: "/apple.png",
  1009: "/s3.png",
  1010: "/s4.png",
};

export function getDummyProductImage(productId: number): string {
  return PRODUCT_IMAGES[productId] ?? "/apple.png";
}

type OrderSeed = {
  orderId: number;
  customerName: string;
  /** Local ISO date-time — the list shows the date, the detail page the time too. */
  orderDate: string;
  status: OrderStatus;
  orderType: "Standard" | "Express";
  paymentMethod: string;
  paymentStatus: "Paid" | "Pending" | "Unpaid";
  lines: Array<{ productId: number; quantity: number }>;
};

const ORDER_SEEDS: OrderSeed[] = [
  { orderId: 50231, customerName: "Olivia Bennett", orderDate: "2026-08-12T14:32:00", status: "Delivered", orderType: "Standard", paymentMethod: "Visa •••• 4242", paymentStatus: "Paid", lines: [{ productId: 1001, quantity: 1 }, { productId: 1007, quantity: 1 }, { productId: 1008, quantity: 1 }] },
  { orderId: 50230, customerName: "Liam Carter", orderDate: "2026-08-12T11:05:00", status: "Shipped", orderType: "Express", paymentMethod: "Mastercard •••• 8813", paymentStatus: "Paid", lines: [{ productId: 1002, quantity: 1 }] },
  { orderId: 50229, customerName: "Emma Rodriguez", orderDate: "2026-08-11T16:48:00", status: "Processing", orderType: "Standard", paymentMethod: "PayPal", paymentStatus: "Paid", lines: [{ productId: 1004, quantity: 1 }] },
  { orderId: 50228, customerName: "Noah Patel", orderDate: "2026-08-11T09:20:00", status: "Pending", orderType: "Standard", paymentMethod: "Cash on Delivery", paymentStatus: "Unpaid", lines: [{ productId: 1006, quantity: 1 }, { productId: 1005, quantity: 1 }] },
  { orderId: 50227, customerName: "Ava Thompson", orderDate: "2026-08-10T18:02:00", status: "Delivered", orderType: "Express", paymentMethod: "Visa •••• 1199", paymentStatus: "Paid", lines: [{ productId: 1005, quantity: 2 }] },
  { orderId: 50226, customerName: "William Nguyen", orderDate: "2026-08-10T13:15:00", status: "Shipped", orderType: "Standard", paymentMethod: "Apple Pay", paymentStatus: "Paid", lines: [{ productId: 1003, quantity: 1 }, { productId: 1007, quantity: 1 }, { productId: 1008, quantity: 2 }, { productId: 1009, quantity: 1 }] },
  { orderId: 50225, customerName: "Sophia Martinez", orderDate: "2026-08-09T10:41:00", status: "Processing", orderType: "Standard", paymentMethod: "Mastercard •••• 5521", paymentStatus: "Paid", lines: [{ productId: 1007, quantity: 2 }] },
  { orderId: 50224, customerName: "James Wilson", orderDate: "2026-08-09T08:27:00", status: "Delivered", orderType: "Express", paymentMethod: "Visa •••• 7734", paymentStatus: "Paid", lines: [{ productId: 1010, quantity: 1 }] },
  { orderId: 50223, customerName: "Isabella Lee", orderDate: "2026-08-08T19:55:00", status: "Pending", orderType: "Standard", paymentMethod: "PayPal", paymentStatus: "Pending", lines: [{ productId: 1009, quantity: 3 }, { productId: 1008, quantity: 1 }, { productId: 1005, quantity: 1 }] },
  { orderId: 50222, customerName: "Benjamin Clark", orderDate: "2026-08-08T12:10:00", status: "Delivered", orderType: "Standard", paymentMethod: "Google Pay", paymentStatus: "Paid", lines: [{ productId: 1008, quantity: 1 }] },
  { orderId: 50221, customerName: "Mia Anderson", orderDate: "2026-08-07T15:30:00", status: "Shipped", orderType: "Express", paymentMethod: "Visa •••• 3021", paymentStatus: "Paid", lines: [{ productId: 1002, quantity: 1 }, { productId: 1005, quantity: 1 }] },
  { orderId: 50220, customerName: "Ethan Brooks", orderDate: "2026-08-07T09:12:00", status: "Processing", orderType: "Standard", paymentMethod: "Mastercard •••• 6642", paymentStatus: "Paid", lines: [{ productId: 1006, quantity: 1 }] },
  { orderId: 50219, customerName: "Olivia Bennett", orderDate: "2026-08-06T17:44:00", status: "Delivered", orderType: "Standard", paymentMethod: "Visa •••• 4242", paymentStatus: "Paid", lines: [{ productId: 1003, quantity: 2 }] },
  { orderId: 50218, customerName: "Sophia Martinez", orderDate: "2026-08-06T11:23:00", status: "Shipped", orderType: "Standard", paymentMethod: "Apple Pay", paymentStatus: "Paid", lines: [{ productId: 1010, quantity: 1 }, { productId: 1009, quantity: 2 }] },
  { orderId: 50217, customerName: "Noah Patel", orderDate: "2026-08-05T14:05:00", status: "Delivered", orderType: "Express", paymentMethod: "Amex •••• 2004", paymentStatus: "Paid", lines: [{ productId: 1001, quantity: 1 }] },
  { orderId: 50216, customerName: "Liam Carter", orderDate: "2026-08-05T10:38:00", status: "Pending", orderType: "Standard", paymentMethod: "Cash on Delivery", paymentStatus: "Unpaid", lines: [{ productId: 1007, quantity: 1 }] },
  { orderId: 50215, customerName: "Ava Thompson", orderDate: "2026-08-04T16:19:00", status: "Processing", orderType: "Standard", paymentMethod: "PayPal", paymentStatus: "Paid", lines: [{ productId: 1004, quantity: 1 }, { productId: 1008, quantity: 1 }] },
  { orderId: 50214, customerName: "Emma Rodriguez", orderDate: "2026-08-04T09:47:00", status: "Shipped", orderType: "Express", paymentMethod: "Visa •••• 9087", paymentStatus: "Paid", lines: [{ productId: 1009, quantity: 1 }] },
  { orderId: 50213, customerName: "James Wilson", orderDate: "2026-08-03T18:31:00", status: "Delivered", orderType: "Standard", paymentMethod: "Mastercard •••• 3388", paymentStatus: "Paid", lines: [{ productId: 1005, quantity: 1 }, { productId: 1007, quantity: 1 }] },
  { orderId: 50212, customerName: "Mia Anderson", orderDate: "2026-08-03T12:52:00", status: "Processing", orderType: "Standard", paymentMethod: "Google Pay", paymentStatus: "Paid", lines: [{ productId: 1002, quantity: 1 }] },
  { orderId: 50211, customerName: "Benjamin Clark", orderDate: "2026-08-02T15:08:00", status: "Shipped", orderType: "Standard", paymentMethod: "Visa •••• 5566", paymentStatus: "Paid", lines: [{ productId: 1006, quantity: 1 }, { productId: 1008, quantity: 2 }] },
  { orderId: 50210, customerName: "Isabella Lee", orderDate: "2026-08-02T10:26:00", status: "Pending", orderType: "Standard", paymentMethod: "PayPal", paymentStatus: "Pending", lines: [{ productId: 1010, quantity: 1 }] },
  { orderId: 50209, customerName: "Ethan Brooks", orderDate: "2026-08-01T17:14:00", status: "Delivered", orderType: "Express", paymentMethod: "Amex •••• 7719", paymentStatus: "Paid", lines: [{ productId: 1001, quantity: 1 }, { productId: 1003, quantity: 1 }] },
  { orderId: 50208, customerName: "William Nguyen", orderDate: "2026-08-01T09:03:00", status: "Pending", orderType: "Standard", paymentMethod: "Cash on Delivery", paymentStatus: "Unpaid", lines: [{ productId: 1004, quantity: 1 }] },
];

export type OrderItemLine = {
  productId: number;
  productName: string;
  quantity: number;
  price: number;
  image: string;
};

function round2(value: number) {
  return Math.round(value * 100) / 100;
}

/** Shift a local ISO date-time by whole days without crossing into UTC. */
function shiftDate(iso: string, days: number, hour?: number) {
  const date = new Date(iso);
  date.setDate(date.getDate() + days);
  if (hour !== undefined) date.setHours(hour, 15, 0, 0);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}:00`;
}

function seedLines(seed: OrderSeed): OrderItemLine[] {
  return seed.lines.map((line) => {
    const product = DUMMY_PRODUCTS.find((p) => p.productId === line.productId);
    return {
      productId: line.productId,
      productName: product?.productName ?? "Unknown product",
      quantity: line.quantity,
      price: product?.productPrice ?? 0,
      image: getDummyProductImage(line.productId),
    };
  });
}

function seedSummaryText(seed: OrderSeed) {
  const lines = seedLines(seed);
  const [first, ...rest] = lines;
  if (!first) return "—";
  return rest.length > 0
    ? `${first.productName} +${rest.length} more`
    : first.productName;
}

function seedTotals(seed: OrderSeed) {
  const subtotal = round2(
    seedLines(seed).reduce((sum, l) => sum + l.price * l.quantity, 0)
  );
  const shipping = seed.orderType === "Express" ? 14.99 : 9.99;
  const tax = round2(subtotal * 0.08);
  return { subtotal, tax, shipping, total: round2(subtotal + tax + shipping) };
}

export const DUMMY_ORDERS: AdminOrderListItem[] = ORDER_SEEDS.map((seed) => ({
  orderId: seed.orderId,
  customerName: seed.customerName,
  itemSummary: seedSummaryText(seed),
  orderDate: seed.orderDate,
  status: seed.status,
  orderType: seed.orderType,
}));

function countByStatus(status: OrderStatus) {
  return ORDER_SEEDS.filter((seed) => seed.status === status).length;
}

// Counts are derived from the seed list so the cards always match the table.
export const DUMMY_ORDER_SUMMARY: AdminOrderSummary = {
  totalOrders: ORDER_SEEDS.length,
  pending: countByStatus("Pending"),
  processing: countByStatus("Processing"),
  shipped: countByStatus("Shipped"),
  delivered: countByStatus("Delivered"),
  pendingDelta: 12,
  processingDelta: 5,
  shippedDelta: -3,
  deliveredDelta: 8,
};

// ---- Order customers -------------------------------------------------------

const CUSTOMER_DIRECTORY: Record<string, AdminOrderCustomer> = {
  "Olivia Bennett": { fullName: "Olivia Bennett", email: "olivia.bennett@example.com", phone: "+1 (415) 555-0138", shippingAddress: "482 Maple Avenue, Apt 5B, San Francisco, CA 94110" },
  "Liam Carter": { fullName: "Liam Carter", email: "liam.carter@example.com", phone: "+1 (312) 555-0164", shippingAddress: "77 West Adams Street, Unit 1204, Chicago, IL 60603" },
  "Emma Rodriguez": { fullName: "Emma Rodriguez", email: "emma.rodriguez@example.com", phone: "+1 (206) 555-0199", shippingAddress: "1915 Pine Street, Seattle, WA 98101" },
  "Noah Patel": { fullName: "Noah Patel", email: "noah.patel@example.com", phone: "+1 (646) 555-0122", shippingAddress: "230 East 44th Street, Apt 12C, New York, NY 10017" },
  "Ava Thompson": { fullName: "Ava Thompson", email: "ava.thompson@example.com", phone: "+1 (503) 555-0177", shippingAddress: "3410 SE Belmont Street, Portland, OR 97214" },
  "William Nguyen": { fullName: "William Nguyen", email: "william.nguyen@example.com", phone: "+1 (713) 555-0155", shippingAddress: "905 Westheimer Road, Houston, TX 77006" },
  "Sophia Martinez": { fullName: "Sophia Martinez", email: "sophia.martinez@example.com", phone: "+1 (305) 555-0143", shippingAddress: "1420 Ocean Drive, Suite 8, Miami Beach, FL 33139" },
  "James Wilson": { fullName: "James Wilson", email: "james.wilson@example.com", phone: "+1 (617) 555-0110", shippingAddress: "58 Beacon Street, Boston, MA 02108" },
  "Isabella Lee": { fullName: "Isabella Lee", email: "isabella.lee@example.com", phone: "+1 (408) 555-0191", shippingAddress: "2265 Winchester Boulevard, San Jose, CA 95128" },
  "Benjamin Clark": { fullName: "Benjamin Clark", email: "benjamin.clark@example.com", phone: "+1 (602) 555-0188", shippingAddress: "744 North 3rd Avenue, Phoenix, AZ 85003" },
  "Mia Anderson": { fullName: "Mia Anderson", email: "mia.anderson@example.com", phone: "+1 (720) 555-0166", shippingAddress: "1188 Sherman Street, Apt 7A, Denver, CO 80203" },
  "Ethan Brooks": { fullName: "Ethan Brooks", email: "ethan.brooks@example.com", phone: "+1 (404) 555-0129", shippingAddress: "620 Peachtree Street NE, Atlanta, GA 30308" },
};

const FALLBACK_CUSTOMER = CUSTOMER_DIRECTORY["Olivia Bennett"];

function findSeed(id: number | string): OrderSeed | undefined {
  return ORDER_SEEDS.find((seed) => seed.orderId === Number(id));
}

export function getDummyOrderCustomer(id: number | string): AdminOrderCustomer {
  const seed = findSeed(id);
  if (!seed) return FALLBACK_CUSTOMER;
  return CUSTOMER_DIRECTORY[seed.customerName] ?? FALLBACK_CUSTOMER;
}

export function getDummyOrderDetail(id: number | string): AdminOrderDetail | null {
  const seed = findSeed(id);
  if (!seed) return null;

  const totals = seedTotals(seed);
  const tracking = getDummyTracking(seed.orderId);

  return {
    orderId: seed.orderId,
    orderDate: seed.orderDate,
    status: seed.status,
    orderType: seed.orderType,
    paymentStatus: seed.paymentStatus,
    paymentMethod: seed.paymentMethod,
    shippingAddress: getDummyOrderCustomer(seed.orderId).shippingAddress,
    trackingNumber: tracking?.trackingNumber,
    carrier: tracking?.carrier,
    estimatedDelivery: tracking?.estimatedDelivery,
    totalAmount: totals.total,
    totals,
    items: seedLines(seed),
    timeline:
      tracking?.steps.map((step) => ({
        status: step.label,
        date: step.date,
        note: step.description,
        completed: step.completed,
      })) ?? [{ status: "Order Placed", date: seed.orderDate, note: "Order received", completed: true }],
  };
}

// ---- Order tracking --------------------------------------------------------

export type TrackingStep = {
  label: "Order Placed" | "Shipped" | "In Transit" | "Delivered";
  description: string;
  date: string;
  completed: boolean;
  current: boolean;
};

export type OrderTracking = {
  orderId: number;
  trackingNumber: string;
  carrier: string;
  customerName: string;
  orderStatus: OrderStatus;
  /** Human-readable current tracking state, e.g. "In Transit". */
  currentStatus: string;
  estimatedDelivery: string;
  shippedDate: string;
  destination: string;
  itemSummary: string;
  steps: TrackingStep[];
};

const CARRIERS: Array<{ name: string; code: string }> = [
  { name: "FedEx", code: "FDX" },
  { name: "UPS", code: "1Z" },
  { name: "DHL Express", code: "DHL" },
  { name: "USPS", code: "USP" },
];

const STEP_LABELS: TrackingStep["label"][] = [
  "Order Placed",
  "Shipped",
  "In Transit",
  "Delivered",
];

/** How far along the four-step journey each order status sits. */
const STAGE_BY_STATUS: Record<OrderStatus, number> = {
  Pending: 0,
  Processing: 0,
  Shipped: 2,
  Delivered: 3,
};

function buildTracking(seed: OrderSeed): OrderTracking {
  const carrier = CARRIERS[seed.orderId % CARRIERS.length];
  const stage = STAGE_BY_STATUS[seed.status];
  const transitDays = seed.orderType === "Express" ? 2 : 4;
  const customer = getDummyOrderCustomer(seed.orderId);

  const stepDates = [
    seed.orderDate,
    shiftDate(seed.orderDate, 1, 9),
    shiftDate(seed.orderDate, 2, 13),
    shiftDate(seed.orderDate, transitDays, 16),
  ];
  const descriptions = [
    "Order received and payment confirmed.",
    `Package handed to ${carrier.name} at the Sonny fulfilment centre.`,
    "Package is moving through the carrier network.",
    `Delivered to ${customer.shippingAddress.split(",")[0]}.`,
  ];

  const steps: TrackingStep[] = STEP_LABELS.map((label, index) => ({
    label,
    description: descriptions[index],
    date: stepDates[index],
    completed: index <= stage,
    current: index === stage,
  }));

  return {
    orderId: seed.orderId,
    trackingNumber: `${carrier.code}-${seed.orderId}-${(seed.orderId % 97) + 100}`,
    carrier: carrier.name,
    customerName: seed.customerName,
    orderStatus: seed.status,
    currentStatus:
      seed.status === "Delivered"
        ? "Delivered"
        : seed.status === "Shipped"
          ? "In Transit"
          : "Preparing for Dispatch",
    estimatedDelivery: shiftDate(seed.orderDate, transitDays, 16),
    shippedDate: stepDates[1],
    destination: customer.shippingAddress,
    itemSummary: seedSummaryText(seed),
    steps,
  };
}

// Pending orders have no shipment yet, so they carry no tracking record.
export const DUMMY_TRACKING: OrderTracking[] = ORDER_SEEDS.filter(
  (seed) => seed.status !== "Pending"
).map(buildTracking);

export function getDummyTracking(id: number | string): OrderTracking | null {
  return DUMMY_TRACKING.find((t) => t.orderId === Number(id)) ?? null;
}

// ---- Order returns ---------------------------------------------------------

// A return request moves Pending → Accepted / Partially Accepted / Rejected.
// "Accepted" refunds the full requested quantity, "Partially Accepted" refunds
// only `acceptedQuantity` of it, and "Rejected" refunds nothing.
export type ReturnStatus = "Pending" | "Accepted" | "Partially Accepted" | "Rejected";

export type OrderReturn = {
  returnId: string;
  orderId: number;
  customerName: string;
  productId: number;
  productName: string;
  productImage: string;
  quantity: number;
  /** Units approved for refund — equals `quantity` when fully accepted, 0 when pending/rejected. */
  acceptedQuantity: number;
  reason: string;
  status: ReturnStatus;
  requestedDate: string;
  unitPrice: number;
  refundAmount: number;
};

type ReturnSeed = {
  returnId: string;
  orderId: number;
  productId: number;
  quantity: number;
  reason: string;
  status: ReturnStatus;
  requestedDate: string;
  /** Only meaningful for a "Partially Accepted" seed; defaults sensibly otherwise. */
  acceptedQuantity?: number;
};

const RETURN_SEEDS: ReturnSeed[] = [
  { returnId: "RET-1048", orderId: 50231, productId: 1008, quantity: 1, reason: "Arrived damaged", status: "Pending", requestedDate: "2026-08-14T10:12:00" },
  { returnId: "RET-1047", orderId: 50227, productId: 1005, quantity: 2, reason: "Ordered by mistake", status: "Accepted", requestedDate: "2026-08-13T15:40:00" },
  { returnId: "RET-1046", orderId: 50224, productId: 1010, quantity: 1, reason: "Not as described", status: "Pending", requestedDate: "2026-08-13T09:05:00" },
  { returnId: "RET-1045", orderId: 50222, productId: 1008, quantity: 1, reason: "Changed mind", status: "Rejected", requestedDate: "2026-08-12T18:22:00" },
  { returnId: "RET-1044", orderId: 50223, productId: 1009, quantity: 3, reason: "Two of three arrived defective", status: "Partially Accepted", acceptedQuantity: 2, requestedDate: "2026-08-11T13:31:00" },
  { returnId: "RET-1043", orderId: 50217, productId: 1001, quantity: 1, reason: "Better price elsewhere", status: "Rejected", requestedDate: "2026-08-10T11:47:00" },
  { returnId: "RET-1042", orderId: 50226, productId: 1008, quantity: 2, reason: "Wrong size delivered", status: "Accepted", requestedDate: "2026-08-10T08:58:00" },
  { returnId: "RET-1041", orderId: 50213, productId: 1007, quantity: 1, reason: "Missing accessories in box", status: "Pending", requestedDate: "2026-08-09T16:14:00" },
  { returnId: "RET-1040", orderId: 50209, productId: 1003, quantity: 1, reason: "Arrived damaged", status: "Accepted", requestedDate: "2026-08-08T12:03:00" },
  { returnId: "RET-1039", orderId: 50218, productId: 1009, quantity: 2, reason: "Item no longer needed", status: "Pending", requestedDate: "2026-08-07T17:26:00" },
  { returnId: "RET-1038", orderId: 50221, productId: 1002, quantity: 1, reason: "Screen has dead pixels", status: "Accepted", requestedDate: "2026-08-07T10:39:00" },
  { returnId: "RET-1037", orderId: 50211, productId: 1006, quantity: 1, reason: "Duplicate order", status: "Rejected", requestedDate: "2026-08-06T14:52:00" },
];

/** Units approved for refund based on the request's resolution state. */
function seedAcceptedQuantity(seed: ReturnSeed): number {
  if (seed.status === "Accepted") return seed.quantity;
  if (seed.status === "Partially Accepted")
    return Math.min(seed.acceptedQuantity ?? Math.max(1, seed.quantity - 1), seed.quantity);
  return 0; // Pending or Rejected → nothing refunded yet.
}

export const DUMMY_RETURNS: OrderReturn[] = RETURN_SEEDS.map((seed) => {
  const order = findSeed(seed.orderId);
  const product = DUMMY_PRODUCTS.find((p) => p.productId === seed.productId);
  const unitPrice = product?.productPrice ?? 0;
  const acceptedQuantity = seedAcceptedQuantity(seed);
  return {
    returnId: seed.returnId,
    orderId: seed.orderId,
    customerName: order?.customerName ?? "Unknown customer",
    productId: seed.productId,
    productName: product?.productName ?? "Unknown product",
    productImage: getDummyProductImage(seed.productId),
    quantity: seed.quantity,
    acceptedQuantity,
    reason: seed.reason,
    status: seed.status,
    requestedDate: seed.requestedDate,
    unitPrice: round2(unitPrice),
    refundAmount: round2(unitPrice * acceptedQuantity),
  };
});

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
