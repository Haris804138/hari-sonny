"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  CalendarClock,
  CheckCircle2,
  CreditCard,
  Mail,
  MapPin,
  Package,
  Phone,
  Printer,
  RotateCcw,
  SplitSquareHorizontal,
  Truck,
  X,
} from "lucide-react";
import HeaderActions from "@/components/Dashboard/HeaderActions";
import { useToast } from "@/components/ui/Toast";
import { ordersApi, type AdminOrderCustomer, type AdminOrderDetail } from "@/lib/api";
import {
  getDummyTracking,
  type OrderTracking,
} from "@/lib/dummyData";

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

export default function OrderDetails() {
  const params = useParams();
  const id = params.id as string;
  const toast = useToast();

  const [loading, setLoading] = useState(true);
  const [detail, setDetail] = useState<AdminOrderDetail | null>(null);
  const [customer, setCustomer] = useState<AdminOrderCustomer | null>(null);

  // Local state for optimistic status updates.
  const [statusEdit, setStatusEdit] = useState<{ id: string; status: string } | null>(
    null
  );
  // Partial-accept dialog: units accepted per line item, keyed by item index.
  const [partialOpen, setPartialOpen] = useState(false);
  const [acceptedQty, setAcceptedQty] = useState<Record<number, number>>({});

  const tracking: OrderTracking | null = useMemo(() => getDummyTracking(id), [id]);

  const fetchOrder = async () => {
    setLoading(true);
    try {
      const [orderRes, customerRes] = await Promise.all([
        ordersApi.get(Number(id)),
        ordersApi.customer(Number(id)),
      ]);
      setDetail(orderRes);
      setCustomer(customerRes);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to load order details");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const status = statusEdit?.id === id ? statusEdit.status : detail?.status ?? "";
  const order = detail ? { ...detail, status } : null;

  const handleStatusChange = async (next: string) => {
    try {
      await ordersApi.updateStatus(Number(id), next);
      setStatusEdit({ id, status: next });
      toast.success(`Order #${id} marked as ${next}`);
      fetchOrder();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to update order status");
    }
  };

  const itemCount = (order?.items ?? []).reduce(
    (sum, item) => sum + (item.quantity ?? 0),
    0
  );

  // Whether the order is still in an actionable state (not already resolved).
  const isResolved = ["Accepted", "Partially Accepted", "Returned"].includes(status);

  // Accept the whole order → moves it into fulfilment.
  const handleAccept = async () => {
    try {
      await ordersApi.updateStatus(Number(id), "Accepted");
      setStatusEdit({ id, status: "Accepted" });
      toast.success(`Order #${id} accepted — moved to fulfilment`);
      fetchOrder();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to accept order");
    }
  };

  // Return the whole order → refund + restock.
  const handleReturn = async () => {
    try {
      await ordersApi.updateStatus(Number(id), "Returned");
      setStatusEdit({ id, status: "Returned" });
      toast.warning(`Order #${id} marked as returned — refund will be issued`);
      fetchOrder();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to return order");
    }
  };

  // Open the partial-accept dialog with every unit pre-selected.
  const openPartial = () => {
    const seed: Record<number, number> = {};
    (order?.items ?? []).forEach((item, index) => {
      seed[index] = item.quantity ?? 0;
    });
    setAcceptedQty(seed);
    setPartialOpen(true);
  };

  const acceptedTotal = Object.values(acceptedQty).reduce((sum, n) => sum + n, 0);

  const confirmPartial = async () => {
    if (acceptedTotal <= 0) {
      toast.error("Select at least one item to accept");
      return;
    }
    // Accepting every unit is really a full acceptance.
    if (acceptedTotal >= itemCount) {
      handleAccept();
    } else {
      try {
        await ordersApi.updateStatus(Number(id), "Partially Accepted");
        setStatusEdit({ id, status: "Partially Accepted" });
        toast.warning(
          `Order #${id} partially accepted — ${acceptedTotal} of ${itemCount} items approved`
        );
        fetchOrder();
      } catch (error) {
        toast.error(error instanceof Error ? error.message : "Failed to partially accept order");
      }
    }
    setPartialOpen(false);
  };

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
        {tracking && (
          <Link
            href={`/orders/tracking?order=${id}`}
            className="press flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition-all hover:border-blue-300 hover:text-blue-600"
          >
            <Truck size={14} /> Track Shipment
          </Link>
        )}
        <button
          onClick={() => {
            toast.info("Preparing invoice for print…");
            setTimeout(() => window.print(), 400);
          }}
          className="press ml-auto flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition-all hover:border-blue-300 hover:text-blue-600"
        >
          <Printer size={14} /> Print Invoice
        </button>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-slate-200 bg-white py-24 text-center">
          <p className="text-slate-600">Loading Order #{id}...</p>
        </div>
      ) : !order ? (
        <div className="rounded-2xl border border-slate-200 bg-white py-24 text-center">
          <p className="text-slate-600">Order #{id} was not found.</p>
          <Link href="/orders" className="mt-2 inline-block text-sm text-blue-600 underline">
            Back to all orders
          </Link>
        </div>
      ) : (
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
                  <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Update status
                  </span>
                  <select
                    value={status}
                    onChange={(e) => handleStatusChange(e.target.value)}
                    className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 outline-none transition-colors focus:border-blue-400"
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
                    Accept, partially accept, or return this order.
                  </p>
                </div>
                {isResolved && (
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyle(status)}`}
                  >
                    {status}
                  </span>
                )}
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  onClick={handleAccept}
                  disabled={status === "Accepted"}
                  className="press flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 disabled:opacity-40"
                >
                  <CheckCircle2 size={16} /> Accept Order
                </button>
                <button
                  onClick={openPartial}
                  disabled={itemCount < 2}
                  title={itemCount < 2 ? "Needs more than one item to partially accept" : undefined}
                  className="press flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-violet-700 disabled:opacity-40"
                >
                  <SplitSquareHorizontal size={16} /> Partially Accept
                </button>
                <button
                  onClick={handleReturn}
                  disabled={status === "Returned"}
                  className="press flex items-center gap-2 rounded-xl border border-rose-200 px-5 py-2.5 text-sm font-semibold text-rose-600 transition-colors hover:bg-rose-50 disabled:opacity-40"
                >
                  <RotateCcw size={16} /> Return Order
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
          </div>

          {/* RIGHT SIDE */}
          <div className="space-y-6">
            {/* CUSTOMER */}
            <div className="animate-fade-in-up overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-100 px-6 py-4 font-semibold text-slate-900">
                Customer
              </div>
              <div className="p-6">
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

      {/* PARTIAL ACCEPT MODAL */}
      {partialOpen && order && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
          onClick={() => setPartialOpen(false)}
        >
          <div
            className="animate-fade-in-up w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <div>
                <h3 className="font-semibold text-slate-900">Partially accept order</h3>
                <p className="font-mono-nums text-xs text-slate-500">Order #{order.orderId}</p>
              </div>
              <button
                onClick={() => setPartialOpen(false)}
                className="press rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4 p-6">
              <p className="text-sm text-slate-600">
                Choose how many units of each item to accept. Unaccepted units are treated as
                returned.
              </p>

              <ul className="space-y-3">
                {(order.items ?? []).map((item, index) => {
                  const max = item.quantity ?? 0;
                  const value = acceptedQty[index] ?? 0;
                  return (
                    <li key={index} className="flex items-center gap-3">
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-slate-800">
                          {item.productName}
                        </p>
                        <p className="font-mono-nums text-xs text-slate-500">
                          {value} of {max} accepted
                        </p>
                      </div>
                      <input
                        type="number"
                        min={0}
                        max={max}
                        value={value}
                        onChange={(e) => {
                          const n = Number(e.target.value);
                          if (Number.isNaN(n)) return;
                          setAcceptedQty((prev) => ({
                            ...prev,
                            [index]: Math.min(Math.max(0, n), max),
                          }));
                        }}
                        className="font-mono-nums h-10 w-20 rounded-lg border border-slate-200 text-center text-sm text-slate-800 outline-none focus:border-blue-400"
                      />
                    </li>
                  );
                })}
              </ul>

              <div className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 text-sm">
                <span className="text-slate-500">Accepting</span>
                <span className="font-mono-nums font-bold text-slate-900">
                  {acceptedTotal} of {itemCount} items
                </span>
              </div>

              <div className="flex gap-2 border-t border-slate-100 pt-4">
                <button
                  onClick={() => setPartialOpen(false)}
                  className="press flex-1 rounded-xl border border-slate-200 py-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmPartial}
                  className="press flex-1 rounded-xl bg-violet-600 py-2 text-sm font-semibold text-white transition-colors hover:bg-violet-700"
                >
                  Confirm
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
