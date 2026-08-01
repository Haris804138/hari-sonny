import Link from 'next/link';
import { ArrowRight, AlertTriangle, PackageCheck, Sparkles, TrendingUp } from 'lucide-react';

type ProductStatus = {
  name: string;
  image: string;
  status: 'Live' | 'Trending' | 'Restock' | 'Low stock';
  stock: number;
  sold: number;
  active: number;
  outOfStock: number;
};

type CategoryShowcaseProps = {
  category: 'Men' | 'Women';
  title: string;
  intro: string;
  heroImage: string;
  accent: string;
  products: ProductStatus[];
};

const metricCards = [
  { key: 'active', label: 'Active', icon: PackageCheck, color: 'from-emerald-500 to-lime-500' },
  { key: 'sold', label: 'Sold', icon: TrendingUp, color: 'from-cyan-500 to-blue-500' },
  { key: 'stock', label: 'Stock', icon: Sparkles, color: 'from-violet-500 to-fuchsia-500' },
  { key: 'out', label: 'Out', icon: AlertTriangle, color: 'from-amber-500 to-orange-500' },
] as const;

export default function CategoryShowcase({
  category,
  title,
  intro,
  heroImage,
  accent,
  products,
}: CategoryShowcaseProps) {
  const totalActive = products.reduce((sum, item) => sum + item.active, 0);
  const totalSold = products.reduce((sum, item) => sum + item.sold, 0);
  const totalStock = products.reduce((sum, item) => sum + item.stock, 0);
  const totalOut = products.reduce((sum, item) => sum + item.outOfStock, 0);

  return (
    <div className="min-h-screen bg-transparent px-2 py-3 sm:px-4 lg:px-6">
      <div className="mx-auto flex max-w-7xl flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[28px] border border-white/70 bg-white/75 px-4 py-3 shadow-[0_18px_45px_rgba(15,23,42,0.06)] backdrop-blur">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-500">{category} Collection</p>
            <h2 className="text-2xl font-semibold text-slate-900">{title}</h2>
          </div>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-950 px-4 py-2 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-slate-800"
          >
            Back to storefront
            <ArrowRight size={16} />
          </Link>
        </div>

        <section className="overflow-hidden rounded-[32px] border border-white/70 bg-white/80 shadow-[0_25px_70px_rgba(15,23,42,0.08)] backdrop-blur">
          <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="relative min-h-[320px] bg-slate-950 p-8 sm:p-10 lg:p-12">
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent" />
              <div className="relative z-10 flex h-full flex-col justify-between">
                <div className="max-w-xl space-y-4">
                  <div className={`inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-sm font-medium text-white/90 ${accent}`}>
                    <Sparkles size={16} />
                    Premium curation
                  </div>
                  <h3 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">{intro}</h3>
                  <p className="max-w-lg text-sm leading-7 text-slate-300 sm:text-base">
                    A refined view of demand, movement, and inventory for the {category.toLowerCase()} assortment.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <div className="rounded-full border border-white/20 bg-white/10 px-3 py-2 text-sm text-white/80">
                    {products.length} featured styles
                  </div>
                  <div className="rounded-full border border-white/20 bg-white/10 px-3 py-2 text-sm text-white/80">
                    {totalSold} units moved
                  </div>
                </div>
              </div>
            </div>

            <div className="relative min-h-[320px]">
              <img src={heroImage} alt={`${category} collection`} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 rounded-[24px] border border-white/20 bg-white/15 p-4 backdrop-blur-md">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-slate-200">Live pulse</p>
                    <p className="text-lg font-semibold text-white">{title} trend map</p>
                  </div>
                  <div className="rounded-full bg-emerald-500/90 px-3 py-1 text-sm font-semibold text-white">
                    +12.8%
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            {metricCards.map((metric, index) => {
              const value = metric.key === 'active'
                ? totalActive
                : metric.key === 'sold'
                  ? totalSold
                  : metric.key === 'stock'
                    ? totalStock
                    : totalOut;

              return (
                <div
                  key={metric.key}
                  className="group rounded-[24px] border border-slate-200/80 bg-white/80 p-4 shadow-[0_12px_35px_rgba(15,23,42,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(15,23,42,0.1)]"
                >
                  <div className={`inline-flex rounded-2xl bg-gradient-to-br ${metric.color} p-2 text-white`}>
                    <metric.icon size={18} />
                  </div>
                  <div className="mt-4 flex items-end justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium text-slate-500">{metric.label}</p>
                      <p className="text-3xl font-semibold text-slate-900">{value}</p>
                    </div>
                    <div className="h-12 w-12 rounded-2xl border border-slate-200 bg-slate-50 p-2">
                      <div className="h-full rounded-xl bg-gradient-to-br from-slate-900 to-slate-600" />
                    </div>
                  </div>
                  <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
                    <div className={`h-full rounded-full bg-gradient-to-r ${metric.color}`} style={{ width: `${Math.min(100, 55 + index * 10)}%` }} />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="rounded-[28px] border border-slate-200/80 bg-slate-950 p-5 text-white shadow-[0_20px_60px_rgba(15,23,42,0.18)]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Inventory feel</p>
                <h4 className="mt-1 text-xl font-semibold">Visual demand map</h4>
              </div>
              <div className="rounded-full bg-white/10 px-3 py-1 text-sm text-slate-200">Balanced</div>
            </div>
            <div className="mt-6 space-y-3">
              {products.slice(0, 3).map((item, index) => (
                <div key={item.name} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3">
                  <img src={item.image} alt={item.name} className="h-12 w-12 rounded-xl object-cover" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold">{item.name}</p>
                      <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[11px] uppercase tracking-[0.24em] text-emerald-300">
                        {item.status}
                      </span>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-800">
                      <div className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-500" style={{ width: `${Math.min(100, 45 + index * 15)}%` }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="rounded-[32px] border border-slate-200/80 bg-white/80 p-4 shadow-[0_18px_45px_rgba(15,23,42,0.05)] backdrop-blur sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Product pulse</p>
              <h4 className="text-xl font-semibold text-slate-900">Selected styles at a glance</h4>
            </div>
            <div className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm text-slate-600">
              {products.length} highlights
            </div>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {products.map((item) => (
              <div key={item.name} className="overflow-hidden rounded-[24px] border border-slate-200 bg-slate-50 transition hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(15,23,42,0.08)]">
                <img src={item.image} alt={item.name} className="h-36 w-full object-cover" />
                <div className="p-4">
                  <div className="flex items-center justify-between gap-3">
                    <h5 className="text-base font-semibold text-slate-900">{item.name}</h5>
                    <span className="rounded-full bg-slate-900 px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.24em] text-slate-100">
                      {item.status}
                    </span>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-sm text-slate-600">
                    <span>{item.active} active</span>
                    <span>{item.sold} sold</span>
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200">
                    <div className="h-full rounded-full bg-gradient-to-r from-slate-900 to-slate-500" style={{ width: `${Math.min(100, (item.stock / (item.stock + item.outOfStock)) * 100)}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
