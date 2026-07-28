"use client"

import { CalendarRange, Sparkles } from "lucide-react";
import HeaderActions from "./HeaderActions";

export default function Header() {
  return (
    <header className="relative overflow-hidden rounded-[30px] border border-sky-100 bg-linear-to-r from-slate-950 via-sky-950 to-sky-900 px-5 py-5 text-white shadow-[0_18px_55px_rgba(15,23,42,0.18)] sm:px-6">
      <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-sky-400/25 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-28 w-28 rounded-full bg-cyan-300/10 blur-3xl" />

      <div className="relative flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-sky-100 backdrop-blur">
            <Sparkles size={14} />
            Executive overview
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">Dashboard</h1>
          <p className="mt-1 text-sm text-sky-100/85">Business performance overview and store insights</p>
        </div>

        <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] min-w-0">
          <div className="grid gap-3 sm:grid-cols-2 min-w-0">
            <div className="rounded-3xl bg-white/10 px-4 py-3 text-sm text-slate-100 min-w-0">
              <span className="block text-xs uppercase tracking-[0.24em] text-sky-100/70">Revenue growth</span>
              <span className="mt-1 block text-xl font-semibold">+18.3%</span>
            </div>
            <div className="rounded-3xl bg-white/10 px-4 py-3 text-sm text-slate-100 min-w-0">
              <span className="block text-xs uppercase tracking-[0.24em] text-sky-100/70">Orders fulfilled</span>
              <span className="mt-1 block text-xl font-semibold">1.2K</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 min-w-0">
            <div className="inline-flex flex-shrink-0 items-center gap-2 rounded-2xl bg-white/10 px-3 py-2 text-sm font-medium text-white/90 backdrop-blur">
              <CalendarRange size={16} className="text-sky-200" />
              This Month
            </div>

            <div className="min-w-0">
              <HeaderActions />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}