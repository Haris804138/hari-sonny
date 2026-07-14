"use client";

import { ChevronDown } from "lucide-react";
import Image from "next/image";

interface HeaderActionsProps {
  searchPlaceholder?: string;
}

export default function HeaderActions({
  searchPlaceholder = "Search",
}: HeaderActionsProps) {
  return (
    <div className="flex items-center gap-4">
      {/* Profile */}
      <button className="flex items-center gap-3 rounded-xl border border-gray-300 bg-white px-4 py-2 hover:bg-gray-50 transition">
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