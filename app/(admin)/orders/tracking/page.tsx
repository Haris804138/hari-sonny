"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";
import {
  ArrowUpDown,
  Check,
  CalendarClock,
  CheckCircle2,
  Copy,
  Download,
  Eye,
  Filter,
  MapPin,
  Package,
  RotateCcw,
  Search,
  Truck,
} from "lucide-react";
import HeaderActions from "@/components/Dashboard/HeaderActions";
import { useToast } from "@/components/ui/Toast";
import { ApiError, ordersApi, type OrderTracking } from "@/lib/api";

const STATUS_FILTERS = [
  "All",
  "Preparing for Dispatch",
  "In Transit",
  "Delivered",
] as const;

type SortKey = "eta-asc" | "eta-desc" | "order-desc";

const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: "eta-asc", label: "Earliest delivery first" },
  { key: "eta-desc", label: "Latest delivery first" },
  { key: "order-desc", label: "Newest order first" },
];

function statusStyle(status: string) {
  if (status === "Delivered") return "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100";
  if (status === "In Transit") return "bg-orange-50 text-orange-700 ring-1 ring-orange-100";
  return "bg-blue-50 text-blue-700 ring-1 ring-blue-100";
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
        month: "short",
        day: "2-digit",
        hour: "numeric",
        minute: "2-digit",
      });
}

function TrackingContent() {
  const toast = useToast();
  const searchParams = useSearchParams();
  const requestedOrder = searchParams.get("order");

  const [shipments, setShipments] = useState<OrderTracking[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [sortKey, setSortKey] = useState<SortKey>("eta-asc");
  const [openMenu, setOpenMenu] = useState<"filter" | "sort" | null>(null);
  // Deep link from the order details page: /orders/tracking?order=50231
  const [selectedId, setSelectedId] = useState<number | null>(() =>
    requestedOrder ? Number(requestedOrder) : null
  );
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    void ordersApi.list({ limit: 100 }).then(async (response) => {
      const orders = Array.isArray(response) ? response : response.content;
      const tracking = await Promise.all(orders.map((order) => ordersApi.tracking(order.orderId).catch(() => null)));
      const uniqueTracking = new Map<number, OrderTracking>();
      for (const item of tracking) {
        if (item !== null) uniqueTracking.set(item.orderId, item);
      }
      if (!cancelled) setShipments([...uniqueTracking.values()]);
    }).catch((err: unknown) => {
      if (!cancelled) toast.error(err instanceof ApiError ? err.message : "Unable to load tracking data");
    }).finally(() => {
      if (!cancelled) setLoading(false);
    });
    return () => { cancelled = true; };
  }, []);

  const visibleShipments = useMemo(() => {
    const query = search.trim().toLowerCase();
    const filtered = shipments.filter((s) => {
      const matchesSearch =
        !query ||
        s.trackingNumber.toLowerCase().includes(query) ||
        String(s.orderId).includes(query) ||
        s.customerName.toLowerCase().includes(query) ||
        s.carrier.toLowerCase().includes(query);
      const matchesStatus = statusFilter === "All" || s.currentStatus === statusFilter;
      return matchesSearch && matchesStatus;
    });

    return [...filtered].sort((a, b) => {
      switch (sortKey) {
        case "eta-desc":
          return (
            new Date(b.estimatedDelivery).getTime() - new Date(a.estimatedDelivery).getTime()
          );
        case "order-desc":
          return b.orderId - a.orderId;
        default:
          return (
            new Date(a.estimatedDelivery).getTime() - new Date(b.estimatedDelivery).getTime()
          );
      }
    });
  }, [shipments, search, statusFilter, sortKey]);

  const selected =
    visibleShipments.find((s) => s.orderId === selectedId) ??
    shipments.find((s) => s.orderId === selectedId) ??
    visibleShipments[0] ??
    null;

  const counts = useMemo(
    () => ({
      total: shipments.length,
      dispatch: shipments.filter((s) => s.currentStatus === "Preparing for Dispatch").length,
      transit: shipments.filter((s) => s.currentStatus === "In Transit").length,
      delivered: shipments.filter((s) => s.currentStatus === "Delivered").length,
    }),
    [shipments]
  );

  const handleExport = () => {
    if (exporting) return;
    setExporting(true);
    toast.info("Preparing tracking export…");

    setTimeout(() => {
      const header = [
        "Tracking Number",
        "Order ID",
        "Customer",
        "Carrier",
        "Current Status",
        "Estimated Delivery",
        "Destination",
      ];
      const rows = visibleShipments.map((s) => [
        s.trackingNumber,
        s.orderId,
        s.customerName,
        s.carrier,
        s.currentStatus,
        formatDate(s.estimatedDelivery),
        s.destination,
      ]);
      const csv = [header, ...rows]
        .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
        .join("\n");

      const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
      const link = document.createElement("a");
      link.href = url;
      link.download = "order-tracking.csv";
      link.click();
      URL.revokeObjectURL(url);

      setExporting(false);
      toast.success(`Export ready — ${visibleShipments.length} shipments downloaded`);
    }, 900);
  };

  const applyStatusFilter = (value: string) => {
    setStatusFilter(value);
    setOpenMenu(null);
    toast.info(value === "All" ? "Showing all shipments" : `Filtered by status: ${value}`);
  };

  const applySort = (option: { key: SortKey; label: string }) => {
    setSortKey(option.key);
    setOpenMenu(null);
    toast.info(`Sorted by ${option.label.toLowerCase()}`);
  };

  const copyTracking = async (trackingNumber: string) => {
    try {
      await navigator.clipboard.writeText(trackingNumber);
      toast.success(`Tracking number ${trackingNumber} copied`);
    } catch {
      toast.error("Could not copy the tracking number");
    }
  };

  const stats = [
    { title: "Active Shipments", value: counts.total, icon: Package, tint: "bg-blue-50 text-blue-600", status: "All" },
    { title: "Preparing", value: counts.dispatch, icon: Package, tint: "bg-violet-50 text-violet-600", status: "Preparing for Dispatch" },
    { title: "In Transit", value: counts.transit, icon: Truck, tint: "bg-orange-50 text-orange-600", status: "In Transit" },
    { title: "Delivered", value: counts.delivered, icon: CheckCircle2, tint: "bg-emerald-50 text-emerald-600", status: "Delivered" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      {/* HEADER */}
      <header className="animate-fade-in-down flex items-center justify-between py-2">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Order Tracking</h1>
          <p className="text-sm text-slate-500">
            Follow every shipment from dispatch to doorstep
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
          <Link
            href="/orders/returns"
            className="press flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition-all hover:border-blue-300 hover:text-blue-600"
          >
            <RotateCcw size={14} /> Returns
          </Link>
          <span className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm">
            <MapPin size={14} /> Order Tracking
          </span>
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
      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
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
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tracking number, order, carrier…"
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
              <div className="animate-fade-in-up absolute right-0 z-20 mt-2 w-56 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
                <p className="px-2 py-1 text-[11px] font-bold uppercase tracking-wide text-slate-400">
                  Shipment status
                </p>
                {STATUS_FILTERS.map((option) => (
                  <button
                    key={option}
                    onClick={() => applyStatusFilter(option)}
                    className="flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-left text-sm text-slate-600 transition-colors hover:bg-blue-50 hover:text-blue-600"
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
              <div className="animate-fade-in-up absolute right-0 z-20 mt-2 w-60 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
                {SORT_OPTIONS.map((option) => (
                  <button
                    key={option.key}
                    onClick={() => applySort(option)}
                    className="flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-left text-sm text-slate-600 transition-colors hover:bg-blue-50 hover:text-blue-600"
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

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* SHIPMENT LIST */}
        <div className="animate-fade-in-up overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-5 py-4">
            <h3 className="font-semibold text-slate-900">Shipments</h3>
            <p className="text-xs text-slate-500">
              {loading ? "Loading…" : `${visibleShipments.length} tracked packages`}
            </p>
          </div>

          <div className="max-h-[560px] overflow-y-auto">
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="border-b border-slate-100 p-4">
                  <div className="shimmer mb-2 h-3 w-32 rounded" />
                  <div className="shimmer h-3 w-24 rounded" />
                </div>
              ))
            ) : visibleShipments.length === 0 ? (
              <p className="p-8 text-center text-sm text-slate-500">
                No shipments match the current filters.
              </p>
            ) : (
              visibleShipments.map((s) => (
                <button
                  key={s.orderId}
                  onClick={() => {
                    setSelectedId(s.orderId);
                    toast.info(`Tracking ${s.trackingNumber}`);
                  }}
                  className={`flex w-full flex-col gap-1 border-b border-slate-100 px-5 py-4 text-left transition-colors hover:bg-blue-50/50 ${
                    selected?.orderId === s.orderId ? "bg-blue-50" : ""
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-nums text-sm font-semibold text-slate-800">
                      #{s.orderId}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${statusStyle(s.currentStatus)}`}
                    >
                      {s.currentStatus}
                    </span>
                  </div>
                  <span className="font-mono-nums text-xs text-slate-500">
                    {s.trackingNumber}
                  </span>
                  <span className="truncate text-xs text-slate-500">
                    {s.customerName} · {s.carrier}
                  </span>
                </button>
              ))
            )}
          </div>
        </div>

        {/* SHIPMENT DETAIL */}
        <div className="space-y-6 lg:col-span-2">
          {!selected ? (
            <div className="rounded-2xl border border-slate-200 bg-white py-24 text-center text-slate-500 shadow-sm">
              Select a shipment to see its tracking timeline.
            </div>
          ) : (
            <>
              {/* SUMMARY */}
              <div className="animate-fade-in-up rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Tracking Number
                    </p>
                    <div className="mt-1 flex items-center gap-2">
                      <h2 className="font-mono-nums text-xl font-bold text-slate-900">
                        {selected.trackingNumber}
                      </h2>
                      <button
                        onClick={() => void copyTracking(selected.trackingNumber)}
                        title="Copy tracking number"
                        className="press rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-blue-600"
                      >
                        <Copy size={15} />
                      </button>
                    </div>
                    <p className="mt-1 text-sm text-slate-500">
                      Order{" "}
                      <Link
                        href={`/orders/${selected.orderId}`}
                        className="font-mono-nums text-blue-600 hover:underline"
                      >
                        #{selected.orderId}
                      </Link>{" "}
                      · {selected.customerName}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyle(selected.currentStatus)}`}
                    >
                      {selected.currentStatus}
                    </span>
                    <Link
                      href={`/orders/${selected.orderId}`}
                      onClick={() => toast.info(`Opening order #${selected.orderId}…`)}
                      className="press flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-600 transition-all hover:border-blue-300 hover:text-blue-600"
                    >
                      <Eye size={14} /> View Order
                    </Link>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-100 pt-5 sm:grid-cols-4">
                  <div>
                    <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-400">
                      <Truck size={12} /> Carrier
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-800">{selected.carrier}</p>
                  </div>
                  <div>
                    <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-400">
                      <CalendarClock size={12} /> Est. Delivery
                    </p>
                    <p className="font-mono-nums mt-1 text-sm font-medium text-slate-800">
                      {formatDate(selected.estimatedDelivery)}
                    </p>
                  </div>
                  <div>
                    <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-400">
                      <Package size={12} /> Contents
                    </p>
                    <p className="mt-1 truncate text-sm font-medium text-slate-800">
                      {selected.itemSummary}
                    </p>
                  </div>
                  <div>
                    <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-400">
                      <MapPin size={12} /> Destination
                    </p>
                    <p className="mt-1 text-sm font-medium leading-5 text-slate-800">
                      {selected.destination}
                    </p>
                  </div>
                </div>
              </div>

              {/* STEPPER */}
              <div className="animate-fade-in-up rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="mb-8 font-semibold text-slate-900">Delivery Progress</h3>

                <div className="flex items-start">
                  {selected.steps.map((step, index) => (
                    <div key={step.label} className="flex flex-1 items-start last:flex-none">
                      <div className="flex w-full flex-col items-center text-center">
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold transition-colors ${
                            step.completed
                              ? "bg-blue-600 text-white"
                              : "border-2 border-slate-200 bg-white text-slate-400"
                          } ${step.current ? "ring-4 ring-blue-100" : ""}`}
                        >
                          {step.completed ? <Check size={18} /> : index + 1}
                        </div>
                        <p
                          className={`mt-3 text-xs font-semibold ${
                            step.completed ? "text-slate-900" : "text-slate-400"
                          }`}
                        >
                          {step.label}
                        </p>
                        <p className="font-mono-nums mt-1 text-[11px] text-slate-400">
                          {step.completed ? formatDateTime(step.date) : "Pending"}
                        </p>
                      </div>

                      {index < selected.steps.length - 1 && (
                        <div
                          className={`mt-5 h-0.5 w-full min-w-6 flex-1 ${
                            selected.steps[index + 1].completed ? "bg-blue-600" : "bg-slate-200"
                          }`}
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* EVENT LOG */}
              <div className="animate-fade-in-up rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="mb-5 font-semibold text-slate-900">Tracking History</h3>
                <ol className="relative space-y-6 border-l border-slate-200 pl-6">
                  {[...selected.steps].reverse().map((step) => (
                    <li key={step.label} className="relative">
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
                        {step.label}
                      </p>
                      <p className="text-xs text-slate-500">{step.description}</p>
                      <p className="font-mono-nums text-xs text-slate-400">
                        {step.completed ? formatDateTime(step.date) : "Expected"}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function OrderTrackingPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 p-6 text-slate-500">Loading tracking…</div>
      }
    >
      <TrackingContent />
    </Suspense>
  );
}
