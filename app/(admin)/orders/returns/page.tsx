"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpDown,
  Check,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  Filter,
  MapPin,
  Minus,
  Plus,
  RotateCcw,
  Search,
  SplitSquareHorizontal,
  X,
  XCircle,
} from "lucide-react";
import HeaderActions from "@/components/Dashboard/HeaderActions";
import { useToast } from "@/components/ui/Toast";
import { DUMMY_RETURNS, type OrderReturn, type ReturnStatus } from "@/lib/dummyData";

const itemsPerPage = 8;

const STATUS_FILTERS = [
  "All",
  "Pending",
  "Accepted",
  "Partially Accepted",
  "Rejected",
] as const;

function round2(value: number) {
  return Math.round(value * 100) / 100;
}

type SortKey = "date-desc" | "date-asc" | "amount-desc" | "customer-asc";

const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: "date-desc", label: "Newest first" },
  { key: "date-asc", label: "Oldest first" },
  { key: "amount-desc", label: "Refund (high → low)" },
  { key: "customer-asc", label: "Customer (A → Z)" },
];

function statusStyle(status: ReturnStatus) {
  if (status === "Accepted") return "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100";
  if (status === "Partially Accepted") return "bg-violet-50 text-violet-700 ring-1 ring-violet-100";
  if (status === "Rejected") return "bg-rose-50 text-rose-700 ring-1 ring-rose-100";
  return "bg-amber-50 text-amber-700 ring-1 ring-amber-100";
}

function formatDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "2-digit" });
}

function formatDateTime(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleString("en-US", {
        year: "numeric",
        month: "short",
        day: "2-digit",
        hour: "numeric",
        minute: "2-digit",
      });
}

export default function OrderReturnsPage() {
  const toast = useToast();
  const [returns, setReturns] = useState<OrderReturn[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [sortKey, setSortKey] = useState<SortKey>("date-desc");
  const [openMenu, setOpenMenu] = useState<"filter" | "sort" | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [selected, setSelected] = useState<OrderReturn | null>(null);
  // Return being partially accepted, plus the units the admin is approving.
  const [partialTarget, setPartialTarget] = useState<OrderReturn | null>(null);
  const [partialQty, setPartialQty] = useState(1);
  const [exporting, setExporting] = useState(false);

  // DEMO MODE: return requests come from hardcoded dummy data.
  useEffect(() => {
    const timer = setTimeout(() => {
      setReturns(DUMMY_RETURNS);
      setLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  const visibleReturns = useMemo(() => {
    const query = search.trim().toLowerCase();
    const filtered = returns.filter((r) => {
      const matchesSearch =
        !query ||
        r.returnId.toLowerCase().includes(query) ||
        String(r.orderId).includes(query) ||
        r.customerName.toLowerCase().includes(query) ||
        r.productName.toLowerCase().includes(query) ||
        r.reason.toLowerCase().includes(query);
      const matchesStatus = statusFilter === "All" || r.status === statusFilter;
      return matchesSearch && matchesStatus;
    });

    return [...filtered].sort((a, b) => {
      switch (sortKey) {
        case "date-asc":
          return new Date(a.requestedDate).getTime() - new Date(b.requestedDate).getTime();
        case "amount-desc":
          return b.refundAmount - a.refundAmount;
        case "customer-asc":
          return a.customerName.localeCompare(b.customerName);
        default:
          return new Date(b.requestedDate).getTime() - new Date(a.requestedDate).getTime();
      }
    });
  }, [returns, search, statusFilter, sortKey]);

  const totalPages = Math.max(1, Math.ceil(visibleReturns.length / itemsPerPage));
  const page = Math.min(currentPage, totalPages);
  const pageReturns = visibleReturns.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  const counts = useMemo(
    () => ({
      total: returns.length,
      pending: returns.filter((r) => r.status === "Pending").length,
      accepted: returns.filter((r) => r.status === "Accepted").length,
      partial: returns.filter((r) => r.status === "Partially Accepted").length,
      rejected: returns.filter((r) => r.status === "Rejected").length,
    }),
    [returns]
  );

  const handleExport = () => {
    if (exporting) return;
    setExporting(true);
    toast.info("Preparing returns export…");

    setTimeout(() => {
      const header = [
        "Return ID",
        "Order ID",
        "Customer",
        "Product",
        "Reason",
        "Status",
        "Date",
        "Refund",
      ];
      const rows = visibleReturns.map((r) => [
        r.returnId,
        r.orderId,
        r.customerName,
        r.productName,
        r.reason,
        r.status,
        formatDate(r.requestedDate),
        r.refundAmount.toFixed(2),
      ]);
      const csv = [header, ...rows]
        .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
        .join("\n");

      const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
      const link = document.createElement("a");
      link.href = url;
      link.download = "order-returns.csv";
      link.click();
      URL.revokeObjectURL(url);

      setExporting(false);
      toast.success(`Export ready — ${visibleReturns.length} return requests downloaded`);
    }, 900);
  };

  const handleSearch = (value: string) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const applyStatusFilter = (value: string) => {
    setStatusFilter(value);
    setCurrentPage(1);
    setOpenMenu(null);
    toast.info(value === "All" ? "Showing all return requests" : `Filtered by status: ${value}`);
  };

  const applySort = (option: { key: SortKey; label: string }) => {
    setSortKey(option.key);
    setCurrentPage(1);
    setOpenMenu(null);
    toast.info(`Sorted by ${option.label.toLowerCase()}`);
  };

  // Apply a resolution to a return request and keep the row + open modal in sync.
  const applyResolution = (target: OrderReturn, patch: Partial<OrderReturn>) => {
    setReturns((prev) =>
      prev.map((r) => (r.returnId === target.returnId ? { ...r, ...patch } : r))
    );
    setSelected((prev) =>
      prev && prev.returnId === target.returnId ? { ...prev, ...patch } : prev
    );
  };

  // Full acceptance: refund the entire requested quantity.
  const acceptReturn = (target: OrderReturn) => {
    if (target.status === "Accepted") return;
    const refundAmount = round2(target.unitPrice * target.quantity);
    applyResolution(target, {
      status: "Accepted",
      acceptedQuantity: target.quantity,
      refundAmount,
    });
    toast.success(
      `${target.returnId} accepted — full refund of $${refundAmount.toFixed(2)} issued`
    );
  };

  // Partial acceptance: refund only the units the admin approved.
  const confirmPartialAccept = () => {
    if (!partialTarget) return;
    const qty = Math.min(Math.max(1, partialQty), partialTarget.quantity);
    const refundAmount = round2(partialTarget.unitPrice * qty);
    // Approving every unit is really a full acceptance.
    if (qty >= partialTarget.quantity) {
      acceptReturn(partialTarget);
    } else {
      applyResolution(partialTarget, {
        status: "Partially Accepted",
        acceptedQuantity: qty,
        refundAmount,
      });
      toast.warning(
        `${partialTarget.returnId} partially accepted — ${qty} of ${partialTarget.quantity} items, $${refundAmount.toFixed(2)} refunded`
      );
    }
    setPartialTarget(null);
  };

  const rejectReturn = (target: OrderReturn) => {
    if (target.status === "Rejected") return;
    applyResolution(target, {
      status: "Rejected",
      acceptedQuantity: 0,
      refundAmount: 0,
    });
    toast.error(`${target.returnId} rejected — no refund issued`);
  };

  // Open the partial-accept dialog seeded with all-but-one unit approved.
  const openPartialAccept = (target: OrderReturn) => {
    setPartialTarget(target);
    setPartialQty(Math.max(1, target.quantity - 1));
  };

  const stats = [
    { title: "Total Returns", value: counts.total, icon: RotateCcw, tint: "bg-blue-50 text-blue-600", status: "All" },
    { title: "Pending", value: counts.pending, icon: Clock, tint: "bg-amber-50 text-amber-600", status: "Pending" },
    { title: "Accepted", value: counts.accepted, icon: CheckCircle2, tint: "bg-emerald-50 text-emerald-600", status: "Accepted" },
    { title: "Partially Accepted", value: counts.partial, icon: SplitSquareHorizontal, tint: "bg-violet-50 text-violet-600", status: "Partially Accepted" },
    { title: "Rejected", value: counts.rejected, icon: XCircle, tint: "bg-rose-50 text-rose-600", status: "Rejected" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      {/* HEADER */}
      <header className="animate-fade-in-down flex items-center justify-between py-2">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Order Returns</h1>
          <p className="text-sm text-slate-500">
            Review and resolve customer return requests
          </p>
        </div>
        <HeaderActions />
      </header>

      {/* SUB-NAV + EXPORT */}
      <div className="my-5 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2">
          <Link
            href="/orders"
            className="press rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition-all hover:border-blue-300 hover:text-blue-600"
          >
            All Orders
          </Link>
          <span className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm">
            <RotateCcw size={14} /> Returns
          </span>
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
              key={s.title}
              type="button"
              onClick={() => applyStatusFilter(s.status)}
              className={`hover-lift animate-fade-in-up flex flex-col gap-3 rounded-2xl border bg-white px-4 py-5 text-left shadow-sm transition-colors ${
                active ? "border-blue-400 ring-1 ring-blue-200" : "border-slate-200"
              }`}
              style={{ animationDelay: `${i * 0.06}s` }}
            >
              <div className={`w-fit rounded-xl p-2 ${s.tint}`}>
                <Icon size={18} />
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
            placeholder="Search return, order, customer…"
            className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-700 outline-none transition-colors placeholder:text-slate-400 focus:border-blue-400"
          />
        </div>

        <div className="relative">
          <button
            onClick={() => setOpenMenu(openMenu === "filter" ? null : "filter")}
            className="press flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition-all hover:border-blue-300 hover:text-blue-600 hover:shadow-sm"
          >
            <Filter size={14} /> Filter
            {statusFilter !== "All" && (
              <span className="rounded-full bg-blue-600 px-1.5 text-[11px] font-bold text-white">
                1
              </span>
            )}
          </button>

          {openMenu === "filter" && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setOpenMenu(null)} />
              <div className="animate-fade-in-up absolute right-0 z-20 mt-2 w-52 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
                <p className="px-2 py-1 text-[11px] font-bold uppercase tracking-wide text-slate-400">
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
              </div>
            </>
          )}
        </div>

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
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-slate-700">
            <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <tr className="text-left">
                <th className="p-4">Return ID</th>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Reason</th>
                <th>Status</th>
                <th>Date</th>
                <th className="text-center">Action</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                Array.from({ length: 6 }).map((_, i) => (
                  <tr key={i} className="border-t border-slate-100">
                    {Array.from({ length: 8 }).map((__, j) => (
                      <td key={j} className="p-4">
                        <div className="shimmer h-3 w-full max-w-24 rounded" />
                      </td>
                    ))}
                  </tr>
                ))
              ) : pageReturns.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-16 text-center text-slate-500">
                    No return requests match the current filters.
                  </td>
                </tr>
              ) : (
                pageReturns.map((r, idx) => (
                  <tr
                    key={r.returnId}
                    className="animate-fade-in-up border-t border-slate-100 transition-colors hover:bg-blue-50/50"
                    style={{ animationDelay: `${idx * 0.04}s` }}
                  >
                    <td className="p-4 font-mono-nums font-medium text-slate-800">
                      {r.returnId}
                    </td>
                    <td>
                      <Link
                        href={`/orders/${r.orderId}`}
                        className="font-mono-nums text-blue-600 hover:underline"
                      >
                        #{r.orderId}
                      </Link>
                    </td>
                    <td>{r.customerName}</td>
                    <td className="max-w-[220px] truncate pr-4">{r.productName}</td>
                    <td className="max-w-[200px] truncate pr-4 text-slate-500">{r.reason}</td>
                    <td>
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyle(r.status)}`}
                      >
                        {r.status}
                      </span>
                    </td>
                    <td className="font-mono-nums text-slate-500">
                      {formatDate(r.requestedDate)}
                    </td>
                    <td className="py-4">
                      <div className="flex justify-center gap-2">
                        <button
                          title="View return request"
                          onClick={() => {
                            setSelected(r);
                            toast.info(`Opening ${r.returnId}…`);
                          }}
                          className="press rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-blue-50 hover:text-blue-600"
                        >
                          <Eye size={16} />
                        </button>
                        <button
                          title="Accept return (full refund)"
                          disabled={r.status === "Accepted"}
                          onClick={() => acceptReturn(r)}
                          className="press rounded-lg p-1.5 text-emerald-600 transition-colors hover:bg-emerald-50 disabled:opacity-30"
                        >
                          <Check size={16} />
                        </button>
                        <button
                          title="Partially accept return"
                          disabled={r.quantity < 2}
                          onClick={() => openPartialAccept(r)}
                          className="press rounded-lg p-1.5 text-violet-600 transition-colors hover:bg-violet-50 disabled:opacity-30"
                        >
                          <SplitSquareHorizontal size={16} />
                        </button>
                        <button
                          title="Reject return"
                          disabled={r.status === "Rejected"}
                          onClick={() => rejectReturn(r)}
                          className="press rounded-lg p-1.5 text-rose-500 transition-colors hover:bg-rose-50 disabled:opacity-30"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        <div className="flex items-center justify-between gap-2 border-t border-slate-100 p-4">
          <p className="text-xs text-slate-500">
            {loading
              ? "Loading returns…"
              : `Showing ${pageReturns.length} of ${visibleReturns.length} return requests`}
          </p>
          <div className="flex gap-2">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`press h-9 min-w-9 rounded-lg border px-3 font-medium transition-all ${
                  page === i + 1
                    ? "border-transparent bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-[0_6px_16px_-6px_rgba(37,99,235,0.6)]"
                    : "border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-600"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* DETAIL MODAL */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="animate-fade-in-up w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <div>
                <h3 className="font-mono-nums font-bold text-slate-900">{selected.returnId}</h3>
                <p className="text-xs text-slate-500">
                  Requested {formatDateTime(selected.requestedDate)}
                </p>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="press rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-5 p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                  <Image
                    src={selected.productImage}
                    alt={selected.productName}
                    width={52}
                    height={52}
                    className="h-12 w-12 object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate font-medium text-slate-900">{selected.productName}</p>
                  <p className="font-mono-nums text-xs text-slate-500">
                    Qty {selected.quantity} · ${selected.unitPrice.toFixed(2)} each
                  </p>
                  <p className="font-mono-nums text-xs text-slate-500">
                    {selected.status === "Partially Accepted"
                      ? `${selected.acceptedQuantity} of ${selected.quantity} accepted · `
                      : ""}
                    Refund ${selected.refundAmount.toFixed(2)}
                  </p>
                </div>
                <span
                  className={`ml-auto rounded-full px-3 py-1 text-xs font-medium ${statusStyle(selected.status)}`}
                >
                  {selected.status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Order ID
                  </p>
                  <Link
                    href={`/orders/${selected.orderId}`}
                    className="font-mono-nums text-blue-600 hover:underline"
                  >
                    #{selected.orderId}
                  </Link>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Customer
                  </p>
                  <p className="text-slate-800">{selected.customerName}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Reason
                  </p>
                  <p className="text-slate-800">{selected.reason}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-4">
                <button
                  onClick={() => acceptReturn(selected)}
                  disabled={selected.status === "Accepted"}
                  className="press flex-1 rounded-xl bg-emerald-600 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 disabled:opacity-40"
                >
                  Accept
                </button>
                <button
                  onClick={() => openPartialAccept(selected)}
                  disabled={selected.quantity < 2}
                  title={selected.quantity < 2 ? "Needs more than one unit to partially accept" : undefined}
                  className="press flex-1 rounded-xl bg-violet-600 py-2 text-sm font-semibold text-white transition-colors hover:bg-violet-700 disabled:opacity-40"
                >
                  Partially accept
                </button>
                <button
                  onClick={() => rejectReturn(selected)}
                  disabled={selected.status === "Rejected"}
                  className="press flex-1 rounded-xl border border-rose-200 py-2 text-sm font-semibold text-rose-600 transition-colors hover:bg-rose-50 disabled:opacity-40"
                >
                  Reject
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PARTIAL ACCEPT MODAL */}
      {partialTarget && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/40 p-4"
          onClick={() => setPartialTarget(null)}
        >
          <div
            className="animate-fade-in-up w-full max-w-sm overflow-hidden rounded-2xl bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <div>
                <h3 className="font-semibold text-slate-900">Partially accept return</h3>
                <p className="font-mono-nums text-xs text-slate-500">{partialTarget.returnId}</p>
              </div>
              <button
                onClick={() => setPartialTarget(null)}
                className="press rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-5 p-6">
              <p className="text-sm text-slate-600">
                The customer requested a return of{" "}
                <span className="font-semibold text-slate-900">{partialTarget.quantity}</span> unit
                {partialTarget.quantity === 1 ? "" : "s"} of{" "}
                <span className="font-medium">{partialTarget.productName}</span>. Choose how many
                units to accept for refund.
              </p>

              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Units to accept
                </p>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setPartialQty((q) => Math.max(1, q - 1))}
                    disabled={partialQty <= 1}
                    className="press flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-blue-300 hover:text-blue-600 disabled:opacity-40"
                    aria-label="Decrease"
                  >
                    <Minus size={16} />
                  </button>
                  <input
                    type="number"
                    min={1}
                    max={partialTarget.quantity}
                    value={partialQty}
                    onChange={(e) => {
                      const n = Number(e.target.value);
                      if (Number.isNaN(n)) return;
                      setPartialQty(Math.min(Math.max(1, n), partialTarget.quantity));
                    }}
                    className="font-mono-nums h-10 w-20 rounded-lg border border-slate-200 text-center text-sm text-slate-800 outline-none focus:border-blue-400"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setPartialQty((q) => Math.min(partialTarget.quantity, q + 1))
                    }
                    disabled={partialQty >= partialTarget.quantity}
                    className="press flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-blue-300 hover:text-blue-600 disabled:opacity-40"
                    aria-label="Increase"
                  >
                    <Plus size={16} />
                  </button>
                  <span className="text-sm text-slate-500">of {partialTarget.quantity}</span>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 text-sm">
                <span className="text-slate-500">Refund amount</span>
                <span className="font-mono-nums font-bold text-slate-900">
                  ${round2(partialTarget.unitPrice * partialQty).toFixed(2)}
                </span>
              </div>

              <div className="flex gap-2 border-t border-slate-100 pt-4">
                <button
                  onClick={() => setPartialTarget(null)}
                  className="press flex-1 rounded-xl border border-slate-200 py-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmPartialAccept}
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
