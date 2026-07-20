"use client"

import { BellDot, CalendarRange, Sparkles } from "lucide-react";
import HeaderActions from "./HeaderActions";

export default function Header() {
  return (
    <header className="relative overflow-hidden rounded-[30px] border border-sky-100 bg-gradient-to-r from-slate-950 via-sky-950 to-sky-900 px-5 py-5 text-white shadow-[0_18px_55px_rgba(15,23,42,0.18)] sm:px-6">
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

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-2 rounded-2xl bg-white/10 px-3 py-2 text-sm font-medium text-white/90 backdrop-blur">
            <CalendarRange size={16} className="text-sky-200" />
            This Month
          </div>

          <button className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-white transition hover:bg-white/15">
            <BellDot size={18} />
          </button>

          <HeaderActions />
        </div>
      </div>
    </header>
  );
}