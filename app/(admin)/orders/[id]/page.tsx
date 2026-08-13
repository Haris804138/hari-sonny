"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import { useEffect, useState } from "react";
import HeaderActions from "@/components/Dashboard/HeaderActions";
import {
  ordersApi,
  type AdminOrderDetail,
  type AdminOrderCustomer,
} from "@/lib/api";

const STATUS_OPTIONS = ["PENDING", "PROCESSING", "SHIPPED", "DELIVERED"];

function statusStyle(status: string) {
  const s = status?.toLowerCase() ?? "";
  if (s.includes("deliver")) return "bg-[#DCFCE7]";
  if (s.includes("ship")) return "bg-[#D8E6F4]";
  if (s.includes("process")) return "bg-[#FDDCAC]";
  return "bg-[#FEF3C7]";
}

export default function OrderDetails() {
  const params = useParams();
  const id = params.id as string;

  const [order, setOrder] = useState<AdminOrderDetail | null>(null);
  const [customer, setCustomer] = useState<AdminOrderCustomer | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState("");
  const [savingStatus, setSavingStatus] = useState(false);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const detail = await ordersApi.get(id);
      setOrder(detail);
      setStatus(detail.status);
      // Customer is a separate endpoint; failure here shouldn't block the page.
      try {
        setCustomer(await ordersApi.customer(id));
      } catch {
        setCustomer(null);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load order");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleStatusChange = async (next: string) => {
    setStatus(next);
    setSavingStatus(true);
    try {
      await ordersApi.updateStatus(id, next);
      setOrder((prev) => (prev ? { ...prev, status: next } : prev));
    } catch (err) {
      console.error("Failed to update status", err);
    } finally {
      setSavingStatus(false);
    }
  };

  return (
    <div className="p-4 bg-gray-50 min-h-screen">
      {/* HEADER */}
      <header className=" px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#161A21]">Orders</h1>
          <p className="text-sm text-gray-500">Business performance overview</p>
        </div>
        <HeaderActions />
      </header>

      {loading ? (
        <div className="py-24 text-center text-gray-500">Loading order…</div>
      ) : error ? (
        <div className="py-24 text-center text-red-500">{error}</div>
      ) : !order ? (
        <div className="py-24 text-center text-gray-500">Order not found.</div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-5">
          {/* LEFT SECTION */}
          <div className="lg:col-span-2 space-y-6">
            {/* ORDER HEADER */}
            <div className="bg-white p-6 rounded-xl border border-[#D3DCE3]">
              <div className="flex justify-between items-center">
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="font-semibold text-lg text-[#161A21]">
                      Order #{order.orderId}
                    </h2>
                    <span className={`px-3 py-1 text-xs rounded-full text-[#161A21] ${statusStyle(order.status)}`}>
                      {order.status}
                    </span>
                    {order.paymentStatus && (
                      <span className="px-3 py-1 text-xs rounded-full bg-[#DCFCE7] text-[#161A21]">
                        {order.paymentStatus}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-500 mt-1">
                    Placed on {order.orderDate ? new Date(order.orderDate).toLocaleString() : "—"}
                  </p>
                </div>

                <select
                  value={status}
                  onChange={(e) => void handleStatusChange(e.target.value)}
                  disabled={savingStatus}
                  className="border border-[#536680] text-gray-600 px-4 py-2 rounded-lg text-sm disabled:opacity-60"
                >
                  {STATUS_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt.charAt(0) + opt.slice(1).toLowerCase()}
                    </option>
                  ))}
                  {!STATUS_OPTIONS.includes(status) && status && (
                    <option value={status}>{status}</option>
                  )}
                </select>
              </div>
            </div>

            {/* ORDER ITEMS */}
            <div>
              <h3 className="font-semibold py-[15px] bg-white border border-[#D3DCE3] p-4 text-[#161A21] rounded-t-lg">
                Order Items
              </h3>
              {(order.items ?? []).length === 0 ? (
                <div className="bg-white border border-[#D3DCE3] p-4 text-sm text-gray-500">
                  No items on this order.
                </div>
              ) : (
                order.items!.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center bg-white border border-[#D3DCE3] p-4 gap-4"
                  >
                    <Image src="/apple.png" alt="item" width={60} height={60} />
                    <div>
                      <p className="font-medium text-[#161A21]">{item.productName}</p>
                    </div>
                    <div className="ml-auto text-sm mr-10 text-[#161A21]">x{item.quantity}</div>
                    <div className="text-sm text-[#161A21]">${item.price?.toFixed(2)}</div>
                  </div>
                ))
              )}
            </div>

            {/* TOTAL */}
            <div className="mt-6 text-sm space-y-2 text-right text-[#161A21]">
              <p>Subtotal ${order.totals?.subtotal?.toFixed(2) ?? "0.00"}</p>
              <p>Tax ${order.totals?.tax?.toFixed(2) ?? "0.00"}</p>
              <p>Shipping ${order.totals?.shipping?.toFixed(2) ?? "0.00"}</p>
              <div className="inline-block border-t border-gray-400 pt-2 mt-2">
                <p className="font-semibold text-lg">
                  Total ${(order.totals?.total ?? order.totalAmount)?.toFixed(2) ?? "0.00"}
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE - CUSTOMER */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl border border-[#D3DCE3] overflow-hidden">
              <div className="px-6 py-4 border-b border-[#D3DCE3] text-left font-semibold">
                Customer Details
              </div>
              <div className="p-6 text-center">
                <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto"></div>
                <h3 className="mt-4 text-lg font-semibold text-[#161A21]">
                  {customer?.fullName ?? "—"}
                </h3>

                <div className="border-t border-[#D3DCE3] my-6"></div>

                <div className="space-y-6 text-left">
                  <div className="flex gap-3 items-start">
                    <Image src="/email.png" alt="email icon" width={20} height={20} />
                    <div>
                      <p className="text-sm text-[#536680]">Email</p>
                      <p className="text-sm text-black">{customer?.email ?? "—"}</p>
                    </div>
                  </div>
                  <div className="flex gap-3 items-start">
                    <Image src="/phone.png" alt="phone icon" width={20} height={20} />
                    <div>
                      <p className="text-sm text-[#536680]">Phone Number</p>
                      <p className="text-sm text-black">{customer?.phone ?? "—"}</p>
                    </div>
                  </div>
                  <div className="flex gap-3 items-start">
                    <Image src="/shipping.png" alt="shipping icon" width={20} height={20} />
                    <div>
                      <p className="text-sm text-[#536680]">Shipping Address</p>
                      <p className="text-sm text-black leading-5">
                        {customer?.shippingAddress ?? "—"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* PAYMENT */}
            <div className="bg-white rounded-xl border border-[#D3DCE3] overflow-hidden">
              <div className="flex items-center justify-between px-6 py-4 border-b border-[#D3DCE3]">
                <h3 className="font-semibold text-[#161A21]">Payment</h3>
                <span className="bg-[#DCFCE7] text-[#1F9254] text-xs px-4 py-1 rounded-full">
                  {order.paymentStatus ?? "—"}
                </span>
              </div>
              <div className="p-6">
                <p className="text-sm text-[#536680] mb-4">
                  Total charged: <span className="text-black">${order.totalAmount?.toFixed(2)}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
