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
  Cell,
  CartesianGrid,
} from "recharts";
import { ChevronDown, TrendingUp } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useToast } from "@/components/ui/Toast";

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
  { name: "Apparel", value: 25000, color: "#3B82F6" },
  { name: "Home", value: 25000, color: "#8B5CF6" },
  { name: "Tech", value: 25000, color: "#10B981" },
  { name: "Beauty", value: 25000, color: "#F59E0B" },
];

const tooltipStyle = {
  background: "#FFFFFF",
  border: "1px solid #E2E8F0",
  borderRadius: 8,
  color: "#1E293B",
  fontSize: 12,
  boxShadow: "0 4px 12px -4px rgba(15, 23, 42, 0.15)",
};

const periods = ["Yearly", "Monthly", "Weekly"];

const Chart = () => {
  const toast = useToast();
  const [period, setPeriod] = useState("Yearly");
  const [openPeriod, setOpenPeriod] = useState(false);
  const periodRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (periodRef.current && !periodRef.current.contains(e.target as Node)) {
        setOpenPeriod(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="mt-6 flex flex-col gap-4 lg:flex-row">
      {/* ================= LEFT: REVENUE CHART ================= */}
      <div className="hover-lift animate-fade-in-up h-77.5 w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:w-[58%]">
        {/* top header */}
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-[18px] font-semibold text-slate-900">
              Sales Revenue Overview
            </h3>
            <p className="text-sm text-slate-500">
              One-time vs recurring revenue by period
            </p>
          </div>

          <div ref={periodRef} className="relative">
            <button
              onClick={() => setOpenPeriod(!openPeriod)}
              className="press flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-600 transition-colors hover:border-blue-400 hover:text-blue-600"
            >
              {period}{" "}
              <ChevronDown
                size={16}
                className={`transition-transform duration-200 ${openPeriod ? "rotate-180" : ""}`}
              />
            </button>
            {openPeriod && (
              <div className="animate-scale-in absolute right-0 z-20 mt-2 w-32 origin-top-right overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg">
                {periods.map((p) => (
                  <button
                    key={p}
                    onClick={() => {
                      setPeriod(p);
                      setOpenPeriod(false);
                      toast.info(`Revenue view: ${p}`);
                    }}
                    className={`block w-full px-4 py-2 text-left text-sm transition-colors hover:bg-blue-50 hover:text-blue-600 ${
                      period === p ? "font-semibold text-blue-600" : "text-slate-600"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* growth text */}
        <p className="mb-3 mt-2 flex items-center gap-1 text-sm font-medium text-emerald-600">
          <TrendingUp size={15} />
          <span className="font-mono-nums">+18.2%</span>
          <span className="text-slate-400">Growth</span>
        </p>

        {/* chart */}
        <div className="h-[190px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={revenueData}
              margin={{ top: 10, right: 0, left: -15, bottom: 0 }}
            >
              <defs>
                <linearGradient id="blueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#3B82F6" stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid
                vertical={false}
                stroke="#E2E8F0"
                strokeDasharray="3 3"
              />

              <XAxis
                dataKey="year"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#94A3B8", fontSize: 11 }}
              />

              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#94A3B8", fontSize: 11 }}
              />

              <Tooltip contentStyle={tooltipStyle} cursor={{ stroke: "#CBD5E1" }} />

              <Area
                type="monotone"
                dataKey="oneTime"
                stroke="#3B82F6"
                strokeWidth={2.5}
                fill="url(#blueGradient)"
                dot={false}
                activeDot={{ r: 4, fill: "#3B82F6", stroke: "#FFFFFF" }}
              />

              <Area
                type="monotone"
                dataKey="recurring"
                stroke="#10B981"
                strokeWidth={2}
                fill="none"
                strokeDasharray="4 3"
                dot={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ================= RIGHT: PIE ================= */}
      <div className="hover-lift animate-fade-in-up stagger-2 h-78.75 w-full flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-6 shadow-sm">
        {/* Header */}
        <div className="mb-6 flex items-start justify-between">
          <div>
            <h3 className="text-[18px] font-semibold text-slate-900">
              Top Categories
            </h3>
            <p className="mt-1 text-[14px] text-slate-500">
              Performance by category
            </p>
          </div>

          <button
            onClick={() => toast.info("Showing all categories")}
            className="press h-8 rounded-lg border border-slate-200 bg-white px-4 text-xs font-medium text-slate-600 transition-colors hover:border-blue-400"
          >
            All categories
          </button>
        </div>

        {/* Body */}
        <div className="flex h-52.5 items-center justify-between">
          {/* Donut */}
          <div className="relative h-45 w-45">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  innerRadius={54}
                  outerRadius={76}
                  startAngle={50}
                  endAngle={410}
                  paddingAngle={12}
                  cornerRadius={30}
                  stroke="transparent"
                >
                  {categoryData.map((item, index) => (
                    <Cell key={index} fill={item.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>

            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <p className="text-[13px] text-slate-500">Total Sales</p>
              <h2 className="font-mono-nums text-[18px] font-bold text-slate-900">
                $200,000
              </h2>
            </div>
          </div>

          {/* Legend */}
          <div className="flex w-61.25 flex-col gap-4">
            {categoryData.map((item, index) => (
              <div key={index} className="flex items-center">
                <span
                  className="mr-4 h-3 w-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />

                <span className="w-16 text-[14px] font-medium text-slate-700">
                  {item.name}
                </span>

                <span className="ml-auto w-20 text-right font-mono-nums text-[14px] text-slate-500">
                  ${item.value.toLocaleString()}
                </span>

                <span className="mx-4 text-slate-300">·</span>

                <span className="w-10 text-right font-mono-nums text-[14px] text-slate-500">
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
