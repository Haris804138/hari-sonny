"use client";

import Link from "next/link";
import { useMemo } from "react";
import { AlertTriangle, ArrowUpRight, CheckCircle2, PackageX } from "lucide-react";
import {
  getStockStatus,
  stockStatusClasses,
  useProductsStore,
} from "@/lib/productsStore";

// Dashboard widget: surfaces products that are low on or out of stock so admins
// can restock before they sell out. Reads live from the products store, so it
// reflects anything added via the Add Product / bulk upload flows.
export default function LowStockAlert() {
  const products = useProductsStore((s) => s.products);

  const { alerts, lowCount, outCount } = useMemo(() => {
    const flagged = products
      .map((p) => ({ product: p, status: getStockStatus(p) }))
      .filter((x) => x.status === "Low Stock" || x.status === "Out of Stock")
      // Most urgent first: out of stock, then lowest inventory.
      .sort((a, b) => {
        if (a.status !== b.status) return a.status === "Out of Stock" ? -1 : 1;
        return a.product.inventoryCount - b.product.inventoryCount;
      });
    return {
      alerts: flagged,
      lowCount: flagged.filter((x) => x.status === "Low Stock").length,
      outCount: flagged.filter((x) => x.status === "Out of Stock").length,
    };
  }, [products]);

  return (
    <section className="hover-lift animate-fade-in-up mt-6 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="rounded-xl bg-amber-50 p-2 text-amber-600">
            <AlertTriangle size={18} />
          </span>
          <div>
            <h3 className="text-[18px] font-medium text-slate-900">Low Stock Alerts</h3>
            <p className="text-[13px] text-slate-500">
              {alerts.length > 0
                ? `${outCount} out of stock · ${lowCount} running low`
                : "All products are well stocked"}
            </p>
          </div>
        </div>
        <Link
          href="/products"
          className="press flex items-center gap-1.5 rounded-full border border-blue-300 px-4 py-2 text-sm font-medium text-blue-600 transition-colors hover:bg-blue-50"
        >
          Manage inventory <ArrowUpRight size={15} />
        </Link>
      </div>

      {alerts.length === 0 ? (
        <div className="mt-5 flex items-center gap-3 rounded-xl bg-emerald-50/60 px-4 py-6 text-sm text-emerald-700">
          <CheckCircle2 size={18} />
          Every product is above its restock threshold. Nothing needs attention right now.
        </div>
      ) : (
        <ul className="mt-5 divide-y divide-slate-100">
          {alerts.slice(0, 5).map(({ product, status }) => (
            <li key={product.productId} className="flex items-center gap-3 py-3">
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                  status === "Out of Stock"
                    ? "bg-rose-50 text-rose-500"
                    : "bg-amber-50 text-amber-500"
                }`}
              >
                <PackageX size={16} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-slate-800">
                  {product.productName}
                </p>
                <p className="font-mono-nums text-xs text-slate-500">
                  {product.inventoryCount} unit{product.inventoryCount === 1 ? "" : "s"} left
                </p>
              </div>
              <span
                className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${stockStatusClasses(status)}`}
              >
                {status}
              </span>
            </li>
          ))}
          {alerts.length > 5 && (
            <li className="pt-3 text-center">
              <Link href="/products" className="text-sm font-medium text-blue-600 hover:underline">
                +{alerts.length - 5} more need restocking
              </Link>
            </li>
          )}
        </ul>
      )}
    </section>
  );
}
