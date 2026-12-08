"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import HeaderActions from "@/components/Dashboard/HeaderActions";
import { ordersApi, type AdminOrderListItem, type AdminOrderSummary } from "@/lib/api";

export default function OrdersPage() {
  const [orders, setOrders] = useState<AdminOrderListItem[]>([]);
  const [summary, setSummary] = useState<AdminOrderSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    const load = async () => {
      try {
        const [orderPage, summaryData] = await Promise.all([
          ordersApi.list({ page: 0, limit: 20 }),
          ordersApi.summary(),
        ]);

        if (!active) return;
        setOrders(Array.isArray(orderPage) ? orderPage : orderPage.content ?? []);
        setSummary(summaryData);
      } catch (err) {
        if (!active) return;
        setError(err instanceof Error ? err.message : "Unable to load orders.");
      } finally {
        if (active) setLoading(false);
      }
    };

    void load();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 p-6 text-slate-800">
      <HeaderActions />

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-blue-600">Orders</p>
            <h1 className="mt-2 text-2xl font-bold">Recent orders</h1>
          </div>
          <div className="rounded-xl bg-blue-50 px-3 py-2 text-sm font-medium text-blue-700">
            {summary?.totalOrders ?? "—"} total
          </div>
        </div>

        {loading ? (
          <div className="py-12 text-center text-sm text-slate-500">Loading orders…</div>
        ) : error ? (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-slate-200">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-slate-100 text-slate-700">
                <tr>
                  <th className="px-4 py-3 font-semibold">Order</th>
                  <th className="px-4 py-3 font-semibold">Customer</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Date</th>
                  <th className="px-4 py-3 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.orderId} className="border-t border-slate-200">
                    <td className="px-4 py-3 font-medium text-slate-800">#{order.orderId}</td>
                    <td className="px-4 py-3 text-slate-600">{order.customerName}</td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                        {order.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-600">{order.orderDate}</td>
                    <td className="px-4 py-3">
                      <Link href={`/orders/${order.orderId}`} className="text-blue-600 hover:underline">
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
