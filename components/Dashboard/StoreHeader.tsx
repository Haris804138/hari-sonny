"use client";

import {
  FileText,
  Store,
  Package,
  CheckCircle2,
  BadgeCheck,
  CalendarDays,
  MapPin,
  Star,
  Crown,
} from "lucide-react";
import { useState } from "react";
import { DUMMY_STORE, type StoreProfile } from "@/lib/dummyData";
import { useToast } from "@/components/ui/Toast";

type StoreHeaderProps = {
  /** Defaults to the central DUMMY_STORE record. */
  store?: StoreProfile;
};

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => {
        const filled = i <= Math.round(rating);
        return (
          <Star
            key={i}
            size={15}
            className={filled ? "text-amber-400" : "text-slate-200"}
            fill={filled ? "#fbbf24" : "#e2e8f0"}
          />
        );
      })}
    </div>
  );
}

export default function StoreHeader({ store = DUMMY_STORE }: StoreHeaderProps) {
  const toast = useToast();
  const [generating, setGenerating] = useState(false);

  const handleGenerateReport = () => {
    if (generating) return;
    setGenerating(true);
    toast.info("Generating store report…");
    setTimeout(() => {
      setGenerating(false);
      toast.success("Report generated successfully");
    }, 1400);
  };

  const sinceLabel = (() => {
    const d = new Date(store.since);
    return Number.isNaN(d.getTime())
      ? store.since
      : d.toLocaleDateString(undefined, { year: "numeric", month: "short" });
  })();

  const stats = [
    {
      label: "Total Products",
      value: store.totalProducts.toLocaleString(),
      icon: Package,
      tint: "bg-blue-50 text-blue-600",
    },
    {
      label: "Active Products",
      value: store.activeProducts.toLocaleString(),
      icon: CheckCircle2,
      tint: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Merchant ID",
      value: store.merchantId,
      icon: BadgeCheck,
      tint: "bg-violet-50 text-violet-600",
    },
    {
      label: "Since",
      value: sinceLabel,
      icon: CalendarDays,
      tint: "bg-amber-50 text-amber-600",
    },
  ];

  return (
    <div className="animate-fade-in-up my-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      {/* Top banner */}
      <div className="relative flex flex-col gap-4 border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.5)]">
            <Store size={26} />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-bold text-slate-900">{store.storeName}</h2>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-600 ring-1 ring-emerald-100">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {store.status}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-600 ring-1 ring-amber-100">
                <Crown size={12} />
                {store.plan}
              </span>
            </div>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500">
              <span className="flex items-center gap-1.5">
                <MapPin size={14} className="text-slate-400" />
                {store.location}
              </span>
              <span className="flex items-center gap-1.5">
                <Stars rating={store.rating} />
                <span className="font-mono-nums font-semibold text-slate-700">
                  {store.rating.toFixed(1)}
                </span>
                <span className="text-slate-400">
                  ({store.reviewsCount.toLocaleString()} reviews)
                </span>
              </span>
            </div>
          </div>
        </div>

        <button
          onClick={handleGenerateReport}
          disabled={generating}
          className="press flex h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.5)] transition-all hover:shadow-[0_10px_26px_-6px_rgba(37,99,235,0.65)] disabled:opacity-70"
        >
          {generating ? (
            <>
              <span className="spinner h-4 w-4" />
              <span className="font-semibold">Generating…</span>
            </>
          ) : (
            <>
              <FileText size={18} />
              <span className="font-semibold">Generate Report</span>
            </>
          )}
        </button>
      </div>

      {/* Stat tiles */}
      <div className="grid grid-cols-2 gap-px bg-slate-100 lg:grid-cols-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.label}
              className="group flex items-center gap-3 bg-white p-4 transition-colors hover:bg-slate-50"
            >
              <div className={`rounded-xl p-2.5 transition-transform duration-300 group-hover:scale-110 ${s.tint}`}>
                <Icon size={18} />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-400">{s.label}</p>
                <p className="truncate font-mono-nums text-lg font-bold text-slate-900">
                  {s.value}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
