// Local data facade used by the dashboard demo. The endpoint-shaped helpers
// below keep page code stable while all reads and writes stay in this session.

import {
  DUMMY_ADMIN_USERS,
  DUMMY_CUSTOMERS,
  DUMMY_ORDER_SUMMARY,
  DUMMY_ORDERS,
  DUMMY_PRODUCTS,
  DUMMY_REVIEWS,
  DUMMY_ROLES,
  getDummyOrderCustomer,
  getDummyOrderDetail,
  getDummyProduct,
  getDummyTracking,
  makePage,
} from "./dummyData";

let products = [...DUMMY_PRODUCTS];
let orders = [...DUMMY_ORDERS];
let customers = [...DUMMY_CUSTOMERS];
let adminUsers = [...DUMMY_ADMIN_USERS];
let roles = [...DUMMY_ROLES];
let reviews = [...DUMMY_REVIEWS];
let nextProductId = Math.max(...products.map((product) => product.productId)) + 1;
let nextRoleId = Math.max(...roles.map((role) => role.id)) + 1;

const TOKEN_KEY = "sonny_admin_token";
const USER_KEY = "sonny_admin_user";
// Legacy flag still read by the login redirect guard.
const SESSION_KEY = "adminSession";

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8080";
export const UNAUTHORIZED_EVENT = "auth:unauthorized";

export type MyUser = {
  id: string;
  userName: string;
  email: string;
  phone: string;
  role: string;
  profilePicture?: string;
  createdAt?: string;
  updatedAt?: string;
  token: string;
};

// ---- Session helpers -------------------------------------------------------

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(TOKEN_KEY);
}

export function getUser(): MyUser | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as MyUser;
  } catch {
    return null;
  }
}

export function saveSession(user: MyUser) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(TOKEN_KEY, user.token);
  window.localStorage.setItem(USER_KEY, JSON.stringify(user));
  window.localStorage.setItem(SESSION_KEY, "active");
}

export function clearSession() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(TOKEN_KEY);
  window.localStorage.removeItem(USER_KEY);
  window.localStorage.removeItem(SESSION_KEY);
  window.sessionStorage.removeItem(SESSION_KEY);
}

export function isAuthenticated(): boolean {
  return Boolean(getToken());
}

export function getRegisteredAdminByEmail(email: string): (typeof adminUsers)[number] | undefined {
  const normalized = email.trim().toLowerCase();
  return adminUsers.find((user) => user.email.toLowerCase() === normalized && user.verified);
}

export class ApiError extends Error {
  status: number;
  // True when the request never got a response (offline, DNS/connection
  // failure, CORS block, or timeout) rather than an HTTP error status.
  isNetworkError: boolean;
  constructor(message: string, status: number, isNetworkError = false) {
    super(message);
    this.status = status;
    this.isNetworkError = isNetworkError;
    this.name = "ApiError";
  }
}

// ---- Shared types ----------------------------------------------------------

export type Page<T> = {
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  numberOfElements: number;
  first: boolean;
  last: boolean;
  empty: boolean;
  content: T[];
};

export type ProductDetails = {
  productId: number;
  productName: string;
  productDescription: string;
  productSpecifications: string;
  productPrice: number;
  productImages: string;
  productKeyFeatures: string;
  inventoryCount: number;
  timesViewed: number;
  totalPurchased: number;
  averageRating: number;
  reviewsCount: number;
};

export type AdminOrderListItem = {
  orderId: number;
  customerName: string;
  itemSummary: string;
  orderDate: string;
  status: string;
  orderType: string;
};

export type AdminOrderSummary = {
  totalOrders: number;
  pending: number;
  processing: number;
  shipped: number;
  delivered: number;
  pendingDelta: number;
  processingDelta: number;
  shippedDelta: number;
  deliveredDelta: number;
};

export type AdminOrderDetail = {
  orderId: number;
  orderDate: string;
  status: string;
  paymentStatus: string;
  paymentMethod?: string;
  orderType?: string;
  shippingAddress?: string;
  trackingNumber?: string;
  carrier?: string;
  estimatedDelivery?: string;
  totalAmount: number;
  totals?: {
    subtotal?: number;
    tax?: number;
    shipping?: number;
    total?: number;
  };
  items?: Array<{
    productId?: number;
    productName?: string;
    quantity?: number;
    price?: number;
    image?: string;
  }>;
  timeline?: Array<{
    status?: string;
    date?: string;
    note?: string;
    completed?: boolean;
  }>;
};

export type OrderTracking = {
  orderId: number;
  trackingNumber: string;
  carrier: string;
  customerName: string;
  orderStatus: string;
  currentStatus: string;
  estimatedDelivery: string;
  shippedDate: string;
  destination: string;
  itemSummary: string;
  steps: Array<{ label: string; description: string; date: string; completed: boolean; current: boolean }>;
};

export type AdminOrderCustomer = {
  fullName: string;
  email: string;
  phone: string;
  shippingAddress: string;
};

export type BuyerResponse = {
  id: string;
  userName: string;
  email: string;
  phone: string;
  profilePicture?: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  lastLogin?: string;
  totalPayments: number;
  numberOfOrders: number;
  totalSpending: number;
  averageOrderAmount: number;
  firstPurchaseDate?: string;
  lastPurchaseDate?: string;
  totalAddresses: number;
  verified: boolean;
};

export type AdminUserDto = {
  id: string;
  userName: string;
  role: string;
  createdAt: string;
  lastLogin?: string;
  email: string;
  verified: boolean;
};

export type RoleResponse = {
  id: number;
  name: string;
  description: string;
  view: boolean;
  create: boolean;
  edit: boolean;
  delete: boolean;
  export: boolean;
  approve: boolean;
  createdAt?: string;
  updatedAt?: string;
};

export type ReviewResponse = {
  id: number;
  buyerUserName: string;
  productId: number;
  description: string;
  rating: number;
  createdAt: string;
  updatedAt: string;
};

export type UserRegister = {
  userName: string;
  password: string;
  email: string;
  phone: string;
  role: string;
};

// ---- Endpoint groups -------------------------------------------------------

export const authApi = {
  login: async (email: string, password: string): Promise<MyUser> => {
    const normalizedEmail = email.trim().toLowerCase();
    const registered = getRegisteredAdminByEmail(normalizedEmail);

    if (!registered) {
      throw new Error("This account is not registered or approved for dashboard access.");
    }

    if (!password || password.trim().length === 0) {
      throw new Error("Password is required.");
    }

    return {
      id: registered.id,
      userName: registered.userName,
      email: registered.email,
      phone: "",
      role: registered.role,
      token: `local-${registered.id}-${Date.now()}`,
    };
  },
  register: async (input: UserRegister): Promise<MyUser> => ({
    id: `user-${Date.now()}`,
    userName: input.userName,
    email: input.email,
    phone: input.phone,
    role: input.role,
    token: "local-demo-token",
  }),
};

export const productsApi = {
  search: async (params?: {
    productName?: string;
    categoryName?: string;
    sellerName?: string;
    price1?: number;
    price2?: number;
  }): Promise<ProductDetails[]> => products.filter((product) => {
    const name = params?.productName?.toLowerCase();
    return (!name || product.productName.toLowerCase().includes(name)) &&
      (!params?.price1 || product.productPrice >= params.price1) &&
      (!params?.price2 || product.productPrice <= params.price2);
  }),
  get: async (productId: number | string): Promise<ProductDetails> =>
    products.find((product) => product.productId === Number(productId)) ?? getDummyProduct(productId),
  create: async (
    input: {
      productName: string;
      inventoryCount: number;
      productDescription: string;
      productSpecifications: string;
      productPrice: number;
      productImages: string;
      productKeyFeatures: string;
    },
    query: { categoryName: string; subCategoryName: string; userName: string }
  ): Promise<boolean> => {
    void query;
    products = [{ ...input, productId: nextProductId++, timesViewed: 0, totalPurchased: 0, averageRating: 0, reviewsCount: 0 }, ...products];
    return Promise.resolve(true);
  },
  update: async (productId: number | string, input: Partial<ProductDetails>): Promise<boolean> => {
    products = products.map((product) => product.productId === Number(productId) ? { ...product, ...input } : product);
    return true;
  },
  remove: async (productId: number | string): Promise<boolean> => {
    products = products.filter((product) => product.productId !== Number(productId));
    return true;
  },
};

export const ordersApi = {
  list: async (params?: {
    page?: number;
    limit?: number;
    status?: string;
    orderType?: string;
    search?: string;
    sortBy?: string;
    sortOrder?: string;
  }): Promise<Page<AdminOrderListItem>> => {
    const search = params?.search?.toLowerCase();
    const filtered = orders.filter((order) =>
      (!params?.status || order.status.toLowerCase() === params.status.toLowerCase()) &&
      (!params?.orderType || order.orderType.toLowerCase() === params.orderType.toLowerCase()) &&
      (!search || `${order.orderId} ${order.customerName} ${order.itemSummary}`.toLowerCase().includes(search))
    );
    const size = params?.limit ?? 10;
    const page = params?.page ?? 0;
    return makePage(filtered.slice(page * size, page * size + size), size);
  },
  summary: async (): Promise<AdminOrderSummary> => ({ ...DUMMY_ORDER_SUMMARY }),
  get: async (orderId: number | string): Promise<AdminOrderDetail> => getDummyOrderDetail(orderId) ?? getDummyOrderDetail(DUMMY_ORDERS[0].orderId)!,
  tracking: async (orderId: number | string): Promise<OrderTracking | null> => getDummyTracking(orderId),
  customer: async (orderId: number | string): Promise<AdminOrderCustomer> => getDummyOrderCustomer(orderId),
  updateStatus: async (orderId: number | string, status: string): Promise<unknown> => {
    orders = orders.map((order) => order.orderId === Number(orderId) ? { ...order, status } : order);
    return true;
  },
  remove: async (orderId: number | string): Promise<unknown> => {
    orders = orders.filter((order) => order.orderId !== Number(orderId));
    return true;
  },
  export: async (): Promise<string> => "local-export-1",
  exportStatus: async (jobId: string): Promise<string> => { void jobId; return "completed"; },
  exportDownload: async (jobId: string): Promise<string> => {
    void jobId;
    return ["Order ID,Customer,Status", ...orders.map((order) => `${order.orderId},${order.customerName},${order.status}`)].join("\n");
  },
};

export const customersApi = {
  list: async (params?: {
    search?: string;
    status?: string;
    startDate?: string;
    endDate?: string;
    page?: number;
    size?: number;
    sortBy?: string;
    sortDir?: string;
  }): Promise<Page<BuyerResponse>> => {
    const search = params?.search?.toLowerCase();
    const filtered = customers.filter((customer) =>
      (!search || `${customer.userName} ${customer.email} ${customer.phone}`.toLowerCase().includes(search)) &&
      (!params?.status || customer.status.toLowerCase() === params.status.toLowerCase())
    );
    const size = params?.size ?? 100;
    const page = params?.page ?? 0;
    return makePage(filtered.slice(page * size, page * size + size), size);
  },
  get: async (customerId: string): Promise<BuyerResponse> => customers.find((customer) => customer.id === customerId) ?? customers[0],
  setStatus: async (customerId: string, status: string): Promise<unknown> => {
    customers = customers.map((customer) => customer.id === customerId ? { ...customer, status } : customer);
    return true;
  },
};

export const adminUsersApi = {
  list: async (params?: {
    search?: string;
    role?: string;
    status?: string;
    page?: number;
    size?: number;
    sortBy?: string;
    sortDir?: string;
  }): Promise<Page<AdminUserDto>> => {
    const search = params?.search?.toLowerCase();
    const filtered = adminUsers.filter((user) => !search || `${user.userName} ${user.email} ${user.role}`.toLowerCase().includes(search));
    return makePage(filtered, params?.size ?? 100);
  },
  create: async (input: UserRegister): Promise<boolean> => {
    adminUsers = [{ id: `admin-${Date.now()}`, userName: input.userName, role: input.role, email: input.email, verified: true, createdAt: new Date().toISOString() }, ...adminUsers];
    return true;
  },
  update: async (userName: string, input: Partial<UserRegister>): Promise<unknown> => {
    adminUsers = adminUsers.map((user) => user.userName === userName ? { ...user, ...input } : user);
    return true;
  },
  remove: async (userName: string): Promise<unknown> => { adminUsers = adminUsers.filter((user) => user.userName !== userName); return true; },
  suspend: async (userName: string): Promise<unknown> => { adminUsers = adminUsers.map((user) => user.userName === userName ? { ...user, verified: false } : user); return true; },
  reactivate: async (userName: string): Promise<unknown> => { adminUsers = adminUsers.map((user) => user.userName === userName ? { ...user, verified: true } : user); return true; },
};

export const rolesApi = {
  list: async (): Promise<RoleResponse[]> => roles,
  get: async (id: number | string): Promise<RoleResponse> => roles.find((role) => role.id === Number(id)) ?? roles[0],
  create: async (input: Omit<RoleResponse, "id" | "createdAt" | "updatedAt">): Promise<RoleResponse> => {
    const role = { ...input, id: nextRoleId++, createdAt: new Date().toISOString() };
    roles = [...roles, role];
    return role;
  },
  update: async (
    id: number | string,
    input: Omit<RoleResponse, "id" | "createdAt" | "updatedAt">
  ): Promise<RoleResponse> => {
    roles = roles.map((role) => role.id === Number(id) ? { ...role, ...input } : role);
    return roles.find((role) => role.id === Number(id)) ?? roles[0];
  },
  remove: async (id: number | string): Promise<unknown> => { roles = roles.filter((role) => role.id !== Number(id)); return true; },
};

export const reviewsApi = {
  list: async (params: {
    userName?: string;
    page?: number;
    size?: number;
    buyerUserName?: string;
    productId?: number;
    rating?: number;
  }): Promise<Page<ReviewResponse>> => makePage(reviews.filter((review) =>
    (!params.buyerUserName || review.buyerUserName === params.buyerUserName) &&
    (!params.productId || review.productId === params.productId) &&
    (!params.rating || review.rating === params.rating)
  ), params.size ?? 100),
  remove: async (reviewId: number | string): Promise<unknown> => { reviews = reviews.filter((review) => review.id !== Number(reviewId)); return true; },
};

const localVendors: Array<UserRegister & { id: number }> = [];

export const sellersApi = {
  create: async (input: UserRegister): Promise<unknown> => { localVendors.push({ ...input, id: Date.now() }); return true; },
  byEmail: async (email: string): Promise<unknown> => localVendors.find((vendor) => vendor.email === email) ?? null,
  byBusiness: async (businessName: string): Promise<unknown> => localVendors.find((vendor) => vendor.userName === businessName) ?? null,
  update: async (id: number | string, input: Partial<UserRegister>): Promise<unknown> => {
    const vendor = localVendors.find((item) => item.id === Number(id));
    if (vendor) Object.assign(vendor, input);
    return true;
  },
  remove: async (id: number | string): Promise<unknown> => {
    const index = localVendors.findIndex((vendor) => vendor.id === Number(id));
    if (index >= 0) localVendors.splice(index, 1);
    return true;
  },
};
