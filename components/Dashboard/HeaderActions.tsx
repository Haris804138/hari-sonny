"use client";

import {
  Search,
  Bell,
  ChevronDown,
  Settings,
  LogOut,
  User,
  CheckCheck,
  Package,
  ShoppingCart,
  Star,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { clearSession, getUser } from "@/lib/api";
import { useToast } from "@/components/ui/Toast";

interface HeaderActionsProps {
  searchPlaceholder?: string;
}

const notifications = [
  { icon: ShoppingCart, color: "text-blue-600 bg-blue-50", title: "New order #1042", time: "2 min ago" },
  { icon: Star, color: "text-amber-600 bg-amber-50", title: "New 5-star review", time: "18 min ago" },
  { icon: Package, color: "text-emerald-600 bg-emerald-50", title: "Low stock: Desk Lamp", time: "1 hour ago" },
];

export default function HeaderActions({
  searchPlaceholder = "Search anything...",
}: HeaderActionsProps) {
  const router = useRouter();
  const toast = useToast();
  const [openNotif, setOpenNotif] = useState(false);
  const [openProfile, setOpenProfile] = useState(false);
  const [search, setSearch] = useState("");
  const [hasUnread, setHasUnread] = useState(true);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const currentUser = getUser();

  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && search.trim()) {
      toast.info(`Searching for “${search.trim()}”`);
    }
  };

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setOpenNotif(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setOpenProfile(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleLogout = () => {
    clearSession();
    router.push("/logout");
  };

  return (
    <div className="flex items-center gap-3">
      {/* Search */}
      <div className="group relative hidden md:block">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-blue-500" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={handleSearch}
          placeholder={searchPlaceholder}
          className="focus-ring h-11 w-72 rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm outline-none transition-all duration-200 placeholder:text-slate-400 focus:w-80 focus:border-blue-400"
        />
      </div>

      {/* Notification */}
      <div ref={notifRef} className="relative">
        <button
          onClick={() => {
            setOpenNotif(!openNotif);
            setOpenProfile(false);
          }}
          className="press relative flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-all hover:border-blue-300 hover:text-blue-600 hover:shadow-sm"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
          {hasUnread && (
            <span className="absolute right-2.5 top-2.5 flex h-2.5 w-2.5">
              <span className="ping-ring absolute inline-flex h-full w-full rounded-full text-rose-500" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-rose-500" />
            </span>
          )}
        </button>

        {openNotif && (
          <div className="animate-scale-in absolute right-0 z-50 mt-2 w-80 origin-top-right overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
              <h4 className="text-sm font-semibold text-slate-800">Notifications</h4>
              <button
                onClick={() => {
                  setHasUnread(false);
                  toast.success("All notifications marked as read");
                }}
                className="flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700"
              >
                <CheckCheck className="h-3.5 w-3.5" /> Mark all read
              </button>
            </div>
            <div className="max-h-80 overflow-y-auto">
              {notifications.map((n, i) => {
                const Icon = n.icon;
                return (
                  <div
                    key={i}
                    className="animate-fade-in-up flex cursor-pointer items-start gap-3 border-b border-slate-50 px-4 py-3 transition-colors hover:bg-slate-50"
                    style={{ animationDelay: `${i * 0.05}s` }}
                  >
                    <div className={`rounded-lg p-2 ${n.color}`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-slate-800">{n.title}</p>
                      <p className="text-xs text-slate-400">{n.time}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            <Link
              href="/reports"
              className="block bg-slate-50 py-2.5 text-center text-sm font-medium text-blue-600 transition-colors hover:bg-slate-100"
            >
              View all notifications
            </Link>
          </div>
        )}
      </div>

      {/* Profile */}
      <div ref={profileRef} className="relative">
        <button
          onClick={() => {
            setOpenProfile(!openProfile);
            setOpenNotif(false);
          }}
          className="press flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 transition-all hover:border-blue-300 hover:shadow-sm"
        >
          <Image
            src={currentUser?.profilePicture || "/pic1.png"}
            alt="Profile"
            width={38}
            height={38}
            className="h-9 w-9 rounded-lg object-cover ring-2 ring-blue-100"
          />
          <div className="hidden text-left leading-tight sm:block">
            <h3 className="text-sm font-semibold text-slate-800">{currentUser?.userName || "John Doe"}</h3>
            <p className="text-xs text-slate-400">{currentUser?.role || "Administrator"}</p>
          </div>
          <ChevronDown
            className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
              openProfile ? "rotate-180" : ""
            }`}
          />
        </button>

        {openProfile && (
          <div className="animate-scale-in absolute right-0 z-50 mt-2 w-56 origin-top-right overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
            <div className="border-b border-slate-100 bg-gradient-to-br from-blue-50 to-indigo-50 px-4 py-3">
              <p className="text-sm font-semibold text-slate-800">{currentUser?.userName || "John Doe"}</p>
              <p className="text-xs text-slate-500">{currentUser?.email || "john.doe@sonny.com"}</p>
            </div>
            <div className="p-1.5">
              {[
                { icon: User, label: "My Profile", href: "/settings" },
                { icon: Settings, label: "Settings", href: "/settings" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-600 transition-colors hover:bg-slate-50 hover:text-blue-600"
                  >
                    <Icon className="h-4 w-4" /> {item.label}
                  </Link>
                );
              })}
              <button
                onClick={handleLogout}
                className="mt-1 flex w-full items-center gap-3 rounded-lg border-t border-slate-100 px-3 py-2 text-sm text-rose-600 transition-colors hover:bg-rose-50"
              >
                <LogOut className="h-4 w-4" /> Log Out
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
