"use client";

import { ChevronDown, Plus } from "lucide-react";
import Image from "next/image";

export default function HeaderActions() {
  return (
    <div className="flex flex-wrap items-center justify-end gap-3 min-w-0">
      <button className="inline-flex min-w-0 items-center gap-2 rounded-2xl bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:bg-slate-200">
        <Plus size={14} />
        Add product
      </button>

      <button className="flex min-w-0 items-center gap-3 rounded-xl border border-gray-300 bg-white px-4 py-2 hover:bg-gray-50 transition">
        <Image
          src="/pic1.png"
          alt="Profile"
          width={42}
          height={42}
          className="rounded-full object-cover"
        />

        <div className="text-left leading-tight">
          <h3 className="text-[15px] font-semibold text-[#161A21]">
            John Doe
          </h3>

          <p className="text-[13px] text-gray-500">
            Admin
          </p>
        </div>

        <ChevronDown className="w-4 h-4 text-gray-500" />
      </button>
    </div>
  );
}