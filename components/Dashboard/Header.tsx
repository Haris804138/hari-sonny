"use client"

import HeaderActions from "./HeaderActions"

export default function Header() {
  return (
    <header className="flex items-center justify-between px-6 py-4">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-sm text-slate-500">Business performance overview</p>
      </div>

      <HeaderActions />
    </header>
  )
}
