"use client"

import HeaderActions from "./HeaderActions"

export default function Header() {
  return (
    <header className="animate-fade-in-down sticky top-0 z-30 flex items-center justify-between border-b border-slate-200/70 bg-white/70 px-6 py-4 backdrop-blur-md">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Dashboard
        </h1>
        <p className="text-sm text-slate-500">
          Welcome back 👋 Here&apos;s your business at a glance
        </p>
      </div>

      <HeaderActions />
    </header>
  )
}
