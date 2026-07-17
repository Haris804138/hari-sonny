"use client"

import HeaderActions from "./HeaderActions";

export default function Header() {
  return (
    <header className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white/90 px-4 py-4 shadow-[0_10px_35px_rgba(15,23,42,0.05)] backdrop-blur sm:flex-row sm:items-center sm:justify-between sm:px-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Dashboard</h1>
        <p className="text-sm text-slate-500">Business performance overview</p>
      </div>

      <HeaderActions />
    </header>
  );
}