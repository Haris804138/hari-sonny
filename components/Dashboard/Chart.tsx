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
import { ChevronDown } from "lucide-react";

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
  { id: "category-1", name: "Label", value: 25000, fill: "#4F7CF3" },
  { id: "category-2", name: "Label", value: 25000, fill: "#FF4D4F" },
  { id: "category-3", name: "Label", value: 25000, fill: "#3DD6F5" },
  { id: "category-4", name: "Label", value: 25000, fill: "#FDBA4D" },
];

const Chart = () => {
  return (
    <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_10px_30px_rgba(15,23,42,0.05)] md:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-[18px] font-semibold text-slate-900">Sales Revenue Overview</h3>
            <p className="mt-1 text-sm text-slate-500">One-time vs recurring revenue by period</p>
          </div>

          <button className="inline-flex items-center gap-1 rounded-xl bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700">
            Yearly <ChevronDown size={16} />
          </button>
        </div>

        <p className="mt-4 text-sm font-medium text-slate-700">Growth</p>

        <div className="mt-3 h-62.5">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenueData} margin={{ top: 10, right: 4, left: -18, bottom: 0 }}>
              <defs>
                <linearGradient id="blueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4F7CF3" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#4F7CF3" stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid vertical={false} stroke="#EEF2F7" strokeDasharray="3 3" />
              <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fill: "#98A2B3", fontSize: 11 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "#98A2B3", fontSize: 11 }} />
              <Tooltip />
              <Area type="monotone" dataKey="oneTime" stroke="#4F7CF3" strokeWidth={2} fill="url(#blueGradient)" />
              <Area type="monotone" dataKey="recurring" stroke="#FDBA4D" strokeWidth={2} fill="none" strokeDasharray="3 3" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_10px_30px_rgba(15,23,42,0.05)] md:p-6">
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
          <div className="relative mx-auto h-55 w-55">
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
                <span className="text-sm font-medium text-slate-700">20%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chart;
