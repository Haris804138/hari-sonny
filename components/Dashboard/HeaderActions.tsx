"use client";

import { Search, Bell, ChevronDown } from "lucide-react";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { productsData, Product } from "@/data/dummyProducts";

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
  const [showNotificationToast, setShowNotificationToast] = useState(false);
  
  const [internalQuery, setInternalQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const currentQuery = searchValue !== undefined ? searchValue : internalQuery;

  const handleSearch = () => {
    const q = currentQuery.trim().toLowerCase();
    if (!q) {
      setShowDropdown(false);
      return;
    }
    
    const results = productsData.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.id.toString().includes(q)
    );
    setSearchResults(results);
    setShowDropdown(true);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="flex items-center gap-4">
      {/* Search */}
      <div className="relative" ref={dropdownRef}>
        <input
          type="text"
          placeholder={searchPlaceholder}
          value={currentQuery}
          onChange={(e) => {
            setInternalQuery(e.target.value);
            onSearchChange?.(e.target.value);
            // Hide dropdown if input becomes empty
            if (!e.target.value.trim()) setShowDropdown(false);
          }}
          onKeyDown={handleKeyDown}
          className="w-85 h-11.5 rounded-xl border border-gray-300 pl-5 pr-12 text-sm outline-none focus:border-[#3B82F6] focus:ring-2 focus:ring-blue-200 transition placeholder:text-gray-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-400"
        />

        <Search 
          className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-slate-400 cursor-pointer hover:text-blue-500 transition-colors" 
          onClick={handleSearch}
        />

        {/* Search Results Dropdown */}
        {showDropdown && (
          <div className="absolute top-full mt-2 w-full bg-white border border-gray-200 rounded-xl shadow-lg z-50 overflow-hidden dark:bg-slate-900 dark:border-slate-700">
            {searchResults.length > 0 ? (
              <ul className="max-h-64 overflow-y-auto py-2">
                {searchResults.map((product) => (
                  <li 
                    key={product.id}
                    onClick={() => {
                      setShowDropdown(false);
                      router.push(`/products/${product.id}`);
                    }}
                    className="px-4 py-2 hover:bg-gray-50 cursor-pointer flex items-center justify-between dark:hover:bg-slate-800"
                  >
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-[#161A21] dark:text-slate-100">{product.name}</span>
                      <span className="text-xs text-gray-500 dark:text-slate-400">SKU: {product.sku}</span>
                    </div>
                    <span className="text-sm font-semibold text-[#3B82F6]">{product.price}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="p-4 text-center text-sm text-gray-500 dark:text-slate-400">
                No results found
              </div>
            )}
          </div>
        )}
      </div>

      {/* Notification */}
      <div className="relative">
        <button
          onClick={() => setShowNotificationToast(true)}
          className="relative flex h-11.5 w-11.5 items-center justify-center rounded-full border border-gray-300 bg-white hover:bg-gray-100 transition dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700"
        >
          <Bell className="w-5 h-5 text-gray-700 dark:text-slate-300" />

          <span className="absolute top-3 right-3 h-2 w-2 rounded-full bg-red-500" />
        </button>

        {showNotificationToast && (
          <div className="absolute right-0 mt-2 w-56 rounded-lg border border-gray-200 bg-white p-3 text-sm shadow-lg dark:border-slate-700 dark:bg-slate-900">
            <p className="font-semibold text-[#161A21] dark:text-slate-100">New notification</p>
            <p className="mt-1 text-gray-500 dark:text-slate-400">You have 3 new product updates to review.</p>
            <button
              onClick={() => setShowNotificationToast(false)}
              className="mt-2 text-xs font-medium text-blue-600"
            >
              Close
            </button>
          </div>
        )}
      </div>

      {/* Profile */}
      <button className="flex items-center gap-3 rounded-xl border border-gray-300 bg-white px-4 py-2 hover:bg-gray-50 transition dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700">
        <Image
          src="/pic1.png"
          alt="Profile"
          width={42}
          height={42}
          className="rounded-full object-cover"
        />

        <div className="text-left leading-tight">
          <h3 className="text-[15px] font-semibold text-[#161A21] dark:text-slate-100">
            John Doe
          </h3>

          <p className="text-[13px] text-gray-500 dark:text-slate-400">
            Admin
          </p>
        </div>
        <ChevronDown className="w-4 h-4 text-gray-500 dark:text-slate-400" />
      </button>
    </div>
  );
}