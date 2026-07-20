"use client"

import HeaderActions from "./HeaderActions"


export default function Header() {
  return (
    <header className=" px-6 py-4 flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold text-[#161A21] dark:text-slate-100">Dashboard</h1>
        <p className="text-sm text-gray-500 dark:text-slate-400">Business performance overview</p>
      </div>

      <HeaderActions/>
    </header>
  )
}