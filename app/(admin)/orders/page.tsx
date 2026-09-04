"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, useRef } from "react";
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
  Search,
  Check,
  RotateCcw,
  MapPin,
  type LucideIcon,
} from "lucide-react";
import HeaderActions from "@/components/Dashboard/HeaderActions";
import { useToast } from "@/components/ui/Toast";
import { ApiError, ordersApi, type AdminOrderListItem, type AdminOrderSummary } from "@/lib/api";

const itemsPerPage = 8;
const pagesPerGroup = 3;

const STATUS_FILTERS = ["All", "Pending", "Processing", "Shipped", "Delivered"] as const;
const TYPE_FILTERS = ["All", "Standard", "Express"] as const;

type SortKey = "date-desc" | "date-asc" | "id-desc" | "id-asc" | "customer-asc";

const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: "date-desc", label: "Newest first" },
  { key: "date-asc", label: "Oldest first" },
  { key: "id-desc", label: "Order ID (high → low)" },
  { key: "id-asc", label: "Order ID (low → high)" },
  { key: "customer-asc", label: "Customer (A → Z)" },
];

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
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "2-digit" });
}

export default function OrdersPage() {
  const toast = useToast();
  const [allOrders, setAllOrders] = useState<AdminOrderListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalElements, setTotalElements] = useState(0);
  const [exporting, setExporting] = useState(false);
  const [totalOrders, setTotalOrders] = useState(0);
  const [serverTotalPages, setServerTotalPages] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [deletingOrderId, setDeletingOrderId] = useState<number | null>(null);
  const [summaryFromApi, setSummaryFromApi] = useState<AdminOrderSummary | null>(null);
  const pollIntervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (pollIntervalRef.current) clearInterval(pollIntervalRef.current);
    };
  }, []);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [typeFilter, setTypeFilter] = useState<string>("All");
  const [sortKey, setSortKey] = useState<SortKey>("date-desc");
  const [openMenu, setOpenMenu] = useState<"filter" | "sort" | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    const [sortBy, sortOrder] = sortKey.split("-");
    void Promise.all([
      ordersApi.list({
        page: currentPage,
        limit: itemsPerPage,
        search: search.trim() || undefined,
        status: statusFilter === "All" ? undefined : statusFilter,
        orderType: typeFilter === "All" ? undefined : typeFilter,
        sortBy,
        sortOrder,
      }),
      ordersApi.summary(),
    ]).then(([response, summaryResponse]) => {
      if (cancelled) return;
      const content = Array.isArray(response) ? response : response.content || [];
      setAllOrders(content);
      const totalElems = Array.isArray(response) ? content.length : response.totalElements || content.length;
      const totalPgs = Array.isArray(response) ? Math.max(1, Math.ceil(content.length / itemsPerPage)) : response.totalPages || 1;
      setTotalElements(totalElems);
      setTotalOrders(totalElems);
      setServerTotalPages(totalPgs);
      setTotalPages(totalPgs);
      setSummaryFromApi(summaryResponse);
    }).catch((err: unknown) => {
      if (!cancelled) setError(err instanceof ApiError ? err.message : err instanceof Error ? err.message : "Unable to load orders");
    }).finally(() => {
      if (!cancelled) setLoading(false);
    });
    return () => { cancelled = true; };
  }, [currentPage, search, statusFilter, typeFilter, sortKey]);

  const summary: AdminOrderSummary = useMemo(() => {
    const count = (status: string) =>
      allOrders.filter((o) => o.status === status).length;
    return summaryFromApi ?? {
      totalOrders,
      pending: count("Pending"),
      processing: count("Processing"),
      shipped: count("Shipped"),
      delivered: count("Delivered"),
      pendingDelta: 0,
      processingDelta: 0,
      shippedDelta: 0,
      deliveredDelta: 0,
    };
  }, [allOrders, summaryFromApi, totalOrders]);

  const visibleOrders = useMemo(() => {
    const query = search.trim().toLowerCase();
    const filtered = allOrders.filter((o) => {
      const matchesSearch =
        !query ||
        String(o.orderId).includes(query) ||
        o.customerName.toLowerCase().includes(query) ||
        o.itemSummary.toLowerCase().includes(query);
      const matchesStatus = statusFilter === "All" || o.status === statusFilter;
      const matchesType = typeFilter === "All" || o.orderType === typeFilter;
      return matchesSearch && matchesStatus && matchesType;
    });

    return [...filtered].sort((a, b) => {
      switch (sortKey) {
        case "date-asc":
          return new Date(a.orderDate).getTime() - new Date(b.orderDate).getTime();
        case "id-asc":
          return a.orderId - b.orderId;
        case "id-desc":
          return b.orderId - a.orderId;
        case "customer-asc":
          return a.customerName.localeCompare(b.customerName);
        default:
          return new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime();
      }
    });
  }, [allOrders, search, statusFilter, typeFilter, sortKey]);

  const page = Math.min(currentPage, totalPages);
  const pageOrders = visibleOrders;

  const handleDelete = async (orderId: number) => {
    if (deletingOrderId !== null) return;
    setDeletingOrderId(orderId);
    try {
      await ordersApi.remove(orderId);
      setAllOrders((prev) => prev.filter((o) => o.orderId !== orderId));
      toast.success(`Order #${orderId} deleted`);
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : err instanceof Error ? err.message : "Unable to delete order");
    } finally {
      setDeletingOrderId(null);
    }
  };

  const handleExport = async () => {
    if (exporting) return;
    setExporting(true);
    toast.info("Preparing orders export…");

    try {
      const jobId = await ordersApi.export();
      
      pollIntervalRef.current = setInterval(async () => {
        try {
          const status = await ordersApi.exportStatus(jobId);
          
          if (status === "COMPLETED") {
            if (pollIntervalRef.current) clearInterval(pollIntervalRef.current);
            toast.info("Export completed, downloading...");
            
            const csvData = await ordersApi.exportDownload(jobId);
            const url = URL.createObjectURL(new Blob([csvData], { type: "text/csv;charset=utf-8;" }));
            const link = document.createElement("a");
            link.href = url;
            link.download = "orders.csv";
            link.click();
            URL.revokeObjectURL(url);
            
            setExporting(false);
            toast.success("Export ready — orders downloaded");
          } else if (status === "FAILED") {
            if (pollIntervalRef.current) clearInterval(pollIntervalRef.current);
            setExporting(false);
            toast.error("Export job failed on the server.");
          }
        } catch (error) {
          if (pollIntervalRef.current) clearInterval(pollIntervalRef.current);
          setExporting(false);
          toast.error(error instanceof Error ? error.message : "Error checking export status");
        }
      }, 2000);
    } catch (error) {
      setExporting(false);
      toast.error(error instanceof Error ? error.message : "Failed to start export job");
    }
  };

  const handleSearch = (value: string) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const applyStatusFilter = (value: string) => {
    setStatusFilter(value);
    setCurrentPage(1);
    setOpenMenu(null);
    toast.info(value === "All" ? "Showing all statuses" : `Filtered by status: ${value}`);
  };

  const applyTypeFilter = (value: string) => {
    setTypeFilter(value);
    setCurrentPage(1);
    setOpenMenu(null);
    toast.info(value === "All" ? "Showing all order types" : `Filtered by type: ${value}`);
  };

  const clearFilters = () => {
    setStatusFilter("All");
    setTypeFilter("All");
    setSearch("");
    setCurrentPage(1);
    setOpenMenu(null);
    toast.success("Filters cleared");
  };

  const applySort = (option: { key: SortKey; label: string }) => {
    setSortKey(option.key);
    setCurrentPage(1);
    setOpenMenu(null);
    toast.info(`Sorted by ${option.label.toLowerCase()}`);
  };

  const activeFilterCount =
    (statusFilter !== "All" ? 1 : 0) + (typeFilter !== "All" ? 1 : 0);

  const stats: {
    title: string;
    value: number;
    delta: number;
    icon: LucideIcon;
    tint: string;
    status?: string;
  }[] = [
    { title: "All Orders", value: summary.totalOrders, delta: 0, icon: Package, tint: "bg-blue-50 text-blue-600", status: "All" },
    { title: "Pending", value: summary.pending, delta: summary.pendingDelta, icon: Clock, tint: "bg-amber-50 text-amber-600", status: "Pending" },
    { title: "Processing", value: summary.processing, delta: summary.processingDelta, icon: Loader, tint: "bg-violet-50 text-violet-600", status: "Processing" },
    { title: "Shipped", value: summary.shipped, delta: summary.shippedDelta, icon: Truck, tint: "bg-orange-50 text-orange-600", status: "Shipped" },
    { title: "Delivered", value: summary.delivered, delta: summary.deliveredDelta, icon: CheckCircle2, tint: "bg-emerald-50 text-emerald-600", status: "Delivered" },
  ];

  const currentGroup = Math.floor((page - 1) / pagesPerGroup);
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

      {/* SUB-NAV + EXPORT */}
      <div className="my-5 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm">
            All Orders
          </span>
          <Link
            href="/orders/returns"
            className="press flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition-all hover:border-blue-300 hover:text-blue-600"
          >
            <RotateCcw size={14} /> Returns
          </Link>
          <Link
            href="/orders/tracking"
            className="press flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition-all hover:border-blue-300 hover:text-blue-600"
          >
            <MapPin size={14} /> Order Tracking
          </Link>
        </div>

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
          const active = statusFilter === s.status;
          return (
            <button
              key={i}
              type="button"
              onClick={() => applyStatusFilter(s.status ?? "All")}
              className={`hover-lift animate-fade-in-up flex flex-col gap-3 rounded-2xl border bg-white px-4 py-5 text-left shadow-sm transition-colors ${
                active ? "border-blue-400 ring-1 ring-blue-200" : "border-slate-200"
              }`}
              style={{ animationDelay: `${i * 0.06}s` }}
            >
              <div className="flex items-center justify-between">
                <div className={`rounded-xl p-2 ${s.tint}`}>
                  <Icon size={18} />
                </div>
                {s.delta !== 0 && (
                  <div
                    className={`flex items-center gap-0.5 rounded-full px-2 py-1 text-xs font-semibold ${
                      s.delta > 0 ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
                    }`}
                  >
                    <ArrowUpRight size={12} className={s.delta > 0 ? "" : "rotate-90"} />
                    {s.delta > 0 ? "+" : ""}
                    {s.delta}%
                  </div>
                )}
              </div>
              <p className="text-sm text-slate-500">{s.title}</p>
              <h2 className="font-mono-nums text-2xl font-bold text-slate-900">{s.value}</h2>
            </button>
          );
        })}
      </div>

      {/* SEARCH + FILTER + SORT */}
      <div className="mb-3 flex flex-wrap items-center justify-end gap-2">
        <div className="relative mr-auto w-full max-w-xs">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search order ID, customer, item…"
            className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-700 outline-none transition-colors placeholder:text-slate-400 focus:border-blue-400"
          />
        </div>

        {/* FILTER */}
        <div className="relative">
          <button
            onClick={() => setOpenMenu(openMenu === "filter" ? null : "filter")}
            className="press flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition-all hover:border-blue-300 hover:text-blue-600 hover:shadow-sm"
          >
            <Filter size={14} /> Filter
            {activeFilterCount > 0 && (
              <span className="rounded-full bg-blue-600 px-1.5 text-[11px] font-bold text-white">
                {activeFilterCount}
              </span>
            )}
          </button>

          {openMenu === "filter" && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setOpenMenu(null)} />
              <div className="animate-fade-in-up absolute right-0 z-20 mt-2 w-60 rounded-xl border border-slate-200 bg-white p-3 shadow-lg">
                <p className="mb-1 text-[11px] font-bold uppercase tracking-wide text-slate-400">
                  Status
                </p>
                {STATUS_FILTERS.map((option) => (
                  <button
                    key={option}
                    onClick={() => applyStatusFilter(option)}
                    className="flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-sm text-slate-600 transition-colors hover:bg-blue-50 hover:text-blue-600"
                  >
                    {option}
                    {statusFilter === option && <Check size={14} className="text-blue-600" />}
                  </button>
                ))}

                <p className="mb-1 mt-3 text-[11px] font-bold uppercase tracking-wide text-slate-400">
                  Order type
                </p>
                {TYPE_FILTERS.map((option) => (
                  <button
                    key={option}
                    onClick={() => applyTypeFilter(option)}
                    className="flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-sm text-slate-600 transition-colors hover:bg-blue-50 hover:text-blue-600"
                  >
                    {option}
                    {typeFilter === option && <Check size={14} className="text-blue-600" />}
                  </button>
                ))}

                <button
                  onClick={clearFilters}
                  className="mt-3 w-full rounded-lg border border-slate-200 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:border-blue-300 hover:text-blue-600"
                >
                  Clear filters
                </button>
              </div>
            </>
          )}
        </div>

        {/* SORT */}
        <div className="relative">
          <button
            onClick={() => setOpenMenu(openMenu === "sort" ? null : "sort")}
            className="press flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition-all hover:border-blue-300 hover:text-blue-600 hover:shadow-sm"
          >
            <ArrowUpDown size={14} /> Sort By
          </button>

          {openMenu === "sort" && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setOpenMenu(null)} />
              <div className="animate-fade-in-up absolute right-0 z-20 mt-2 w-56 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
                {SORT_OPTIONS.map((option) => (
                  <button
                    key={option.key}
                    onClick={() => applySort(option)}
                    className="flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-sm text-slate-600 transition-colors hover:bg-blue-50 hover:text-blue-600"
                  >
                    {option.label}
                    {sortKey === option.key && <Check size={14} className="text-blue-600" />}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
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
                    <td key={j} className="p-4">
                      <div className="shimmer h-3 w-full max-w-24 rounded" />
                    </td>
                  ))}
                </tr>
              ))
            ) : error ? (
              <tr>
                <td colSpan={7} className="py-16 text-center text-rose-600">{error}</td>
              </tr>
            ) : pageOrders.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-16 text-center text-slate-500">
                  No orders match the current filters.
                  <button onClick={clearFilters} className="ml-2 text-blue-600 underline">
                    Clear filters
                  </button>
                </td>
              </tr>
            ) : (
              pageOrders.map((o, idx) => (
                <tr
                  key={o.orderId}
                  className="animate-fade-in-up border-t border-slate-100 transition-colors hover:bg-blue-50/50"
                  style={{ animationDelay: `${idx * 0.04}s` }}
                >
                  <td className="p-4 font-mono-nums font-medium text-slate-800">#{o.orderId}</td>
                  <td>{o.customerName}</td>
                  <td className="max-w-[240px] truncate pr-4">{o.itemSummary}</td>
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
                        onClick={() => toast.info(`Opening order #${o.orderId}…`)}
                        title="View order details"
                        className="press rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-blue-50 hover:text-blue-600"
                      >
                        <Eye size={16} />
                      </Link>
                      <button
                        title="Delete order"
                        className="press rounded-lg p-1.5 text-rose-500 transition-colors hover:bg-rose-50"
                        onClick={() => handleDelete(o.orderId)}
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
        <div className="flex items-center justify-between gap-2 border-t border-slate-100 p-4">
          <p className="text-xs text-slate-500">
            {loading
              ? "Loading orders…"
              : `Showing ${pageOrders.length} of ${totalElements} orders`}
          </p>
          <div className="flex justify-center gap-2">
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
                  page === p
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
    </div>
  );
}
