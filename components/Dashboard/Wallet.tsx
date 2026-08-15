"use client";

import { ChevronDown, Filter } from "lucide-react";
import { useMemo, useState } from "react";
import { useToast } from "@/components/ui/Toast";

type Product = {
  name: string;
  price: string;
  returnTime: string;
};

const returnProducts: Product[] = [
  {
    name: "Bed Lamp",
    price: "$45",
    returnTime: "45",
  },
  {
    name: "Laptop Cleaner",
    price: "$150",
    returnTime: "27",
  },
];

export default function Wallet() {
  const toast = useToast();
  const [sortDir, setSortDir] = useState<"asc" | "desc" | null>(null);

  const rows = useMemo(() => {
    if (!sortDir) return returnProducts;
    return [...returnProducts].sort((a, b) =>
      sortDir === "asc"
        ? Number(a.returnTime) - Number(b.returnTime)
        : Number(b.returnTime) - Number(a.returnTime)
    );
  }, [sortDir]);

  const handleSort = () => {
    const next = sortDir === "desc" ? "asc" : "desc";
    setSortDir(next);
    toast.info(`Sorted by return time (${next === "asc" ? "low → high" : "high → low"})`);
  };

  return (
    <div className="mt-6 grid grid-cols-[360px_1fr] gap-6">
      {/* LEFT */}
      <div className="hover-lift animate-fade-in-up h-69 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        {/* Header */}
        <div>
          <h3 className="text-[18px] font-medium text-slate-900">
            High Returning Products
          </h3>
          <p className="mt-1 text-[14px] text-slate-500">
            Products with Most Returns
          </p>
        </div>

        {/* Buttons */}
        <div className="mb-5 mt-4 flex gap-4">
          <button
            onClick={handleSort}
            className="press flex h-10 w-[146px] items-center justify-center gap-2 rounded-full border border-blue-300 text-[15px] font-medium text-blue-600 transition-colors hover:bg-blue-50"
          >
            Sort By
            <ChevronDown
              size={16}
              strokeWidth={2.2}
              className={`transition-transform ${sortDir === "asc" ? "rotate-180" : ""}`}
            />
          </button>

          <button
            onClick={() => toast.info("Filter applied to returning products")}
            className="press flex h-10 w-[146px] items-center justify-center gap-2 rounded-full border border-slate-200 text-[15px] font-medium text-slate-600 transition-colors hover:border-slate-400"
          >
            Filter
            <Filter size={15} strokeWidth={2.2} />
          </button>
        </div>

        {/* Table */}
        <table className="w-full table-fixed">
          <thead>
            <tr className="text-[15px] font-semibold text-slate-500">
              <th className="w-[45%] pb-4 text-center">Name</th>
              <th className="w-[20%] pb-4 text-center">Price</th>
              <th className="w-[35%] pb-4 text-center">Time Return</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((item, index) => (
              <tr
                key={index}
                className="h-[32px] text-[15px] text-slate-700 transition-colors hover:bg-slate-50"
              >
                <td className="text-center leading-6">{item.name}</td>
                <td className="text-center font-mono-nums text-slate-500">
                  {item.price}
                </td>
                <td className="text-center font-mono-nums text-rose-600">
                  {item.returnTime}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* RIGHT */}
      <div className="hover-lift animate-fade-in-up stagger-2 h-58.75 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <h3 className="text-[18px] font-medium text-slate-900">Wallet</h3>

        <p className="mb-5 mt-1 text-[14px] text-slate-500">
          To ensure Financial Transparency
        </p>

        <div className="space-y-3">
          {/* Available */}
          <div className="flex h-9 items-center justify-between rounded-md border border-emerald-200 bg-emerald-50 px-3">
            <span className="text-[14px] text-slate-700">Available Balance</span>
            <span className="font-mono-nums text-[13px] text-emerald-600">
              $3567.49
            </span>
          </div>

          {/* Pending */}
          <div className="flex h-9 items-center justify-between rounded-md border border-amber-200 bg-amber-50 px-3">
            <span className="text-[14px] text-slate-700">Pending Balance</span>
            <span className="font-mono-nums text-[13px] text-amber-600">
              $456.17
            </span>
          </div>

          {/* Withdrawn */}
          <div className="flex h-9 items-center justify-between rounded-md border border-rose-200 bg-rose-50 px-3">
            <span className="text-[14px] text-slate-700">Total Withdrawn</span>
            <span className="font-mono-nums text-[13px] text-rose-600">
              $234.90
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
