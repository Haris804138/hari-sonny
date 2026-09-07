
"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  CalendarClock,
  CheckCircle2,
  CreditCard,
  History,
  Mail,
  MapPin,
  Package,
  Phone,
  Printer,
  RefreshCw,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import HeaderActions from "@/components/Dashboard/HeaderActions";
import { useToast } from "@/components/ui/Toast";
import {
  ApiError,
  BACKEND_UNREACHABLE_MESSAGE,
  ordersApi,
  type AdminOrderAuditLog,
  type AdminOrderCustomer,
  type AdminOrderDetail,
  type Page,
} from "@/lib/api";

// The API doc does not enumerate the status values, so keep the dashboard's own
// pipeline for the picker and append whatever the backend reports if it differs.
const STATUS_OPTIONS = ["Pending", "Processing", "Shipped", "Delivered"];

function statusStyle(status: string) {
  const s = status?.toLowerCase() ?? "";
  if (s.includes("return")) return "bg-rose-50 text-rose-700 ring-1 ring-rose-100";
  if (s.includes("partial")) return "bg-violet-50 text-violet-700 ring-1 ring-violet-100";
  if (s.includes("accept")) return "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100";
  if (s.includes("deliver")) return "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100";
  if (s.includes("ship")) return "bg-orange-50 text-orange-700 ring-1 ring-orange-100";
  if (s.includes("process")) return "bg-blue-50 text-blue-700 ring-1 ring-blue-100";
  return "bg-amber-50 text-amber-700 ring-1 ring-amber-100";
}
function paymentStyle(status: string) {
  const s = status?.toLowerCase() ?? "";
  if (s.includes("paid")) return "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100";
  if (s.includes("pending")) return "bg-amber-50 text-amber-700 ring-1 ring-amber-100";
  return "bg-rose-50 text-rose-700 ring-1 ring-rose-100";
}

function formatDateTime(value?: string) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "numeric",
    minute: "2-digit",
  });
}

function formatDate(value?: string) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
}

function money(value?: number) {
  return `$${(value ?? 0).toFixed(2)}`;
}

function errorMessage(err: unknown, fallback: string) {
  if (err instanceof ApiError) {
    return err.isNetworkError ? BACKEND_UNREACHABLE_MESSAGE : err.message;
  }
  return err instanceof Error ? err.message : fallback;
}


// Audit logs may come back as a bare array or wrapped in a Spring page.
function readAuditLogs(
  result: AdminOrderAuditLog[] | Page<AdminOrderAuditLog>
): AdminOrderAuditLog[] {
  if (Array.isArray(result)) return result;
  return result?.content ?? [];
}
type AuditEntry = {
  title: string;
  detail: string;
  actor: string;
  at: string;
};


// The audit-log schema is not documented, so read the first field that exists
// out of each group of plausible names rather than assuming one spelling.
function normalizeAuditLog(log: AdminOrderAuditLog, index: number): AuditEntry {
  const transition =
    log.oldStatus && log.newStatus
      ? `${log.oldStatus} → ${log.newStatus}`
      : log.oldValue && log.newValue
        ? `${log.oldValue} → ${log.newValue}`
        : log.newStatus ?? log.newValue ?? "";

  return {
    title:
      log.action ??
      log.event ??
      log.eventType ??
      log.status ??
      `Entry ${index + 1}`,
    detail: log.note ?? log.details ?? log.description ?? log.message ?? transition,
    actor: log.performedBy ?? log.changedBy ?? log.userName ?? log.user ?? "System",
    at: log.timestamp ?? log.createdAt ?? log.changedAt ?? log.date ?? "",
  };
}

export default function OrderDetails() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const toast = useToast();

  const [detail, setDetail] = useState<AdminOrderDetail | null>(null);
  const [customer, setCustomer] = useState<AdminOrderCustomer | null>(null);
  const [auditLogs, setAuditLogs] = useState<AdminOrderAuditLog[]>([]);
  const [customerError, setCustomerError] = useState<string | null>(null);
  const [auditError, setAuditError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadToken, setReloadToken] = useState(0);

  const [savingStatus, setSavingStatus] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  // Pulled out of the initial load so a status update can refresh the history
  // without re-fetching the whole order.
  const loadAuditLogs = useCallback(async () => {
    try {
      const result = await ordersApi.auditLogs(id);
      setAuditLogs(readAuditLogs(result));
      setAuditError(null);
    } catch (err) {
      setAuditLogs([]);
      setAuditError(errorMessage(err, "Could not load the order history."));
    }
  }, [id]);

  useEffect(() => {
    let active = true;

    const load = async () => {
      setLoading(true);
      setError(null);

      // The order itself is required. The customer card and history are
      // supplementary, so their failures are reported in place instead of
      // replacing the whole page with an error.
      const [detailResult, customerResult, auditResult] = await Promise.allSettled([
        ordersApi.get(id),
        ordersApi.customer(id),
        ordersApi.auditLogs(id),
      ]);
      if (!active) return;

      if (detailResult.status === "rejected") {
        setDetail(null);
        setError(
          errorMessage(detailResult.reason, `Order #${id} could not be loaded.`)
        );
        setLoading(false);
        return;
      }
      setDetail(detailResult.value);

      if (customerResult.status === "fulfilled") {
        setCustomer(customerResult.value);
        setCustomerError(null);
      } else {
        setCustomer(null);
        setCustomerError(
          errorMessage(customerResult.reason, "Customer details are unavailable.")
        );
      }
      if (auditResult.status === "fulfilled") {
        setAuditLogs(readAuditLogs(auditResult.value));
        setAuditError(null);
      } else {
        setAuditLogs([]);
        setAuditError(
          errorMessage(auditResult.reason, "Could not load the order history.")
        );
      }

      setLoading(false);
    };

    load();
    return () => {
      active = false;
    };
  }, [id, reloadToken]);

  const order = detail;
  const status = detail?.status ?? "";

  const itemCount = useMemo(
    () =>
      (detail?.items ?? []).reduce((total, item) => total + (item.quantity ?? 0), 0),
    [detail]
  );

  const auditEntries = useMemo(() => auditLogs.map(normalizeAuditLog), [auditLogs]);

  // Next step in the dashboard's pipeline, for the one-click advance button.
  const nextStatus = useMemo(() => {
    const index = STATUS_OPTIONS.findIndex(
      (option) => option.toLowerCase() === status.toLowerCase()
    );
    if (index === -1 || index === STATUS_OPTIONS.length - 1) return null;
    return STATUS_OPTIONS[index + 1];
  }, [status]);

  const handleStatusChange = async (next: string) => {
    if (!detail || savingStatus || !next || next === status) return;

    const previous = detail.status;
    setSavingStatus(true);
    // Reflect the new value straight away, then roll back if the PATCH fails.
    setDetail({ ...detail, status: next });
    try {
      await ordersApi.updateStatus(id, next);
      toast.success(`Order #${id} marked as ${next}`);
      // The transition is recorded server-side, so pull the history back in.
      await loadAuditLogs();
    } catch (err) {
      setDetail((current) => (current ? { ...current, status: previous } : current));
      toast.error(errorMessage(err, `Could not update order #${id}`));
    } finally {
      setSavingStatus(false);
    }
  };

  const handleDelete = async () => {
    if (deleting) return;
    setDeleting(true);

    try {
      await ordersApi.remove(id);
      toast.success(`Order #${id} deleted`);
      router.push("/orders");
    } catch (err) {
      toast.error(errorMessage(err, `Could not delete order #${id}`));
      setDeleting(false);
      setConfirmDelete(false);
    }
  };

  if (error) {
    return (
      <div className="min-h-screen bg-slate-50 p-6">
        <header className="animate-fade-in-down flex items-center justify-between py-2">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Order Details</h1>
          </div>
          <HeaderActions />
        </header>
        <div className="rounded-2xl border border-slate-200 bg-white py-24 text-center">
          <AlertTriangle className="mx-auto mb-3 h-8 w-8 text-rose-500" />
          <p className="mx-auto max-w-md px-6 text-slate-600">{error}</p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            <button
              onClick={() => setReloadToken((token) => token + 1)}
              className="press flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition-all hover:border-blue-300 hover:text-blue-600"
            >
              <RefreshCw size={14} /> Retry
            </button>
            <Link
              href="/orders"
              className="press flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition-all hover:border-blue-300 hover:text-blue-600"
            >
              <ArrowLeft size={14} /> Back to all orders
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 p-6">
        <header className="animate-fade-in-down flex items-center justify-between py-2">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Order Details</h1>
          </div>
          <HeaderActions />
        </header>
        <div className="my-5 rounded-2xl border border-slate-200 bg-white p-12 text-center">
          <div className="spinner mx-auto h-8 w-8"></div>
          <p className="mt-4 text-slate-600">Loading order details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      {/* HEADER */}
      <header className="animate-fade-in-down flex items-center justify-between py-2">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Order Details</h1>
          <p className="text-sm text-slate-500">
            Full breakdown of the customer&apos;s order
          </p>
        </div>
        <HeaderActions />
      </header>

      <div className="my-5 flex flex-wrap items-center gap-2">
        <Link
          href="/orders"
          className="press flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition-all hover:border-blue-300 hover:text-blue-600"
        >
          <ArrowLeft size={14} /> Back to Orders
        </Link>
        {order?.trackingNumber && (
          <Link
            href={`/orders/tracking?order=${id}`}
            className="press flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition-all hover:border-blue-300 hover:text-blue-600"
          >
            <Truck size={14} /> Track Shipment
          </Link>
        )}
        <button
          onClick={() => setReloadToken((token) => token + 1)}
          className="press ml-auto flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition-all hover:border-blue-300 hover:text-blue-600"
        >
          <RefreshCw size={14} /> Refresh
        </button>
        <button
          onClick={() => {
            toast.info("Preparing invoice for print…");
            setTimeout(() => window.print(), 400);
          }}
          className="press flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition-all hover:border-blue-300 hover:text-blue-600"
        >
          <Printer size={14} /> Print Invoice
        </button>
      </div>

      {order && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* LEFT SECTION */}
          <div className="space-y-6 lg:col-span-2">
            {/* ORDER HEADER */}
            <div className="animate-fade-in-up rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="font-mono-nums text-lg font-bold text-slate-900">
                      Order #{order.orderId}
                    </h2>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyle(order.status)}`}
                    >
                      {order.status}
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${paymentStyle(order.paymentStatus)}`}
                    >
                      {order.paymentStatus}
                    </span>
                    {order.orderType && (
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                        {order.orderType} shipping
                      </span>
                    )}
                  </div>
                  <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-500">
                    <CalendarClock size={14} /> Placed on {formatDateTime(order.orderDate)}
                  </p>
                </div>

                <label className="text-sm">
                  <span className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Update status
                    {savingStatus && <span className="spinner h-3 w-3" />}
                  </span>
                  <select
                    value={status}
                    disabled={savingStatus}
                    onChange={(e) => handleStatusChange(e.target.value)}
                    className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 outline-none transition-colors focus:border-blue-400 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {STATUS_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                    {!STATUS_OPTIONS.includes(status) && status && (
                      <option value={status}>{status}</option>
                    )}
                  </select>
                </label>
              </div>

              {/* QUICK FACTS */}
              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-100 pt-5 sm:grid-cols-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Items
                  </p>
                  <p className="font-mono-nums mt-1 text-sm font-medium text-slate-800">
                    {itemCount}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Payment method
                  </p>
                  <p className="mt-1 text-sm font-medium text-slate-800">
                    {order.paymentMethod ?? "—"}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Tracking number
                  </p>
                  <p className="font-mono-nums mt-1 text-sm font-medium text-slate-800">
                    {order.trackingNumber ?? "Not shipped yet"}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Total
                  </p>
                  <p className="font-mono-nums mt-1 text-sm font-bold text-slate-900">
                    {money(order.totals?.total ?? order.totalAmount)}
                  </p>
                </div>
              </div>
            </div>

            {/* ORDER MANAGEMENT */}
            <div className="animate-fade-in-up rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-slate-900">Order Management</h3>
                  <p className="text-sm text-slate-500">
                    Move this order through fulfilment, or remove it entirely.
                  </p>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyle(status)}`}
                >
                  {status || "Unknown"}
                </span>
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  onClick={() => nextStatus && handleStatusChange(nextStatus)}
                  disabled={!nextStatus || savingStatus}
                  title={
                    nextStatus
                      ? `Move this order to ${nextStatus}`
                      : "This order is at the end of the pipeline"
                  }
                  className="press flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 disabled:opacity-40"
                >
                  <CheckCircle2 size={16} />
                  {nextStatus ? `Mark as ${nextStatus}` : "Fulfilment complete"}
                </button>
                <button
                  onClick={() => setConfirmDelete(true)}
                  disabled={deleting}
                  className="press flex items-center gap-2 rounded-xl border border-rose-200 px-5 py-2.5 text-sm font-semibold text-rose-600 transition-colors hover:bg-rose-50 disabled:opacity-40"
                >
                  <Trash2 size={16} /> Delete Order
                </button>
              </div>
            </div>

            {/* ORDER ITEMS */}
            <div className="animate-fade-in-up overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center gap-2 border-b border-slate-100 px-6 py-4">
                <Package size={16} className="text-blue-600" />
                <h3 className="font-semibold text-slate-900">Products</h3>
                <span className="ml-auto text-xs text-slate-500">
                  {order.items?.length ?? 0} line item
                  {(order.items?.length ?? 0) === 1 ? "" : "s"}
                </span>
              </div>

              {(order.items ?? []).length === 0 ? (
                <div className="p-6 text-sm text-slate-500">No items on this order.</div>
              ) : (
                <ul>
                  {order.items!.map((item, index) => (
                    <li
                      key={index}
                      className="flex items-center gap-4 border-b border-slate-100 px-6 py-4 last:border-b-0"
                    >
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                        <Image
                          src={item.image ?? "/apple.png"}
                          alt={item.productName ?? "Product"}
                          width={48}
                          height={48}
                          className="h-12 w-12 object-contain"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-medium text-slate-800">
                          {item.productName}
                        </p>
                        <p className="font-mono-nums text-xs text-slate-500">
                          SKU-{item.productId ?? "—"} · {money(item.price)} each
                        </p>
                      </div>
                      <div className="font-mono-nums ml-auto text-sm text-slate-500">
                        × {item.quantity}
                      </div>
                      <div className="font-mono-nums w-24 text-right text-sm font-semibold text-slate-900">
                        {money((item.price ?? 0) * (item.quantity ?? 0))}
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              {/* TOTALS */}
              <div className="space-y-2 border-t border-slate-100 bg-slate-50 px-6 py-5 text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span className="font-mono-nums">{money(order.totals?.subtotal)}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Tax</span>
                  <span className="font-mono-nums">{money(order.totals?.tax)}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Shipping</span>
                  <span className="font-mono-nums">{money(order.totals?.shipping)}</span>
                </div>
                <div className="flex justify-between border-t border-slate-200 pt-3 text-base font-bold text-slate-900">
                  <span>Total Amount</span>
                  <span className="font-mono-nums">
                    {money(order.totals?.total ?? order.totalAmount)}
                  </span>
                </div>
              </div>
            </div>

            {/* TIMELINE */}
            {order.timeline && order.timeline.length > 0 && (
              <div className="animate-fade-in-up rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="mb-5 font-semibold text-slate-900">Order Timeline</h3>
                <ol className="relative space-y-6 border-l border-slate-200 pl-6">
                  {order.timeline.map((step, index) => (
                    <li key={index} className="relative">
                      <span
                        className={`absolute -left-[31px] flex h-5 w-5 items-center justify-center rounded-full ring-4 ring-white ${
                          step.completed ? "bg-blue-600" : "bg-slate-300"
                        }`}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-white" />
                      </span>
                      <p
                        className={`text-sm font-semibold ${
                          step.completed ? "text-slate-900" : "text-slate-400"
                        }`}
                      >
                        {step.status}
                      </p>
                      <p className="text-xs text-slate-500">{step.note}</p>
                      <p className="font-mono-nums text-xs text-slate-400">
                        {formatDateTime(step.date)}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            )}
            {/* AUDIT LOG / HISTORY */}
            <div className="animate-fade-in-up overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center gap-2 border-b border-slate-100 px-6 py-4">
                <History size={16} className="text-blue-600" />
                <h3 className="font-semibold text-slate-900">Audit Log</h3>
                <span className="ml-auto text-xs text-slate-500">
                  {auditEntries.length} {auditEntries.length === 1 ? "entry" : "entries"}
                </span>
              </div>

              {auditError ? (
                <div className="flex flex-wrap items-center gap-3 px-6 py-6 text-sm">
                  <AlertTriangle size={16} className="shrink-0 text-rose-500" />
                  <span className="text-slate-600">{auditError}</span>
                  <button
                    onClick={loadAuditLogs}
                    className="press flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-blue-300 hover:text-blue-600"
                  >
                    <RefreshCw size={12} /> Retry
                  </button>
                </div>
              ) : auditEntries.length === 0 ? (
                <div className="px-6 py-6 text-sm text-slate-500">
                  No history recorded for this order yet.
                </div>
              ) : (
                <ul className="divide-y divide-slate-100">
                  {auditEntries.map((entry, index) => (
                    <li key={index} className="flex gap-3 px-6 py-4">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-blue-500" />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="text-sm font-semibold text-slate-800">
                            {entry.title}
                          </p>
                          <p className="font-mono-nums text-xs text-slate-400">
                            {formatDateTime(entry.at)}
                          </p>
                        </div>
                        {entry.detail && (
                          <p className="mt-0.5 text-xs leading-5 text-slate-500">
                            {entry.detail}
                          </p>
                        )}
                        <p className="mt-1 text-xs text-slate-400">by {entry.actor}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="space-y-6">
            {/* CUSTOMER */}
            <div className="animate-fade-in-up overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-100 px-6 py-4 font-semibold text-slate-900">
                Customer
              </div>
              <div className="p-6">
                {customerError && (
                  <div className="mb-5 flex items-start gap-2 rounded-xl bg-amber-50 px-3 py-2 text-xs text-amber-700">
                    <AlertTriangle size={14} className="mt-0.5 shrink-0" />
                    <span>{customerError}</span>
                  </div>
                )}
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-lg font-bold text-white">
                    {(customer?.fullName ?? "?").charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-slate-900">
                      {customer?.fullName ?? "—"}
                    </p>
                    <p className="text-xs text-slate-500">Customer</p>
                  </div>
                </div>
                <div className="mt-6 space-y-5">
                  <div className="flex gap-3">
                    <Mail size={18} className="mt-0.5 shrink-0 text-slate-400" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                        Email
                      </p>
                      <p className="truncate text-sm text-slate-800">
                        {customer?.email ?? "—"}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Phone size={18} className="mt-0.5 shrink-0 text-slate-400" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                        Phone
                      </p>
                      <p className="text-sm text-slate-800">{customer?.phone ?? "—"}</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <MapPin size={18} className="mt-0.5 shrink-0 text-slate-400" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                        Shipping Address
                      </p>
                      <p className="text-sm leading-5 text-slate-800">
                        {order.shippingAddress ?? customer?.shippingAddress ?? "—"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* PAYMENT */}
            <div className="animate-fade-in-up overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
                <h3 className="font-semibold text-slate-900">Payment</h3>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${paymentStyle(order.paymentStatus)}`}
                >
                  {order.paymentStatus}
                </span>
              </div>
              <div className="space-y-4 p-6 text-sm">
                <div className="flex items-center gap-3">
                  <CreditCard size={18} className="text-slate-400" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Payment Method
                    </p>
                    <p className="text-sm text-slate-800">{order.paymentMethod ?? "—"}</p>
                  </div>
                </div>
                <div className="flex justify-between border-t border-slate-100 pt-4 text-slate-600">
                  <span>Total charged</span>
                  <span className="font-mono-nums font-bold text-slate-900">
                    {money(order.totals?.total ?? order.totalAmount)}
                  </span>
                </div>
              </div>
            </div>

            {/* SHIPPING / TRACKING */}
            <div className="animate-fade-in-up overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-100 px-6 py-4 font-semibold text-slate-900">
                Shipping
              </div>
              <div className="space-y-4 p-6 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">Carrier</span>
                  <span className="text-slate-800">{order.carrier ?? "Not assigned"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Tracking No.</span>
                  <span className="font-mono-nums text-slate-800">
                    {order.trackingNumber ?? "—"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Est. delivery</span>
                  <span className="font-mono-nums text-slate-800">
                    {formatDate(order.estimatedDelivery)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION */}
      {confirmDelete && order && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
          onClick={() => !deleting && setConfirmDelete(false)}
        >
          <div
            className="animate-fade-in-up w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <div>
                <h3 className="font-semibold text-slate-900">Delete this order?</h3>
                <p className="font-mono-nums text-xs text-slate-500">
                  Order #{order.orderId}
                </p>
              </div>
              <button
                onClick={() => setConfirmDelete(false)}
                disabled={deleting}
                className="press rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 disabled:opacity-40"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>
            <div className="space-y-4 p-6">
              <div className="flex items-start gap-3 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">
                <AlertTriangle size={16} className="mt-0.5 shrink-0" />
                <span>
                  This permanently removes the order and its {itemCount} item
                  {itemCount === 1 ? "" : "s"} from the store. It cannot be undone.
                </span>
              </div>

              <div className="flex gap-2 border-t border-slate-100 pt-4">
                <button
                  onClick={() => setConfirmDelete(false)}
                  disabled={deleting}
                  className="press flex-1 rounded-xl border border-slate-200 py-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-50 disabled:opacity-40"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDelete}
                  disabled={deleting}
                  className="press flex flex-1 items-center justify-center gap-2 rounded-xl bg-rose-600 py-2 text-sm font-semibold text-white transition-colors hover:bg-rose-700 disabled:opacity-60"
                >
                  {deleting ? (
                    <>
                      <span className="spinner h-4 w-4" /> Deleting…
                    </>
                  ) : (
                    <>
                      <Trash2 size={16} /> Delete order
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

import OrderDetails from "./ClientPage";

export async function generateStaticParams() {
  return [
    { id: "50231" }, { id: "50230" }, { id: "50229" }, { id: "50228" },
    { id: "50227" }, { id: "50226" }, { id: "50225" }, { id: "50224" },
    { id: "50223" }, { id: "50222" }, { id: "50221" }, { id: "50220" },
    { id: "50219" }, { id: "50218" }, { id: "50217" }, { id: "50216" },
    { id: "50215" }, { id: "50214" }, { id: "50213" }, { id: "50212" },
    { id: "50211" }, { id: "50210" }, { id: "50209" }, { id: "50208" },
  ];
}

export default function Page() {
  return <OrderDetails />;

}
