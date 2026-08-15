"use client";

import { ChevronDown, Filter } from "lucide-react";
import { useMemo, useState } from "react";
import { useToast } from "@/components/ui/Toast";

type Product = {
  name: string;
  price: string;
  revenue: string;
  earnings: string;
};

function toNumber(currency: string) {
  return Number(currency.replace(/[^0-9.]/g, "")) || 0;
}

const topProducts = [
  {
    name: "Smart LED Desk\nLamp",
    price: "$45",
    revenue: "$4,500",
    earnings: "$1,350",
  },
  {
    name: "Ergonomic Office\nChair",
    price: "$150",
    revenue: "$15,000",
    earnings: "$4,500",
  },
  {
    name: "Vacuum Cleaner",
    price: "$150",
    revenue: "$15,000",
    earnings: "$4,500",
  },
  {
    name: "Minimalist Coffee\nTable",
    price: "$200",
    revenue: "$20,000",
    earnings: "$6,000",
  },
];

const lowProducts: Product[] = [
  { name: "Perfume", price: "$45", revenue: "$4,500", earnings: "$1,350" },
  { name: "Coffee Machine Cleaner", price: "$150", revenue: "$15,000", earnings: "$4,500" },
  { name: "Pipe Cleaner Plants", price: "$150", revenue: "$15,000", earnings: "$4,500" },
  { name: "Minimalistic Bed Frame", price: "$200", revenue: "$20,000", earnings: "$6,000" },
];

function ProductTable({
  title,
  subtitle,
  data,
  positive,
}: {
  title: string;
  subtitle: string;
  data: Product[];
  positive: boolean;
}) {
  const toast = useToast();
  const [sortDir, setSortDir] = useState<"asc" | "desc" | null>(null);
  const [filterActive, setFilterActive] = useState(false);

  const rows = useMemo(() => {
    let result = [...data];
    if (filterActive) {
      result = result.filter((item) => toNumber(item.earnings) >= 2000);
    }
    if (sortDir) {
      result.sort((a, b) =>
        sortDir === "asc"
          ? toNumber(a.earnings) - toNumber(b.earnings)
          : toNumber(b.earnings) - toNumber(a.earnings)
      );
    }
    return result;
  }, [data, sortDir, filterActive]);

  const handleSort = () => {
    const next = sortDir === "desc" ? "asc" : "desc";
    setSortDir(next);
    toast.info(`Sorted by earnings (${next === "asc" ? "low → high" : "high → low"})`);
  };

  const handleFilter = () => {
    const next = !filterActive;
    setFilterActive(next);
    toast.info(next ? "Filter applied: earnings ≥ $2,000" : "Filter cleared");
  };

  return (
    <div className="hover-lift animate-fade-in-up w-full rounded-2xl border border-slate-200 bg-white px-4 py-6 shadow-sm">
      {/* Header */}
      <div className="flex items-center gap-2">
        <span
          className={`h-2 w-2 rounded-full ${
            positive ? "bg-emerald-500" : "bg-rose-500"
          }`}
        />
        <h3 className="text-[18px] font-medium text-slate-900">{title}</h3>
      </div>

      <p className="mt-1 text-[14px] text-slate-500">{subtitle}</p>

      {/* Buttons */}
      <div className="mb-5 mt-4 flex gap-4">
        <button
          onClick={handleSort}
          className="press flex h-10 w-36 items-center justify-center gap-2 rounded-full border border-blue-300 text-[15px] font-medium text-blue-600 transition-colors hover:bg-blue-50"
        >
          Sort By
          <ChevronDown
            size={16}
            className={`transition-transform ${sortDir === "asc" ? "rotate-180" : ""}`}
          />
        </button>

        <button
          onClick={handleFilter}
          className={`press flex h-10 w-36 items-center justify-center gap-2 rounded-full border text-[15px] font-medium transition-colors ${
            filterActive
              ? "border-blue-400 bg-blue-50 text-blue-600"
              : "border-slate-200 text-slate-600 hover:border-slate-400"
          }`}
        >
          Filter
          <Filter size={15} />
        </button>
      </div>

      {/* Table */}
      <div className="mt-5">
        <table className="w-full table-fixed">
          <thead>
            <tr className="text-[15px] font-semibold text-slate-500">
              <th className="w-[42%] pb-3 text-left">Name</th>
              <th className="w-[18%] pb-3 text-center">Price</th>
              <th className="w-[22%] pb-3 text-center">Revenue</th>
              <th className="w-[18%] pb-3 text-right">Earnings</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((item, index) => (
              <tr
                key={index}
                className="h-13 rounded-lg text-[15px] text-slate-700 transition-colors hover:bg-blue-50/60"
              >
                <td className="whitespace-pre-line leading-6">{item.name}</td>
                <td className="text-center font-mono-nums text-slate-500">
                  {item.price}
                </td>
                <td className="text-center font-mono-nums text-slate-500">
                  {item.revenue}
                </td>
                <td
                  className={`text-right font-mono-nums ${
                    positive ? "text-emerald-600" : "text-slate-500"
                  }`}
                >
                  {item.earnings}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function OverviewProducts() {
  return (
    <div className="mt-6 flex w-full gap-4">
      <ProductTable
        title="Top Products"
        subtitle="Best selling products this period"
        data={topProducts}
        positive={true}
      />

      <ProductTable
        title="Low Performing Products"
        subtitle="Worst selling products this period"
        data={lowProducts}
        positive={false}
      />
    </div>
  );
}
