"use client";

import { useMemo, useState } from "react";
import { X, Check, Layers } from "lucide-react";
import { useProductsStore, SIZE_OPTIONS, deriveStockStatus } from "@/lib/productsStore";
import { useToast } from "@/components/ui/Toast";

type Props = {
  setOpen: (v: boolean) => void;
};

export default function AddVariantModal({ setOpen }: Props) {
  const products = useProductsStore((s) => s.products);
  const updateProduct = useProductsStore((s) => s.updateProduct);
  const toast = useToast();

  const [productId, setProductId] = useState<number | "">("");
  const [sizes, setSizes] = useState<Record<string, number>>({});
  const [error, setError] = useState("");

  const selected = useMemo(
    () => products.find((p) => p.productId === productId),
    [products, productId]
  );

  const toggleSize = (size: string) =>
    setSizes((prev) => {
      const next = { ...prev };
      if (size in next) delete next[size];
      else next[size] = 1;
      return next;
    });

  const handleSave = () => {
    if (!selected) {
      setError("Please select a product");
      return;
    }
    const variants = Object.entries(sizes).map(([size, stock]) => ({ size, stock }));
    if (variants.length === 0) {
      setError("Select at least one size variant");
      return;
    }

    const addedStock = variants.reduce((sum, v) => sum + v.stock, 0);
    const mergedSizes = [
      ...(selected.sizes ?? []).filter((s) => !(s.size in sizes)),
      ...variants,
    ];
    const newInventory = selected.inventoryCount + addedStock;

    updateProduct(selected.productId, {
      sizes: mergedSizes,
      inventoryCount: newInventory,
      stockStatus: deriveStockStatus(newInventory),
    });

    toast.success(
      `Added ${variants.length} variant${variants.length === 1 ? "" : "s"} to “${selected.productName}”`
    );
    setOpen(false);
  };

  return (
    <div className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
      <div className="animate-pop-in w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 p-2.5 text-white">
              <Layers size={20} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">Add Variant</h2>
              <p className="text-sm text-slate-500">Add size variants with stock to a product.</p>
            </div>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="press flex h-10 w-10 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-5">
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-[#161A21]">
              Product<span className="text-rose-500"> *</span>
            </label>
            <select
              value={productId}
              onChange={(e) => {
                setProductId(e.target.value ? Number(e.target.value) : "");
                setSizes({});
                setError("");
              }}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
            >
              <option value="">Select a product</option>
              {products.map((p) => (
                <option key={p.productId} value={p.productId}>
                  {p.productName}
                </option>
              ))}
            </select>
          </div>

          {selected && (
            <div className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 text-sm text-slate-600">
              Current stock:{" "}
              <span className="font-semibold text-slate-900">{selected.inventoryCount}</span>
              {selected.sizes && selected.sizes.length > 0 && (
                <span className="ml-2 text-slate-400">
                  ({selected.sizes.map((s) => s.size).join(", ")} existing)
                </span>
              )}
            </div>
          )}

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-[#161A21]">Sizes &amp; Stock</label>
            <div className="flex flex-wrap gap-2">
              {SIZE_OPTIONS.map((size) => {
                const active = size in sizes;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => {
                      toggleSize(size);
                      setError("");
                    }}
                    className={`press flex h-10 w-12 items-center justify-center rounded-lg border text-sm font-semibold transition-all ${
                      active
                        ? "border-blue-500 bg-blue-50 text-blue-600"
                        : "border-slate-200 bg-slate-50 text-slate-500 hover:border-blue-300"
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
            {Object.keys(sizes).length > 0 && (
              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                {Object.entries(sizes).map(([size, stock]) => (
                  <div
                    key={size}
                    className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2"
                  >
                    <span className="text-sm font-semibold text-slate-700">{size}</span>
                    <input
                      type="number"
                      min="0"
                      value={stock}
                      onChange={(e) =>
                        setSizes((prev) => ({ ...prev, [size]: Math.max(0, Number(e.target.value)) }))
                      }
                      className="w-full rounded-md border border-slate-200 bg-white px-2 py-1 text-sm outline-none focus:border-blue-400"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {error && <p className="text-sm text-rose-500">{error}</p>}
        </div>

        <div className="mt-8 flex justify-end gap-3 border-t border-slate-100 pt-5">
          <button
            onClick={() => setOpen(false)}
            className="press rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="press flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.5)] transition-all hover:shadow-[0_10px_26px_-6px_rgba(37,99,235,0.65)]"
          >
            <Check size={16} /> Save Variant
          </button>
        </div>
      </div>
    </div>
  );
}
