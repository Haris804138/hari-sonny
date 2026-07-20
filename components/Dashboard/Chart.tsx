"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  CartesianGrid,
} from "recharts";
import { ChevronDown, ArrowUpRight } from "lucide-react";

const revenueData = [
  { year: "2018", oneTime: 5000, recurring: 8000 },
  { year: "2019", oneTime: 9000, recurring: 12000 },
  { year: "2020", oneTime: 20000, recurring: 30000 },
  { year: "2021", oneTime: 28000, recurring: 38000 },
  { year: "2022", oneTime: 7000, recurring: 12000 },
  { year: "2023", oneTime: 15000, recurring: 20000 },
  { year: "2024", oneTime: 32000, recurring: 42000 },
  { year: "2025", oneTime: 45000, recurring: 60000 },
];

const categoryData = [
  { id: "category-1", name: "Electronics", value: 25000, fill: "#2563EB" },
  { id: "category-2", name: "Home", value: 25000, fill: "#8B5CF6" },
  { id: "category-3", name: "Beauty", value: 25000, fill: "#36CFC9" },
  { id: "category-4", name: "Accessories", value: 25000, fill: "#F59E0B" },
];

const Chart = () => {
  return (
    <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
      <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_18px_55px_rgba(15,23,42,0.06)] md:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h3 className="text-[18px] font-semibold text-slate-900">Sales Revenue Overview</h3>
            <p className="mt-1 text-sm text-slate-500">One-time vs recurring revenue by period</p>
          </div>

          <button className="inline-flex items-center gap-1 rounded-xl bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700">
            Yearly <ChevronDown size={16} />
          </button>
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <div className="rounded-2xl bg-sky-50 px-3 py-2 text-sm font-semibold text-sky-700">
            <span className="mr-2 inline-flex h-2.5 w-2.5 rounded-full bg-sky-500" />
            One-time Revenue
          </div>
          <div className="rounded-2xl bg-amber-50 px-3 py-2 text-sm font-semibold text-amber-700">
            <span className="mr-2 inline-flex h-2.5 w-2.5 rounded-full bg-amber-500" />
            Recurring Revenue
          </div>
        </div>

        <div className="mt-4 h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenueData} margin={{ top: 10, right: 4, left: -18, bottom: 0 }}>
              <defs>
                <linearGradient id="blueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2563EB" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#2563EB" stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid vertical={false} stroke="#E6EEF8" strokeDasharray="3 3" />
              <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fill: "#94A3B8", fontSize: 11 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "#94A3B8", fontSize: 11 }} />
              <Tooltip />
              <Area type="monotone" dataKey="oneTime" stroke="#2563EB" strokeWidth={3} fill="url(#blueGradient)" />
              <Area type="monotone" dataKey="recurring" stroke="#F59E0B" strokeWidth={3} fill="none" strokeDasharray="4 4" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_18px_55px_rgba(15,23,42,0.06)] md:p-6">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h3 className="text-[18px] font-semibold text-slate-900">Top Categories</h3>
            <p className="mt-1 text-sm text-slate-500">Performance by category</p>
          </div>

          <button className="rounded-xl bg-sky-50 px-3 py-2 text-xs font-semibold text-sky-700">
            All categories
          </button>
        </div>

        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative mx-auto h-56 w-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  innerRadius={58}
                  outerRadius={82}
                  startAngle={50}
                  endAngle={410}
                  paddingAngle={12}
                  cornerRadius={28}
                  stroke="transparent"
                />
              </PieChart>
            </ResponsiveContainer>

            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <p className="text-[13px] text-slate-500">Total Sales</p>
              <h2 className="text-[20px] font-bold text-slate-900">$200,000</h2>
            </div>
          </div>

          <div className="flex w-full flex-col gap-3">
            {categoryData.map((item) => (
              <div key={item.id} className="flex items-center gap-3 rounded-2xl bg-slate-50 px-3 py-2">
                <span className="h-3 w-3 rounded-full" style={{ backgroundColor: item.fill }} />
                <span className="w-20 text-sm font-semibold text-slate-700">{item.name}</span>
                <span className="ml-auto text-sm font-medium text-slate-700">${item.value.toLocaleString()}</span>
                <span className="text-slate-300">·</span>
                <span className="flex items-center gap-1 text-sm font-medium text-emerald-600">
                  <ArrowUpRight size={13} />
                  20%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chart;
