"use client";

import { Search, Bell, ChevronDown } from "lucide-react";
import Image from "next/image";

interface HeaderActionsProps {
  searchPlaceholder?: string;
  /** Optional controlled value for the search input */
  searchValue?: string;
  /** Optional change handler for controlled search input */
  onSearchChange?: (value: string) => void;
}

export default function HeaderActions({
  searchPlaceholder = "Search",
  searchValue,
  onSearchChange,
}: HeaderActionsProps) {
  return (
    <div className="flex items-center gap-4">
      {/* Search */}
      <div className="relative">
        <input
          type="text"
          placeholder={searchPlaceholder}
          value={searchValue}
          onChange={(e) => onSearchChange?.(e.target.value)}
          className="w-85 h-11.5 rounded-xl border border-gray-300 pl-5 pr-12 text-sm outline-none focus:border-[#3B82F6] focus:ring-2 focus:ring-blue-200 transition placeholder:text-gray-400"
        />

        <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
      </div>

      {/* Notification */}
      <button className="relative flex h-11.5 w-11.5 items-center justify-center rounded-full border border-gray-300 bg-white hover:bg-gray-100 transition">
        <Bell className="w-5 h-5 text-gray-700" />

        <span className="absolute top-3 right-3 h-2 w-2 rounded-full bg-red-500" />
      </button>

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