// Central client for the Java (Spring Boot) e-commerce backend.
// All admin dashboard data now flows through these helpers instead of the
// old local JSON API routes.
//

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "") ||
  "http://3.218.7.19:8080";


// Browser requests are prefixed with this and forwarded by the proxy route
// (app/api-proxy/[...path]/route.ts).
const CLIENT_PROXY_PREFIX = "/api-proxy";



// Abort a request that hangs; the backend has been observed responding slowly.
const REQUEST_TIMEOUT_MS = 20000;

const TOKEN_KEY = "sonny_admin_token";
const USER_KEY = "sonny_admin_user";
// Legacy flag still read by the login redirect guard.
const SESSION_KEY = "adminSession";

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

// Dispatched when an authenticated request is rejected with 401, so the session
// guard can send the user back to sign in instead of leaving them on a page that
// can never load its data.
export const UNAUTHORIZED_EVENT = "sonny-admin:unauthorized";

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  const token = window.localStorage.getItem(TOKEN_KEY);
  // A session persisted from a payload with no token stores the *string*
  // "undefined"/"null", which is truthy and would be sent as a bogus Bearer
  // credential (the backend answers "Invalid or missing JWT token"). Treat
  // those as no token at all.
  if (!token || token === "undefined" || token === "null") return null;
  return token;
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
  // Never persist a tokenless session: it would make isAuthenticated() true
  // while every API call goes out unauthenticated.
  if (!user?.token) {
    throw new ApiError("Sign-in response did not include an access token.", 0);
  }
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

// ---- Core fetch ------------------------------------------------------------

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

// User-facing copy for the "couldn't reach the backend" case. Surface this in
// UI (e.g. a toast/banner) when `error instanceof ApiError && error.isNetworkError`.
export const BACKEND_UNREACHABLE_MESSAGE =
  "Can't reach the server right now. Please check your connection and try again in a moment.";

type QueryValue = string | number | boolean | undefined | null;

type FetchOptions = {
  method?: string;
  body?: unknown;
  query?: Record<string, QueryValue>;
  auth?: boolean;
};

function buildUrl(path: string, query?: Record<string, QueryValue>): string {
  let target: string;

  if (path.startsWith("http")) {
    target = path;
  } else if (typeof window !== "undefined") {
    // Browser: same-origin proxy path (forwarded to the backend server-side).
    target = `${window.location.origin}${CLIENT_PROXY_PREFIX}${path}`;
  } else {
    // Server: hit the backend directly.
    target = `${API_BASE_URL}${path}`;
  }

  target = path.startsWith("http") ? path : `${API_BASE_URL}${path}`;

  const url = new URL(target);
  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined && value !== null && value !== "") {
        url.searchParams.set(key, String(value));
      }
    }
  }
  return url.toString();
}

// Generic request. Auto-unwraps the backend's ApiResponseDto envelope
// ({ success, statusCode, data, message }) and returns `data` when present.
export async function apiFetch<T>(
  path: string,
  options: FetchOptions = {}
): Promise<T> {
  const { method = "GET", body, query, auth = true } = options;

  const headers: Record<string, string> = {};
  if (body !== undefined) headers["Content-Type"] = "application/json";

  if (auth) {
    const token = getToken();
    if (!token) throw new ApiError("Your session has expired. Please sign in again.", 401);
    headers["Authorization"] = `Bearer ${token}`;
  }

  // Time-box the request so a hung/slow backend fails fast with a clear error
  // instead of leaving the UI spinning indefinitely.
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  let response: Response;
  try {
    response = await fetch(buildUrl(path, query), {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });
  } catch (err) {
    // fetch rejects (rather than resolving) on network-level failures:
    // offline, connection refused, DNS error, CORS block, or an abort/timeout.
    if (err instanceof DOMException && err.name === "AbortError") {
      throw new ApiError(
        "The server took too long to respond. Please try again.",
        0,
        true
      );
    }
    throw new ApiError(BACKEND_UNREACHABLE_MESSAGE, 0, true);
  } finally {
    clearTimeout(timeoutId);
  }

  const text = await response.text();
  let payload: unknown = null;
  if (text) {
    try {
      payload = JSON.parse(text);
    } catch {
      payload = text;
    }
  }

  const envelope =
    payload && typeof payload === "object" && "success" in payload
      ? (payload as { success: boolean; message?: string; data?: unknown })
      : null;

  if (!response.ok || (envelope && envelope.success === false)) {
    const message =
      (envelope && envelope.message) ||
      (typeof payload === "string" && payload) ||
      `Request failed (${response.status})`;
    // A 401 on an authenticated request means the stored token is missing,
    // expired, or rejected. Drop the stale session and announce it so the guard
    // can route back to /login rather than retrying a credential the backend
    // will keep refusing. 403 is left alone: that is a permissions problem for
    // one resource, not a bad session.
    if (auth && response.status === 401 && typeof window !== "undefined") {
      clearSession();
      window.dispatchEvent(new Event(UNAUTHORIZED_EVENT));
    }
    throw new ApiError(message, response.status);
  }

  if (envelope && "data" in envelope) {
    return envelope.data as T;
  }
  return payload as T;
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

// Audit-log rows for an order. The API doc lists the endpoint but not its
// schema, so every field is optional and the common naming variants are all
// accepted; `normalizeAuditLog` on the order detail page picks whichever the
// backend actually sends.
export type AdminOrderAuditLog = {
  id?: number | string;
  action?: string;
  event?: string;
  eventType?: string;
  status?: string;
  oldStatus?: string;
  newStatus?: string;
  oldValue?: string;
  newValue?: string;
  performedBy?: string;
  changedBy?: string;
  userName?: string;
  user?: string;
  note?: string;
  details?: string;
  description?: string;
  message?: string;
  timestamp?: string;
  createdAt?: string;
  changedAt?: string;
  date?: string;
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

// Seller record returned by the seller APIs. The backend documents the
// find-by-business-name payload as the register DTO (userName/email/phone/role)
// and addresses sellers by id via PUT/DELETE — the id was never pinned down in
// the docs, so it is read but kept optional here and the page guards its
// presence before offering edit/delete.
export type Seller = {
  id?: string;
  userName: string;
  email: string;
  phone?: string;
  role?: string;
  businessName?: string;
  status?: string;
  profilePicture?: string;
  createdAt?: string;
  updatedAt?: string;
};

// PUT /api/sellers/{id} body (BuyerUpdateDto). Only fields the admin dashboard
// actually edits are sent; optional fields are omitted rather than overwritten
// with blanks.
export type SellerUpdate = {
  address?: string;
  addressLine2?: string;
  addressLine3?: string;
  city?: string;
  postalCode?: string;
  phone?: string;
  email?: string;
  password?: string;
  userName?: string;
  profilePicture?: string;
  bizCertNumberEIN?: string;
};

// ---- Endpoint groups -------------------------------------------------------

export const authApi = {
  login: (email: string, password: string) =>
    apiFetch<MyUser>("/api/auth/login", {
      method: "POST",
      body: { email, password },
      auth: false,
    }),
  register: (input: UserRegister) =>
    apiFetch<MyUser>("/api/auth/register", {
      method: "POST",
      body: input,
      auth: false,
    }),
};

export const productsApi = {
  search: (params?: {
    productName?: string;
    categoryName?: string;
    sellerName?: string;
    price1?: number;
    price2?: number;
  }) =>
    apiFetch<ProductDetails[]>("/api/products/search", { query: params }),
  get: (productId: number | string) =>
    apiFetch<ProductDetails>(`/api/products/${encodeURIComponent(String(productId))}`),
  create: (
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
  ) => apiFetch<boolean>("/api/products", { method: "POST", body: input, query }),
  update: (productId: number | string, input: Partial<ProductDetails>) =>
    apiFetch<boolean>(`/api/products/${encodeURIComponent(String(productId))}`, {
      method: "PUT",
      body: input,
    }),
  remove: (productId: number | string) =>
    apiFetch<boolean>(`/api/products/${encodeURIComponent(String(productId))}`, { method: "DELETE" }),
};

export const ordersApi = {
  list: (params?: {
    page?: number;
    limit?: number;
    status?: string;
    orderType?: string;
    search?: string;
    // The backend validates `sortBy` against these three column names and 400s
    // on anything else, so the union is enforced here rather than at the call
    // site. `total_price` really is snake_case in the backend's allow-list.
    sortBy?: "createdAt" | "total_price" | "status";
    sortOrder?: "asc" | "desc";
  }) => apiFetch<Page<AdminOrderListItem>>("/api/admin/orders", { query: params }),
  summary: (params?: { startDate?: string; endDate?: string }) =>
    apiFetch<AdminOrderSummary>("/api/admin/orders/summary", { query: params }),
  get: (orderId: number | string) =>
    apiFetch<AdminOrderDetail>(`/api/admin/orders/${encodeURIComponent(String(orderId))}`),
  tracking: (orderId: number | string) =>
    apiFetch<OrderTracking>(`/api/admin/orders/${encodeURIComponent(String(orderId))}/tracking`),
  customer: (orderId: number | string) =>

    apiFetch<AdminOrderCustomer>(`/api/admin/orders/${orderId}/customer`),
  // Returns a bare array on the observed backend, but tolerate a Spring Page
  // wrapper too since the doc does not pin the shape down.
  auditLogs: (orderId: number | string) =>
    apiFetch<AdminOrderAuditLog[] | Page<AdminOrderAuditLog>>(
      `/api/admin/orders/${orderId}/audit-logs`
    ),

    apiFetch<AdminOrderCustomer>(`/api/admin/orders/${encodeURIComponent(String(orderId))}/customer`),

  updateStatus: (orderId: number | string, status: string) =>
    apiFetch<unknown>(`/api/admin/orders/${encodeURIComponent(String(orderId))}/status`, {
      method: "PATCH",
      body: { status },
    }),
  remove: (orderId: number | string) =>
    apiFetch<unknown>(`/api/admin/orders/${encodeURIComponent(String(orderId))}`, { method: "DELETE" }),
  export: () => 
    apiFetch<string>("/api/admin/orders/export", { method: "POST" }),
  exportStatus: (jobId: string) => 
    apiFetch<string>(`/api/admin/orders/export/${jobId}/status`),
  exportDownload: (jobId: string) => 
    apiFetch<string>(`/api/admin/orders/export/${jobId}/download`),
};

export const customersApi = {
  list: (params?: {
    search?: string;
    status?: string;
    startDate?: string;
    endDate?: string;
    page?: number;
    size?: number;
    sortBy?: string;
    sortDir?: string;
  }) =>
    apiFetch<Page<BuyerResponse>>("/api/admin/customers", { query: params }),
  get: (customerId: string) =>
    apiFetch<BuyerResponse>(`/api/admin/customers/${encodeURIComponent(customerId)}`),
  setStatus: (customerId: string, status: string) =>
    apiFetch<unknown>(`/api/admin/customers/${encodeURIComponent(customerId)}/status`, {
      method: "PATCH",
      body: { status },
    }),
};

export const adminUsersApi = {
  list: (params?: {
    search?: string;
    role?: string;
    status?: string;
    page?: number;
    size?: number;
    sortBy?: string;
    sortDir?: string;
  }) => apiFetch<Page<AdminUserDto>>("/api/admin/users", { query: params }),
  create: (input: UserRegister) =>
    apiFetch<boolean>("/api/admin/users", { method: "POST", body: input }),
  update: (userName: string, input: Partial<UserRegister>) =>
    apiFetch<unknown>(`/api/admin/users/${encodeURIComponent(userName)}`, {
      method: "PUT",
      body: input,
    }),
  remove: (userName: string) =>
    apiFetch<unknown>(`/api/admin/users/${encodeURIComponent(userName)}`, { method: "DELETE" }),
  suspend: (userName: string) =>
    apiFetch<unknown>(`/api/admin/users/${encodeURIComponent(userName)}/suspend`, {
      method: "POST",
    }),
  reactivate: (userName: string) =>
    apiFetch<unknown>(`/api/admin/users/${encodeURIComponent(userName)}/reactivate`, {
      method: "POST",
    }),
};

export const rolesApi = {
  list: () => apiFetch<RoleResponse[]>("/api/admin/roles"),
  get: (id: number | string) => apiFetch<RoleResponse>(`/api/admin/roles/${id}`),
  create: (input: Omit<RoleResponse, "id" | "createdAt" | "updatedAt">) =>
    apiFetch<RoleResponse>("/api/admin/roles", { method: "POST", body: input }),
  update: (
    id: number | string,
    input: Omit<RoleResponse, "id" | "createdAt" | "updatedAt">
  ) => apiFetch<RoleResponse>(`/api/admin/roles/${id}`, { method: "PUT", body: input }),
  remove: (id: number | string) =>
    apiFetch<unknown>(`/api/admin/roles/${id}`, { method: "DELETE" }),
};

export const reviewsApi = {
  list: (params: {
    userName?: string;
    page?: number;
    size?: number;
    buyerUserName?: string;
    productId?: number;
    rating?: number;
  }) =>
    apiFetch<Page<ReviewResponse>>("/api/admin/reviews/all", {
      query: params,
    }),
  remove: (reviewId: number | string) =>
    apiFetch<unknown>(`/api/admin/reviews/${encodeURIComponent(String(reviewId))}`, { method: "DELETE" }),
};

// The backend exposes seller creation, an email existence check, a single-record
// business-name lookup, plus update/delete by id — but no "list all sellers"
// endpoint, so the admin list is populated from business-name lookups run on
// the vendors page. GET /api/sellers/email/{email} is an existence check
// (boolean), not a record lookup; only GET /api/sellers/business/{businessName}
// returns a seller object.
export const sellersApi = {
  create: (input: UserRegister) =>

    apiFetch<boolean>("/api/sellers", { method: "POST", body: input }),
  existsByEmail: (email: string) =>
    apiFetch<boolean>(`/api/sellers/email/${email}`),
  byBusiness: (businessName: string) =>
    apiFetch<Seller>(`/api/sellers/business/${businessName}`),
  update: (id: string, input: SellerUpdate) =>
    apiFetch<boolean>(`/api/sellers/${id}`, { method: "PUT", body: input }),
  remove: (id: string) =>
    apiFetch<unknown>(`/api/sellers/${id}`, { method: "DELETE" }),

    apiFetch<unknown>("/api/sellers", { method: "POST", body: input }),
  byEmail: (email: string) => apiFetch<unknown>(`/api/sellers/email/${encodeURIComponent(email)}`),
  byBusiness: (businessName: string) =>
    apiFetch<unknown>(`/api/sellers/business/${encodeURIComponent(businessName)}`),
  update: (id: number | string, input: Partial<UserRegister>) =>
    apiFetch<unknown>(`/api/sellers/${encodeURIComponent(String(id))}`, { method: "PUT", body: input }),
  remove: (id: number | string) =>
    apiFetch<unknown>(`/api/sellers/${encodeURIComponent(String(id))}`, { method: "DELETE" }),

};
