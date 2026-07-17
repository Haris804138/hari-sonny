"use client";

import { ChevronDown, Filter } from "lucide-react";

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
  return (
    <div className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_10px_30px_rgba(15,23,42,0.05)] md:p-6">
        <div>
          <h3 className="text-[18px] font-semibold text-slate-900">High Returning Products</h3>
          <p className="mt-1 text-sm text-slate-500">Products with Most Returns</p>
        </div>

        <div className="mt-4 mb-5 flex flex-wrap gap-3">
          <button className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-sky-500 px-4 text-sm font-medium text-sky-600">
            Sort By <ChevronDown size={16} strokeWidth={2.2} />
          </button>

          <button className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-slate-900 px-4 text-sm font-medium text-slate-900">
            Filter <Filter size={15} strokeWidth={2.2} />
          </button>
        </div>

        <table className="w-full table-fixed">
          <thead>
            <tr className="text-[15px] font-semibold text-slate-800">
              <th className="w-[45%] pb-4 text-center">Name</th>
              <th className="w-20 pb-4 text-center">Price</th>
              <th className="w-[35%] pb-4 text-center">Time Return</th>
            </tr>
          </thead>

          <tbody>
            {returnProducts.map((item) => (
              <tr key={item.name} className="text-[15px] text-slate-600">
                <td className="py-3 text-center leading-6">{item.name}</td>
                <td className="py-3 text-center">{item.price}</td>
                <td className="py-3 text-center">{item.returnTime}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_10px_30px_rgba(15,23,42,0.05)] md:p-6">
        <h3 className="text-[18px] font-semibold text-slate-900">Wallet</h3>
        <p className="mt-1 mb-5 text-sm text-slate-500">To ensure Financial Transparency</p>

        <div className="space-y-3">
          <div className="flex h-8 items-center justify-between rounded-2xl border border-emerald-300 bg-emerald-50 px-4 text-sm font-medium text-slate-700">
            <span>Available Balance</span>
            <span>$3567.49</span>
          </div>

          <div className="flex h-11 items-center justify-between rounded-2xl border border-amber-300 bg-amber-50 px-4 text-sm font-medium text-slate-700">
            <span>Pending Balance</span>
            <span>$456.17</span>
          </div>

          <div className="flex h-11 items-center justify-between rounded-2xl border border-rose-300 bg-rose-50 px-4 text-sm font-medium text-slate-700">
            <span>Total Withdrawn</span>
            <span>$234.90</span>
          </div>
        </div>
      </div>
    </div>
  );
}