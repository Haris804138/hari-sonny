import { FileText, MapPin, Star, Store, ShieldCheck } from "lucide-react";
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
    <section className="overflow-hidden rounded-[30px] border border-slate-200 bg-white shadow-[0_18px_55px_rgba(15,23,42,0.06)]">
      <div className="bg-gradient-to-r from-sky-600 via-cyan-500 to-blue-700 px-5 py-5 text-white md:px-6 md:py-6">
        <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-1 flex-col gap-4">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25 backdrop-blur">
                  <Image src="/store.png" alt="store logo" width={24} height={24} />
                </div>

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-sky-100">
                    Store profile
                  </p>
                  <h2 className="text-2xl font-bold text-white">{storeName}</h2>
                </div>
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                <div className="rounded-2xl bg-white/15 px-4 py-3 text-center text-sm font-semibold text-white/95 backdrop-blur">
                  {totalProducts} Total Products
                </div>
                <div className="rounded-2xl bg-white/15 px-4 py-3 text-center text-sm font-semibold text-white/95 backdrop-blur">
                  {activeProducts} Active Products
                </div>
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
              <div className="rounded-2xl bg-white/12 px-4 py-3 text-sm font-semibold text-sky-50 backdrop-blur">
                Merchant ID: <span className="text-white">{merchantId}</span>
              </div>

              <div className="rounded-2xl bg-white/12 px-4 py-3 text-center backdrop-blur">
                <div className="text-sm font-semibold text-sky-50">Rating</div>
                <div className="mt-2 flex items-center justify-center gap-1.5">
                  {[1, 2, 3, 4].map((star) => (
                    <Star key={star} size={15} fill="#FDE68A" stroke="#FDE68A" />
                  ))}
                </div>
                <div className="mt-1 text-xs text-sky-100">{reviews} reviews</div>
              </div>

              <div className="rounded-2xl bg-white/12 px-4 py-3 text-sm font-semibold text-sky-50 backdrop-blur">
                Since: <span className="block text-white">{since}</span>
              </div>

              <div className="flex flex-wrap gap-2 md:col-span-2 xl:col-span-1 xl:justify-end">
                <div className="flex items-center gap-2 rounded-2xl bg-white/15 px-3 py-2 text-sm font-semibold text-white backdrop-blur">
                  <MapPin size={15} className="text-sky-100" />
                  {location}
                </div>
                <div className="rounded-2xl bg-emerald-100 px-3 py-2 text-sm font-semibold text-emerald-800">
                  {status}
                </div>
                <div className="rounded-2xl bg-amber-100 px-3 py-2 text-sm font-semibold text-amber-800">
                  {plan}
                </div>
              </div>
            </div>
          </div>

          <button className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-sky-700 shadow-sm transition hover:bg-sky-50">
            <FileText size={18} />
            Generate Report
          </button>
        </div>
      </div>

      <div className="grid gap-3 bg-slate-50 p-4 md:grid-cols-3 md:p-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
            <Store size={16} className="text-sky-600" />
            Store health
          </div>
          <p className="mt-3 text-[14px] text-slate-600">Strong product demand and healthy fulfillment performance.</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
            <ShieldCheck size={16} className="text-emerald-600" />
            Security status
          </div>
          <p className="mt-3 text-[14px] text-slate-600">Merchant account verified with real-time monitoring enabled.</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
            <Star size={16} className="text-amber-500" />
            Customer trust
          </div>
          <p className="mt-3 text-[14px] text-slate-600">{reviews} reviews with a consistent positive customer experience.</p>
        </div>
      </div>
    </section>
  );
}
