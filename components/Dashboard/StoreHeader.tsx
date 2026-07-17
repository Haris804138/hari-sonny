import { FileText, MapPin, Star } from "lucide-react";
import Image from "next/image";

type StoreHeaderProps = Readonly<{
  storeName: string;
  totalProducts: number;
  activeProducts: number;
  merchantId: string;
  reviews: number;
  since: string;
  location: string;
  status: "Active" | "Inactive";
  plan: "Standard" | "Premium";
}>;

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
  return (
    <section className="rounded-[28px] border border-slate-200 bg-white/90 p-4 shadow-[0_14px_40px_rgba(15,23,42,0.06)] backdrop-blur md:p-6">
      <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
        <div className="flex flex-1 flex-col gap-4">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50">
                <Image src="/store.png" alt="store logo" width={20} height={20} />
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
                  Store profile
                </p>
                <h2 className="text-2xl font-bold text-slate-900">{storeName}</h2>
              </div>
            </div>

            <div className="grid gap-2 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-center text-sm font-semibold text-slate-700">
                {totalProducts} Total Products
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-center text-sm font-semibold text-slate-700">
                {activeProducts} Active Products
              </div>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-600">
              Merchant ID: <span className="text-slate-900">{merchantId}</span>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-center">
              <div className="text-sm font-semibold text-slate-600">Rating</div>
              <div className="mt-2 flex items-center justify-center gap-1.5">
                {[1, 2, 3, 4].map((star) => (
                  <Star key={star} size={15} fill="#FACC15" stroke="#FACC15" />
                ))}
              </div>
              <div className="mt-1 text-xs text-slate-500">{reviews} reviews</div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-600">
              Since: <span className="block text-slate-900">{since}</span>
            </div>

            <div className="flex flex-wrap gap-2 md:col-span-2 xl:col-span-1 xl:justify-end">
              <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700">
                <MapPin size={15} className="text-sky-600" />
                {location}
              </div>
              <div className="rounded-2xl bg-emerald-100 px-3 py-2 text-sm font-semibold text-emerald-700">
                {status}
              </div>
              <div className="rounded-2xl bg-amber-100 px-3 py-2 text-sm font-semibold text-amber-700">
                {plan}
              </div>
            </div>
          </div>
        </div>

        <button className="inline-flex items-center justify-center gap-2 rounded-2xl bg-sky-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700">
          <FileText size={18} />
          Generate Report
        </button>
      </div>
    </section>
  );
}
