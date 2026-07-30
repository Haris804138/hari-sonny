import Link from 'next/link';
import { ArrowLeft, ArrowRight, Sparkles, TrendingUp, PackageCheck, Boxes, AlertTriangle } from 'lucide-react';
import type { ReactNode } from 'react';

type Metric = {
  title: string;
  value: string;
  caption: string;
  image: string;
  accent: string;
  progress: number;
  icon: ReactNode;
};

type Product = {
  name: string;
  sku: string;
  availability: string;
  image: string;
  tone: string;
};

type CategoryDashboardProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  heroImage: string;
  metrics: Metric[];
  products: Product[];
  backHref: string;
};

export default function CategoryDashboard({
  eyebrow,
  title,
  subtitle,
  description,
  heroImage,
  metrics,
  products,
  backHref,
}: CategoryDashboardProps) {
  return (
    <div className="min-h-screen bg-transparent px-4 py-5 md:px-6 md:py-6">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <Link
          href={backHref}
          className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-medium text-slate-600 shadow-sm transition hover:-translate-y-0.5 hover:bg-white"
        >
          <ArrowLeft size={16} />
          Back to storefront
        </Link>

        <section className="animate-[fadeUp_0.7s_ease-out] overflow-hidden rounded-[2rem] border border-white/70 bg-white/80 shadow-[0_25px_80px_-35px_rgba(15,23,42,0.35)] backdrop-blur-xl">
          <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="flex flex-col justify-between p-8 md:p-10">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-white">
                  <Sparkles size={14} />
                  {eyebrow}
                </div>
                <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 md:text-5xl">
                  {title}
                </h1>
                <p className="mt-3 text-lg text-slate-600">{subtitle}</p>
                <p className="mt-4 max-w-xl text-sm leading-7 text-slate-500">{description}</p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                  <div className="flex items-center gap-2 font-semibold">
                    <TrendingUp size={16} />
                    Trending now
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
                  Fresh inventory live
                </div>
              </div>
            </div>

            <div className="relative min-h-[320px] bg-slate-950">
              <img src={heroImage} alt={title} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-900/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-300">Editorial curation</p>
                <p className="mt-2 text-2xl font-semibold">Signature pieces, refined for modern wardrobes.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-4 lg:grid-cols-2">
          {metrics.map((metric, index) => (
            <article
              key={metric.title}
              className={`animate-[fadeUp_0.7s_ease-out] rounded-[1.6rem] border border-slate-200 bg-white/90 p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl ${index % 2 === 0 ? 'lg:translate-y-2' : ''}`}
            >
              <div className="flex items-start justify-between">
                <div className={`rounded-2xl border px-3 py-2 text-sm font-semibold ${metric.accent}`}>
                  {metric.title}
                </div>
                <div className="rounded-2xl bg-slate-900/5 p-2 text-slate-700">{metric.icon}</div>
              </div>

              <div className="mt-5 flex items-center gap-4">
                <img src={metric.image} alt={metric.title} className="h-16 w-16 rounded-2xl object-cover" />
                <div>
                  <p className="text-3xl font-semibold text-slate-900">{metric.value}</p>
                  <p className="text-sm text-slate-500">{metric.caption}</p>
                </div>
              </div>

              <div className="mt-5 h-2 rounded-full bg-slate-100">
                <div className="h-2 rounded-full bg-gradient-to-r from-slate-900 via-slate-700 to-slate-500" style={{ width: `${metric.progress}%` }} />
              </div>
            </article>
          ))}
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-[2rem] border border-slate-200 bg-slate-950 p-6 text-white shadow-[0_25px_80px_-35px_rgba(15,23,42,0.55)]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Inventory pulse</p>
                <h2 className="mt-2 text-2xl font-semibold">Best performing drops</h2>
              </div>
              <div className="rounded-full bg-white/10 px-3 py-1 text-sm text-slate-200">Live</div>
            </div>

            <div className="mt-6 space-y-4">
              {products.map((product) => (
                <div key={product.name} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center gap-3">
                    <img src={product.image} alt={product.name} className="h-12 w-12 rounded-2xl object-cover" />
                    <div>
                      <p className="font-medium">{product.name}</p>
                      <p className="text-sm text-slate-400">{product.sku}</p>
                    </div>
                  </div>
                  <div className={`rounded-full px-3 py-1 text-sm ${product.tone}`}>
                    {product.availability}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white/90 p-6 shadow-sm">
            <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">
              <Boxes size={16} />
              Status overview
            </div>
            <div className="mt-6 space-y-4">
              <div className="rounded-[1.4rem] border border-emerald-200 bg-emerald-50/70 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="rounded-2xl bg-emerald-500/15 p-2 text-emerald-700"><PackageCheck size={18} /></div>
                    <div>
                      <p className="font-semibold text-slate-900">Healthy restock</p>
                      <p className="text-sm text-slate-600">Most styles remain comfortably stocked</p>
                    </div>
                  </div>
                  <span className="text-xl font-semibold text-emerald-700">92%</span>
                </div>
              </div>

              <div className="rounded-[1.4rem] border border-amber-200 bg-amber-50/70 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="rounded-2xl bg-amber-500/15 p-2 text-amber-700"><AlertTriangle size={18} /></div>
                    <div>
                      <p className="font-semibold text-slate-900">Watchlist</p>
                      <p className="text-sm text-slate-600">A few premium sizes need replenishment</p>
                    </div>
                  </div>
                  <span className="text-xl font-semibold text-amber-700">8%</span>
                </div>
              </div>

              <div className="rounded-[1.4rem] border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-slate-900">Next launch</p>
                    <p className="text-sm text-slate-600">New arrivals drop this evening</p>
                  </div>
                  <div className="rounded-full bg-slate-900 px-3 py-1 text-sm font-medium text-white">09:00</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
