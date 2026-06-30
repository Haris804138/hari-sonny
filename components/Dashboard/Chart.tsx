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
    <div className=" flex gap-2">

      {/* ================= LEFT: REVENUE CHART ================= */}
      <div className="bg-white border border-[#D3DCE3] rounded-lg p-6  w-6/12">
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
        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenueData}>
              <XAxis dataKey="year" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />

              <Area
                type="monotone"
                dataKey="oneTime"
                stroke="#4F7CF3"
                fill="#4F7CF3"
                fillOpacity={0.15}
              />

              <Area
                type="monotone"
                dataKey="recurring"
                stroke="#FDBA4D"
                fill="#FDBA4D"
                fillOpacity={0.2}
                strokeDasharray="5 5"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>



      {/* ================= RIGHT: PIE ================= */}
      <div className="bg-white border border-[#D3DCE3] rounded-lg p-6 w-[530px]">
        {/* header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-[18px] font-semibold text-[#161A21]">
              Top Categories
            </h3>
            <p className="text-sm text-[#697586]">
              Performance by category
            </p>
          </div>

          <button className="text-xs bg-[#D8E6F4] px-3 py-2 rounded-md">
            All categories
          </button>
        </div>

        {/* content */}
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-6 justify-center">
  
  {/* ================= DONUT ================= */}
  <div className="relative w-[200px] h-[200px] shrink-0">
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={categoryData}
          dataKey="value"
          innerRadius={65}
          outerRadius={95}
        >
          {categoryData.map((item, index) => (
            <Cell key={index} fill={item.color} />
          ))}
        </Pie>
      </PieChart>
    </ResponsiveContainer>

    {/* center text */}
    <div className="absolute inset-0 flex flex-col items-center justify-center">
      <p className="text-[#697586] text-sm">Total Sales</p>
      <p className="text-[20px] font-bold text-[#161A21]">
        $200,000
      </p>
    </div>
  </div>

  {/* ================= LEGEND ================= */}
  <div className="flex flex-col gap-3 w-full max-w-[320px]">
    {categoryData.map((item, index) => (
      <div
        key={index}
        className="flex items-center gap-4 text-sm w-full"
      >
        {/* dot */}
        <span
          className="w-4 h-4 rounded-full shrink-0"
          style={{ backgroundColor: item.color }}
        />

        {/* label */}
        <span className="text-[#161A21] font-semibold flex-1">
          {item.name}
        </span>

        {/* value */}
        <span className="text-[#161A21] w-[90px] text-left">
          ${item.value.toLocaleString()}
        </span>

        {/* percent */}
        <span className="text-[#697586] w-[40px] text-right">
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
