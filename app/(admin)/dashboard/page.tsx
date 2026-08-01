import Link from 'next/link';
import React from 'react';
import { ArrowRight, Sparkles, TrendingUp, ShieldCheck } from 'lucide-react';

const categories = [
  {
    title: "Men's Collection",
    description: 'Tailored essentials, elevated staples, and sharp seasonal demand.',
    href: '/dashboard/men',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80',
    accent: 'from-slate-900 via-slate-800 to-slate-700',
  },
  {
    title: "Women's Collection",
    description: 'Modern silhouettes, premium textures, and high-conversion pieces.',
    href: '/dashboard/women',
    image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80',
    accent: 'from-rose-700 via-fuchsia-700 to-violet-700',
  },
];

const highlights = [
  { title: 'Curated storefront', icon: Sparkles },
  { title: 'Visual inventory insights', icon: TrendingUp },
  { title: 'Premium premium feel', icon: ShieldCheck },
];

const page = () => {
  return (
    <div className="min-h-screen bg-transparent px-2 py-3 sm:px-4 lg:px-6">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <section className="overflow-hidden rounded-[36px] border border-white/70 bg-white/80 shadow-[0_24px_70px_rgba(15,23,42,0.08)] backdrop-blur">
          <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="flex flex-col justify-between bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 p-8 text-white sm:p-10 lg:p-12">
              <div className="space-y-5">
                <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm font-medium text-slate-100">
                  <Sparkles size={16} />
                  New retail experience
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.38em] text-slate-400">Premium storefront</p>
                  <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Shopping Online New York</h1>
                </div>
                <p className="max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
                  Discover curated fashion stories through immersive category spaces designed for modern retail teams.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {highlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-2 text-sm text-slate-100">
                      <Icon size={16} />
                      {item.title}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="relative min-h-[320px] sm:min-h-[420px]">
              <img
                src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1400&q=80"
                alt="ShopOnNine product environment"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/15 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 rounded-[24px] border border-white/20 bg-white/15 p-4 backdrop-blur-md">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.36em] text-slate-200">Featured launch</p>
                    <p className="mt-1 text-lg font-semibold text-white">Seasonal edit is live</p>
                  </div>
                  <div className="rounded-full bg-emerald-400/90 px-3 py-1 text-sm font-semibold text-slate-950">
                    24h view
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-5 lg:grid-cols-2">
          {categories.map((category) => (
            <Link
              key={category.title}
              href={category.href}
              className="group relative overflow-hidden rounded-[32px] border border-slate-200/80 bg-white/85 shadow-[0_18px_45px_rgba(15,23,42,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(15,23,42,0.12)]"
            >
              <div className="relative h-[360px] overflow-hidden">
                <img src={category.image} alt={category.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                <div className={`absolute inset-0 bg-gradient-to-br ${category.accent} opacity-70`} />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-8">
                  <div className="flex items-center justify-between">
                    <div className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm font-medium text-white backdrop-blur">
                      Curated view
                    </div>
                    <div className="rounded-full bg-white/15 p-2 text-white backdrop-blur">
                      <ArrowRight size={18} />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h2 className="text-3xl font-semibold text-white sm:text-4xl">{category.title}</h2>
                    <p className="max-w-md text-sm leading-7 text-slate-200 sm:text-base">{category.description}</p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </section>
      </div>
    </div>
  );
};

export default page;