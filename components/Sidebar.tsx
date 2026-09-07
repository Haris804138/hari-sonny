"use client";

import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  FileText,
  Settings,
  HelpCircle,
  LogOut,
  ChevronDown,
  PanelLeftClose,
  PanelLeftOpen,
  CreditCard,
  Star,
  Lock,
  ChevronRight,
  Shield,
  UserCog,
  Store,
  type LucideIcon,
} from "lucide-react";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import logo from "../public/image 1.png";
import { useRole } from "./context/RoleContext";
import { clearSession } from "@/lib/api";

type NavItem = {
  key: string;
  label: string;
  href: string;
  icon: LucideIcon;
  submenu?: { label: string; href: string }[];
};

const mainNav: NavItem[] = [
  { key: "dashboard", label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  {
    key: "products",
    label: "Products",
    href: "/products",
    icon: Package,
    submenu: [
      { label: "Product List", href: "/products" },
      { label: "Categories", href: "/products" },
      { label: "Inventory", href: "/products" },
    ],
  },
  {
    key: "orders",
    label: "Orders",
    href: "/orders",
    icon: ShoppingCart,
    submenu: [
      { label: "All Orders", href: "/orders" },
      { label: "Returns", href: "/orders/returns" },
      { label: "Order Tracking", href: "/orders/tracking" },
    ],
  },
  { key: "customers", label: "Customers", href: "/customers", icon: Users },
  { key: "vendors", label: "Vendors", href: "/vendors", icon: Store },
  { key: "review", label: "Review", href: "/review", icon: Star },
  { key: "payment", label: "Payment", href: "/payment", icon: CreditCard },
  { key: "reports", label: "Reports", href: "/reports", icon: FileText },
];

const accountNav: NavItem[] = [
  { key: "settings", label: "Settings", href: "/settings", icon: Settings },
  { key: "help", label: "Help", href: "/help", icon: HelpCircle },
  { key: "manage-user", label: "Manage Users", href: "/manage-user", icon: UserCog },
];

export default function Sidebar() {
  const [openMenu, setOpenMenu] = useState<string>("");
  const [collapsed, setCollapsed] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const { setRole } = useRole();

  const isActive = (href: string) =>
    pathname === href || (href !== "/dashboard" && pathname.startsWith(href));

  const toggleMenu = (menu: string) =>
    setOpenMenu(openMenu === menu ? "" : menu);

  const handleLogout = () => {
    setRole("super-admin");
    clearSession();
    router.push("/logout");
  };

  const NavLink = ({
    item,
    index,
  }: {
    item: NavItem;
    index: number;
  }) => {
    const active = isActive(item.href);
    const Icon = item.icon;
    const hasSub = !!item.submenu?.length;

    return (
      <div
        className="animate-fade-in-left"
        style={{ animationDelay: `${index * 0.04}s` }}
      >
        <div className="group relative">
          <Link
            href={item.href}
            onClick={() => hasSub && toggleMenu(item.key)}
            className={`relative flex items-center ${collapsed ? "justify-center" : "justify-between"} gap-3 rounded-xl px-3 py-2.5 transition-all duration-200
              ${
                active
                  ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-[0_6px_18px_-6px_rgba(37,99,235,0.6)]"
                  : "text-slate-600 hover:bg-white hover:text-blue-600 hover:shadow-sm"
              }`}
          >
            {/* active accent bar */}
            {active && !collapsed && (
              <span className="absolute -left-3 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-blue-600" />
            )}

            <div className="flex items-center gap-3">
              <Icon
                className={`h-5 w-5 shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                  active ? "text-white" : ""
                }`}
              />
              {!collapsed && (
                <span className="whitespace-nowrap text-sm font-semibold">
                  {item.label}
                </span>
              )}
            </div>

            {!collapsed && hasSub && (
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-300 ${
                  openMenu === item.key ? "rotate-180" : ""
                }`}
              />
            )}
          </Link>

          {/* Tooltip when collapsed */}
          {collapsed && (
            <span className="pointer-events-none absolute left-full top-1/2 z-50 ml-3 -translate-y-1/2 scale-95 whitespace-nowrap rounded-lg bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg transition-all duration-150 group-hover:scale-100 group-hover:opacity-100">
              {item.label}
            </span>
          )}
        </div>

        {/* Submenu */}
        {!collapsed && hasSub && (
          <div
            className={`grid overflow-hidden transition-all duration-300 ease-out ${
              openMenu === item.key
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="min-h-0">
              <div className="ml-6 mt-1 space-y-0.5 border-l border-slate-200 pl-4">
                {item.submenu!.map((sub) => (
                  <Link
                    key={sub.label}
                    href={sub.href}
                    className="block rounded-md px-2 py-1.5 text-sm text-slate-500 transition-colors hover:bg-blue-50 hover:text-blue-600"
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      className={`flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC] shadow-sm transition-all duration-300 ease-in-out
      ${collapsed ? "w-20" : "w-68"}`}
    >
      {/* LOGO */}
      <div className="flex h-16 items-center justify-between border-b border-slate-200 px-4">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 p-0.5 shadow-md">
            <Image
              src={logo}
              alt="SONNY Logo"
              width={36}
              height={36}
              className="rounded-md bg-white"
            />
          </div>
          {!collapsed && (
            <span className="animate-fade-in whitespace-nowrap text-[15px] font-bold text-slate-800">
              SONNY <span className="text-blue-600">Admin</span>
            </span>
          )}
        </div>

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="press flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-white hover:text-blue-600"
          aria-label="Toggle sidebar"
        >
          {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
        </button>
      </div>

      {/* MENU */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {!collapsed && (
          <p className="mb-2 px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Main
          </p>
        )}
        {mainNav.map((item, i) => (
          <NavLink key={item.key} item={item} index={i} />
        ))}

        {/* ACCOUNT */}
        {!collapsed && (
          <p className="mb-2 mt-5 px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Account
          </p>
        )}
        {collapsed && <div className="my-3 border-t border-slate-200" />}

        <NavLink item={accountNav[0]} index={mainNav.length} />

        {/* ROLES with dropdown */}
        <div className="group relative animate-fade-in-left" style={{ animationDelay: `${(mainNav.length + 1) * 0.04}s` }}>
          <button
            onClick={() => toggleMenu("roles")}
            className={`flex w-full items-center ${collapsed ? "justify-center" : "justify-between"} gap-3 rounded-xl px-3 py-2.5 text-slate-600 transition-all duration-200 hover:bg-white hover:text-blue-600 hover:shadow-sm`}
          >
            <div className="flex items-center gap-3">
              <Shield className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:scale-110" />
              {!collapsed && <span className="text-sm font-semibold">Roles</span>}
            </div>
            {!collapsed && (
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-300 ${
                  openMenu === "roles" ? "rotate-180" : ""
                }`}
              />
            )}
          </button>

          {!collapsed && (
            <div
              className={`grid overflow-hidden transition-all duration-300 ease-out ${
                openMenu === "roles"
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="min-h-0">
                <div className="mt-2 space-y-2 px-1 pb-1">
                  <div
                    onClick={() => setRole("super-admin")}
                    className="flex cursor-pointer items-center justify-between rounded-xl bg-slate-100 px-3 py-2.5 transition-colors hover:bg-slate-200"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-800">Super Admin</p>
                      <p className="text-[10px] font-medium uppercase tracking-wide text-slate-400">System Role</p>
                    </div>
                    <Lock className="h-4 w-4 text-slate-400" />
                  </div>

                  <div
                    onClick={() => setRole("admin")}
                    className="flex cursor-pointer items-center justify-between rounded-xl border-l-4 border-blue-500 bg-blue-50 px-3 py-2.5 transition-colors hover:bg-blue-100"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-800">Admin</p>
                      <p className="text-[10px] font-medium uppercase tracking-wide text-slate-400">Custom Role</p>
                    </div>
                    <ChevronRight className="h-4 w-4 text-slate-400" />
                  </div>

                  <Link href="/roles" className="block rounded-md px-3 py-1.5 text-sm text-slate-500 transition-colors hover:text-blue-600">
                    Editor
                  </Link>
                  <Link href="/roles" className="block rounded-md px-3 py-1.5 text-sm text-slate-500 transition-colors hover:text-blue-600">
                    Viewer
                  </Link>
                  <Link
                    href="/roles"
                    className="block rounded-lg border border-slate-200 py-2 text-center text-sm font-medium text-slate-600 transition-colors hover:border-blue-400 hover:bg-blue-50 hover:text-blue-600"
                  >
                    + Create New Role
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>

        <NavLink item={accountNav[1]} index={mainNav.length + 2} />
        <NavLink item={accountNav[2]} index={mainNav.length + 3} />
      </nav>

      {/* LOGOUT */}
      <div className="border-t border-slate-200 p-3">
        <button
          type="button"
          onClick={handleLogout}
          className={`press group flex w-full items-center ${collapsed ? "justify-center" : ""} gap-3 rounded-xl px-3 py-2.5 text-slate-600 transition-all duration-200 hover:bg-red-50 hover:text-red-600`}
        >
          <LogOut className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5" />
          {!collapsed && <span className="text-sm font-semibold">Log Out</span>}
        </button>
      </div>
    </div>
  );
}
