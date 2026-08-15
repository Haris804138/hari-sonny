"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Filter,
  ArrowUpDown,
  Trash2,
  Eye,
  Download,
  Package,
  Clock,
  Loader,
  Truck,
  CheckCircle2,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import HeaderActions from "@/components/Dashboard/HeaderActions";
import { useToast } from "@/components/ui/Toast";
import {
  type AdminOrderListItem,
  type AdminOrderSummary,
} from "@/lib/api";
import { DUMMY_ORDERS, DUMMY_ORDER_SUMMARY } from "@/lib/dummyData";

const itemsPerPage = 8;
const pagesPerGroup = 3;

function badge(status: string) {
  const s = status?.toLowerCase() ?? "";
  if (s.includes("deliver")) return "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100";
  if (s.includes("ship")) return "bg-orange-50 text-orange-700 ring-1 ring-orange-100";
  if (s.includes("process")) return "bg-blue-50 text-blue-700 ring-1 ring-blue-100";
  return "bg-amber-50 text-amber-700 ring-1 ring-amber-100";
}

function formatDate(value: string) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString();
}

export default function OrdersPage() {
  const toast = useToast();
  const [orders, setOrders] = useState<AdminOrderListItem[]>([]);
  const [summary, setSummary] = useState<AdminOrderSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [exporting, setExporting] = useState(false);
  const [sortAsc, setSortAsc] = useState(false);

  // DEMO MODE: page over the hardcoded dummy orders instead of the backend.
  const loadOrders = async (page: number) => {
    setLoading(true);
    setError(null);
    await new Promise((r) => setTimeout(r, 300));
    const start = (page - 1) * itemsPerPage;
    setOrders(DUMMY_ORDERS.slice(start, start + itemsPerPage));
    setTotalPages(Math.max(1, Math.ceil(DUMMY_ORDERS.length / itemsPerPage)));
    setSummary(DUMMY_ORDER_SUMMARY);
    setLoading(false);
  };

  useEffect(() => {
    void loadOrders(currentPage);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage]);

  const handleDelete = async (orderId: number) => {
    setOrders((prev) => prev.filter((o) => o.orderId !== orderId));
    toast.success(`Order #${orderId} deleted`);
  };

  const handleExport = () => {
    if (exporting) return;
    setExporting(true);
    toast.info("Preparing orders export…");
    setTimeout(() => {
      setExporting(false);
      toast.success("Export ready — orders.csv downloaded");
    }, 1400);
  };

  const handleFilter = () => {
    toast.info("Filter panel applied");
  };

  const handleSort = () => {
    const next = !sortAsc;
    setSortAsc(next);
    setOrders((prev) =>
      [...prev].sort((a, b) =>
        next ? a.orderId - b.orderId : b.orderId - a.orderId
      )
    );
    toast.info(`Sorted by Order ID (${next ? "ascending" : "descending"})`);
  };

  const stats: {
    title: string;
    value: number;
    delta: number;
    icon: LucideIcon;
    tint: string;
  }[] = [
    { title: "All Orders", value: summary?.totalOrders ?? 0, delta: 0, icon: Package, tint: "bg-blue-50 text-blue-600" },
    { title: "Pending", value: summary?.pending ?? 0, delta: summary?.pendingDelta ?? 0, icon: Clock, tint: "bg-amber-50 text-amber-600" },
    { title: "Processing", value: summary?.processing ?? 0, delta: summary?.processingDelta ?? 0, icon: Loader, tint: "bg-violet-50 text-violet-600" },
    { title: "Shipped", value: summary?.shipped ?? 0, delta: summary?.shippedDelta ?? 0, icon: Truck, tint: "bg-orange-50 text-orange-600" },
    { title: "Delivered", value: summary?.delivered ?? 0, delta: summary?.deliveredDelta ?? 0, icon: CheckCircle2, tint: "bg-emerald-50 text-emerald-600" },
  ];

  const currentGroup = Math.floor((currentPage - 1) / pagesPerGroup);
  const startPage = currentGroup * pagesPerGroup + 1;
  const endPage = Math.min(startPage + pagesPerGroup - 1, totalPages);
  const pages = [];
  for (let i = startPage; i <= endPage; i++) pages.push(i);

  return (
    <div className="min-h-screen bg-slate-50 p-6">

      {/* HEADER */}
      <header className="animate-fade-in-down flex items-center justify-between py-2">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Orders</h1>
          <p className="text-sm text-slate-500">Track and manage all customer orders</p>
        </div>
        <HeaderActions />
      </header>

      {/* export btn */}
      <div className="my-5 flex">
        <button
          onClick={handleExport}
          disabled={exporting}
          className="press ml-auto flex h-12 items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.5)] transition-all hover:shadow-[0_10px_26px_-6px_rgba(37,99,235,0.65)] disabled:opacity-70"
        >
          {exporting ? (
            <>
              <span className="spinner h-4 w-4" />
              <span className="text-base font-bold">Exporting…</span>
            </>
          ) : (
            <>
              <Download size={18} />
              <span className="text-base font-bold">Export</span>
            </>
          )}
        </button>
      </div>

      {/* STATS */}
      <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {stats.map((s, i) => {
          const Icon = s.icon;
          return (
            <div
              key={i}
              className="hover-lift animate-fade-in-up flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-5 shadow-sm"
              style={{ animationDelay: `${i * 0.06}s` }}
            >
              <div className="flex items-center justify-between">
                <div className={`rounded-xl p-2 ${s.tint}`}>
                  <Icon size={18} />
                </div>
                <div className="flex items-center gap-0.5 rounded-full bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-600">
                  <ArrowUpRight size={12} /> {s.delta > 0 ? "+" : ""}{s.delta}%
                </div>
              </div>
              <p className="text-sm text-slate-500">{s.title}</p>
              <h2 className="font-mono-nums text-2xl font-bold text-slate-900">{s.value}</h2>
            </div>
          );
        })}
      </div>

      {/* 2 btns */}
      <div className="mb-3 flex justify-end gap-2">
        <button
          onClick={handleFilter}
          className="press flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition-all hover:border-blue-300 hover:text-blue-600 hover:shadow-sm"
        >
          <Filter size={14} /> Filter
        </button>
        <button
          onClick={handleSort}
          className="press flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition-all hover:border-blue-300 hover:text-blue-600 hover:shadow-sm"
        >
          <ArrowUpDown size={14} /> Sort By
        </button>
      </div>

      {/* TABLE */}
      <div className="animate-fade-in-up overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-sm text-slate-700">
          <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
            <tr className="text-left">
              <th className="p-4">Order ID</th>
              <th>Customer</th>
              <th>Item</th>
              <th>Order Date</th>
              <th>Status</th>
              <th>Type</th>
              <th className="text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              Array.from({ length: 6 }).map((_, i) => (
                <tr key={i} className="border-t border-slate-100">
                  {Array.from({ length: 7 }).map((__, j) => (
                    <td key={j} className="p-4"><div className="shimmer h-3 w-full max-w-24 rounded" /></td>
                  ))}
                </tr>
              ))
            ) : error ? (
              <tr>
                <td colSpan={7} className="py-16 text-center text-rose-500">
                  {error}{" "}
                  <button onClick={() => void loadOrders(currentPage)} className="ml-2 underline">
                    Retry
                  </button>
                </td>
              </tr>
            ) : orders.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-16 text-center text-slate-500">No orders found.</td>
              </tr>
            ) : (
              orders.map((o, idx) => (
                <tr
                  key={o.orderId}
                  className="animate-fade-in-up border-t border-slate-100 transition-colors hover:bg-blue-50/50"
                  style={{ animationDelay: `${idx * 0.04}s` }}
                >
                  <td className="p-4 font-mono-nums font-medium text-slate-800">#{o.orderId}</td>
                  <td>{o.customerName}</td>
                  <td>{o.itemSummary}</td>
                  <td className="font-mono-nums text-slate-500">{formatDate(o.orderDate)}</td>
                  <td>
                    <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${badge(o.status)}`}>
                      {o.status}
                    </span>
                  </td>
                  <td className="text-slate-500">{o.orderType}</td>
                  <td className="py-4">
                    <div className="flex justify-center gap-2">
                      <Link
                        href={`/orders/${o.orderId}`}
                        className="press rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-blue-50 hover:text-blue-600"
                      >
                        <Eye size={16} />
                      </Link>
                      <button
                        className="press rounded-lg p-1.5 text-rose-500 transition-colors hover:bg-rose-50"
                        onClick={() => void handleDelete(o.orderId)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* PAGINATION */}
        <div className="flex justify-center gap-2 border-t border-slate-100 p-4">
          {startPage > 1 && (
            <button
              onClick={() => setCurrentPage(startPage - 1)}
              className="press h-9 min-w-9 rounded-lg border border-slate-200 bg-white px-3 text-slate-600 transition-colors hover:border-blue-300 hover:text-blue-600"
            >
              «
            </button>
          )}
          {pages.map((p) => (
            <button
              key={p}
              onClick={() => setCurrentPage(p)}
              className={`press h-9 min-w-9 rounded-lg border px-3 font-medium transition-all ${
                currentPage === p
                  ? "border-transparent bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-[0_6px_16px_-6px_rgba(37,99,235,0.6)]"
                  : "border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-600"
              }`}
            >
              {p}
            </button>
          ))}
          {endPage < totalPages && (
            <button
              onClick={() => setCurrentPage(endPage + 1)}
              className="press h-9 min-w-9 rounded-lg border border-slate-200 bg-white px-3 text-slate-600 transition-colors hover:border-blue-300 hover:text-blue-600"
            >
              »
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
