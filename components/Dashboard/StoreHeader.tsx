import { FileText, Star } from "lucide-react";
import Image from "next/image";

type StoreHeaderProps = {
  storeName: string;
  totalProducts: number;
  activeProducts: number;
  merchantId: string;
  reviews: number;
  since: string;
  location: string;
  status: "Active" | "Inactive";
  plan: "Standard" | "Premium";
};

export default function StoreHeader({
  storeName,
  totalProducts,
  activeProducts,
  merchantId,
  reviews,
  since,
  location,
  status,
  plan,
}: StoreHeaderProps) {
  const pill =
    "border border-slate-200 bg-white rounded-xl text-slate-600 font-semibold text-[16px] transition-all duration-200 hover:border-blue-200 hover:shadow-sm";

  return (
    <div className="animate-fade-in-up my-6 flex w-full items-start justify-between gap-6">
      {/* LEFT */}
      <div className="flex flex-1 flex-col gap-4">
        {/* TOP */}
        <div className="flex w-full items-center gap-8">
          <div className="flex flex-1 items-center gap-4">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-2">
              <Image src="/store.png" alt="logo" width={18} height={18} />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">{storeName}</h2>
          </div>

          <div className="flex gap-2">
            <div className={`${pill} w-50 px-2 py-2 text-center`}>
              <span className="font-mono-nums text-slate-900">{totalProducts}</span>{" "}
              Total Products
            </div>
            <div className={`${pill} w-50 px-2 py-2 text-center`}>
              <span className="font-mono-nums text-emerald-600">
                {activeProducts}
              </span>{" "}
              Active Products
            </div>
          </div>
        </div>

        {/* INFO ROW */}
        <div className="flex w-full justify-center gap-4">
          <div
            className={`${pill} flex flex-1 flex-col items-center justify-center px-3 py-2 text-center`}
          >
            Merchant ID:{" "}
            <span className="font-mono-nums text-slate-900">{merchantId}</span>
          </div>

          {/* rating */}
          <div className="flex flex-col items-center rounded-lg border border-slate-200 bg-white px-3 py-2">
            <div className="text-[16px] font-semibold text-slate-600">Rating</div>
            <div className="flex gap-2">
              {[1, 2, 3, 4].map((_, i) => (
                <Star key={i} size={16} fill="#FACC15" stroke="#FACC15" />
              ))}
            </div>
            <div className="font-mono-nums text-[12px] text-slate-400">
              {reviews} reviews
            </div>
          </div>

          <div className={`${pill} flex-1 px-3 py-2 text-center`}>
            Since:
            <br />
            <span className="font-mono-nums text-slate-900">{since}</span>
          </div>

          <div className="flex items-center gap-2">
            {/* Location */}
            <div className="flex h-11 min-w-35 items-center justify-center rounded-xl border border-slate-200 bg-white px-6 text-[16px] font-semibold text-slate-600">
              {location}
            </div>

            {/* Status */}
            <div className="flex h-11 min-w-35 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 px-6 text-[16px] font-semibold text-emerald-600">
              {status}
            </div>

            {/* Plan */}
            <div className="flex h-11 min-w-35 items-center justify-center rounded-xl border border-amber-200 bg-amber-50 px-6 text-[16px] font-semibold text-amber-600">
              {plan}
            </div>
          </div>
        </div>
      </div>

      {/* BUTTON */}
      <button className="press flex h-12 items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 shadow-[0_8px_20px_-6px_rgba(37,99,235,0.5)] transition-all hover:shadow-[0_10px_26px_-6px_rgba(37,99,235,0.65)]">
        <FileText size={20} className="text-white" />
        <span className="text-[18px] font-bold text-white">Generate Report</span>
      </button>
    </div>
  );
}
