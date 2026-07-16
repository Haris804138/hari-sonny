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
  { name: "Label", value: 25000, color: "#4F7CF3" },
  { name: "Label", value: 25000, color: "#FF4D4F" },
  { name: "Label", value: 25000, color: "#3DD6F5" },
  { name: "Label", value: 25000, color: "#FDBA4D" },
];

const Chart = () => {
  return (
    <div className="flex w-full flex-col gap-2 lg:flex-row">

      {/* ================= LEFT: REVENUE CHART ================= */}
      <div className="min-w-0 rounded-xl border border-[#E6ECF2] bg-white p-6 lg:h-[320px] lg:w-[58%]">
        {/* top header */}
        <div className="flex items-start justify-between ">
          <div>
            <h3 className="text-[18px] font-semibold text-[#161A21]">
              Sales Revenue Overview
            </h3>
            <p className="text-sm text-[#697586]">
              One-time vs recurring revenue by period
            </p>
          </div>

          <button className="flex items-center gap-1 text-sm text-[#454545]">
            Yearly <ChevronDown size={16} />
          </button>
        </div>

        {/* growth text */}
        <p className="text-sm text-[#131313] mb-3">Growth</p>

        {/* chart */}
        <div className="mt-4 h-[220px] min-h-[220px] w-full">
          <ResponsiveContainer width="100%" height={220} minHeight={220}>
            <AreaChart
              data={revenueData}
              margin={{ top: 10, right: 0, left: -15, bottom: 0 }}
            >
              <defs>
                <linearGradient id="blueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4F7CF3" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#4F7CF3" stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid
                vertical={false}
                stroke="#EEF2F7"
                strokeDasharray="3 3"
              />

              <XAxis
                dataKey="year"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#98A2B3", fontSize: 11 }}
              />

              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#98A2B3", fontSize: 11 }}
              />

              <Tooltip />

              <Area
                type="monotone"
                dataKey="oneTime"
                stroke="#4F7CF3"
                strokeWidth={2}
                fill="url(#blueGradient)"
              />

              <Area
                type="monotone"
                dataKey="recurring"
                stroke="#FDBA4D"
                strokeWidth={2}
                fill="none"
                strokeDasharray="3 3"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>



      {/* ================= RIGHT: PIE ================= */}
      <div className="bg-white border border-[#D3DCE3] rounded-lg w-[42%] min-w-0 h-[320px] px-4 py-6">

        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h3 className="text-[18px] font-semibold text-[#20252D]">
              Top Categories
            </h3>

            <p className="text-[14px] text-[#697586] mt-1">
              Performance by category
            </p>
          </div>

          <button className="h-8 px-4 rounded-lg bg-[#E8F1FC] text-[#20252D] text-xs font-medium">
            All categories
          </button>
        </div>

        {/* Body */}
        <div className="flex items-center justify-between h-[220px] min-h-[220px]">

          {/* Donut */}
          <div className="relative h-[180px] w-[180px] flex-shrink-0">

            <ResponsiveContainer width="100%" height={180} minHeight={180}>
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
              </PieChart>
            </ResponsiveContainer>

            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <p className="text-[#667085] text-[13px]">
                Total Sales
              </p>

              <h2 className="text-[18px] font-bold text-[#20252D]">
                $200,000
              </h2>
            </div>

          </div>

          {/* Legend */}
          <div className="w-61.25 flex flex-col gap-4">

            {categoryData.map((item, index) => (
              <div
                key={index}
                className="flex items-center"
              >
                <span
                  className="w-3 h-3 rounded-full mr-4"
                  style={{ backgroundColor: item.color }}
                />

                <span className="w-16 text-[14px] font-medium text-[#20252D]">
                  {item.name}
                </span>

                <span className="ml-auto w-20 text-right text-[14px] text-[#20252D]">
                  ${item.value.toLocaleString()}
                </span>

                <span className="mx-4 text-[#98A2B3]">·</span>

                <span className="w-10 text-right text-[14px] text-[#20252D]">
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
