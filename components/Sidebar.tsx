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
} from "lucide-react";

import Image from "next/image";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import logo from "../public/image 1.png";
import { useRole } from "./context/RoleContext";

const getActiveMenu = (path: string) => {
  if (path.startsWith("/dashboard")) return "dashboard";
  if (
    path.startsWith("/products") ||
    path.startsWith("/categories") ||
    path.startsWith("/inventory")
  ) {
    return "products";
  }
  if (path.startsWith("/orders")) return "orders";
  if (path.startsWith("/customers")) return "customers";
  if (path.startsWith("/review")) return "review";
  if (path.startsWith("/payment")) return "payment";
  if (path.startsWith("/reports")) return "reports";
  if (path.startsWith("/settings")) return "settings";
  if (path.startsWith("/roles")) return "roles";
  if (path.startsWith("/help")) return "help";
  if (path.startsWith("/manage-user")) return "manage-user";
  return "dashboard";
};
const getOpenMenu = (path: string) => {
  if (
    path.startsWith("/products") ||
    path.startsWith("/categories") ||
    path.startsWith("/inventory")
  ) {
    return "products";
  }
  if (path.startsWith("/orders")) return "orders";
  if (path.startsWith("/roles")) return "roles";
  return "";
};

const isAllOrdersActive = (path: string) => {
  return (
    path.startsWith("/orders") &&
    !path.startsWith("/orders/returns") &&
    !path.startsWith("/orders/tracking")
  );
};

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { setRole } = useRole();

  const [activeMenu, setActiveMenu] = useState<string>(() => getActiveMenu(pathname || "/dashboard"));
  const [openMenu, setOpenMenu] = useState<string>(() => getOpenMenu(pathname || ""));
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    if (pathname) {
      const nextActive = getActiveMenu(pathname);
      setActiveMenu(nextActive);

      if (nextActive !== activeMenu) {
        setOpenMenu(getOpenMenu(pathname));
      }
    }
  }, [pathname, activeMenu]);

  const toggleMenu = (menu: string) => {
    setOpenMenu(openMenu === menu ? "" : menu);
  };

  const handleLogout = () => {
    setRole("super-admin");
    if (typeof window !== "undefined") {
      window.localStorage.removeItem("adminSession");
      window.sessionStorage.removeItem("adminSession");
    }
    router.push("/logout");
  };
      <nav className="flex-1 px-3 py-4 space-y-1">
        {!collapsed && (
          <div className="text-xs text-gray-500 mb-1 font-semibold dark:text-slate-400">Main</div>
        )}

        {/* Dashboard */}
        <Link
          href="/dashboard"
          onClick={() => setActiveMenu("dashboard")}
          className={`flex items-center gap-3 px-3 py-2 rounded-lg mb-2 ${activeMenu === "dashboard"
            ? "bg-[#D8E6F4] text-[#3C87E9] dark:bg-slate-800 dark:text-slate-100"
            : "hover:bg-gray-50 text-gray-700 dark:hover:bg-slate-800 dark:text-slate-300"
            }`}
        >
          <LayoutDashboard className="w-5 h-5" />
          {!collapsed && (
            <span className={`font-medium ${activeMenu === "dashboard" ? "text-[#3C87E9]" : "text-[#161A21] dark:text-slate-100"}`}>
              Dashboard
            </span>
          )}
        </Link>

        {/* PRODUCTS */}
        <div>
          {!collapsed && (
            <div className="text-xs  text-gray-500 font-semibold dark:text-slate-400">Products</div>
          )}

          <button
            onClick={() => { toggleMenu("products"); setActiveMenu("products"); }}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg ${activeMenu === "products"
              ? "bg-[#D8E6F4] text-[#3C87E9] dark:bg-slate-800 dark:text-slate-100"
              : "hover:bg-gray-50 text-gray-700 dark:hover:bg-slate-800 dark:text-slate-300"
              }`}
          >
            <div className="flex items-center gap-3 font-semibold">
              <Package className="w-5 h-5" />
              {!collapsed && (
                <span className={activeMenu === "products" ? "text-[#3C87E9]" : "text-[#161A21] dark:text-slate-100"}>Products</span>
              )}
            </div>

            {!collapsed && (
              <ChevronDown className={`w-4 h-4 transition-transform ${openMenu === "products" ? "rotate-180" : ""} text-gray-500 dark:text-slate-400`} />
            )}
          </button>

          {!collapsed && openMenu === "products" && (
            <div className="ml-11 mt-1 space-y-1">
              <Link href="/products" className={`block text-sm py-1.5 hover:text-blue-600 transition-colors ${pathname?.startsWith("/products") ? "text-[#3C87E9] font-medium" : "text-gray-600 dark:text-slate-400"}`}>
                Product List
              </Link>
              <Link href="/categories" className={`block text-sm py-1.5 hover:text-blue-600 transition-colors ${pathname?.startsWith("/categories") ? "text-[#3C87E9] font-medium" : "text-gray-600 dark:text-slate-400"}`}>
                Categories
              </Link>
              <Link href="/inventory" className={`block text-sm py-1.5 hover:text-blue-600 transition-colors ${pathname?.startsWith("/inventory") ? "text-[#3C87E9] font-medium" : "text-gray-600 dark:text-slate-400"}`}>
                Inventory
              </Link>
            </div>
          )}
        </div>

        {/* ORDERS */}
        <div>
          {!collapsed && (
            <div className="text-xs text-[#161A21] font-semibold dark:text-slate-100">Orders</div>
          )}

          <button
            onClick={() => { toggleMenu("orders"); setActiveMenu("orders"); }}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg ${activeMenu === "orders"
              ? "bg-[#D8E6F4] text-[#3C87E9] dark:bg-slate-800 dark:text-slate-100"
              : "hover:bg-gray-50 text-gray-700 dark:hover:bg-slate-800 dark:text-slate-300"
              }`}
          >
            <div className="flex items-center gap-3 font-semibold">
              <ShoppingCart className="w-5 h-5" />
              {!collapsed && (
                <span className={activeMenu === "orders" ? "text-[#3C87E9]" : "text-[#161A21] dark:text-slate-100"}>Orders</span>
              )}
            </div>

            {!collapsed && (
              <ChevronDown className={`w-4 h-4 transition-transform ${openMenu === "orders" ? "rotate-180" : ""} text-gray-500 dark:text-slate-400`} />
            )}
          </button>

          {!collapsed && openMenu === "orders" && (
            <div className="ml-11 mt-1 space-y-1">
              <Link href="/orders" className={`block text-sm py-1.5 hover:text-blue-600 transition-colors ${isAllOrdersActive(pathname || "") ? "text-[#3C87E9] font-medium" : "text-gray-600 dark:text-slate-400"}`}>
                All Orders
              </Link>
              <Link href="/orders/returns" className={`block text-sm py-1.5 hover:text-blue-600 transition-colors ${pathname?.startsWith("/orders/returns") ? "text-[#3C87E9] font-medium" : "text-gray-600 dark:text-slate-400"}`}>
                Returns
              </Link>
              <Link href="/orders/tracking" className={`block text-sm py-1.5 hover:text-blue-600 transition-colors ${pathname?.startsWith("/orders/tracking") ? "text-[#3C87E9] font-medium" : "text-gray-600 dark:text-slate-400"}`}>
                Order Tracking
              </Link>
            </div>
          )}
        </div>

        {/* Customers */}
        <Link
          href="/customers"
          onClick={() => setActiveMenu("customers")}
          className={`flex items-center gap-3 px-3 py-2 font-semibold rounded-lg ${activeMenu === "customers"
            ? "bg-[#D8E6F4] text-[#3C87E9] dark:bg-slate-800 dark:text-slate-100"
            : "hover:bg-gray-50 text-gray-700 dark:hover:bg-slate-800 dark:text-slate-300"
            }`}
        >
          <Users className="w-5 h-5" />
          {!collapsed && (
            <span className={activeMenu === "customers" ? "text-[#3C87E9]" : "text-[#161A21] dark:text-slate-100"}>Customers</span>
          )}
        </Link>

        {/* Review */}
        <Link
          href="/review"
          onClick={() => setActiveMenu("review")}
          className={`flex items-center gap-3 px-3 py-2 font-semibold rounded-lg ${activeMenu === "review"
            ? "bg-[#D8E6F4] text-[#3C87E9] dark:bg-slate-800 dark:text-slate-100"
            : "hover:bg-gray-50 text-gray-700 dark:hover:bg-slate-800 dark:text-slate-300"
            }`}
        >
          <Star className="w-5 h-5" />
          {!collapsed && (
            <span className={activeMenu === "review" ? "text-[#3C87E9]" : "text-[#161A21] dark:text-slate-100"}>Review</span>
          )}
        </Link>

        {/* Payment */}
        <Link
          href="/payment"
          onClick={() => setActiveMenu("payment")}
          className={`flex items-center gap-3 px-3 py-2 font-semibold rounded-lg ${activeMenu === "payment"
            ? "bg-[#D8E6F4] text-[#3C87E9] dark:bg-slate-800 dark:text-slate-100"
            : "hover:bg-gray-50 text-gray-700 dark:hover:bg-slate-800 dark:text-slate-300"
            }`}
        >
          <CreditCard className="w-5 h-5" />
          {!collapsed && (
            <span className={activeMenu === "payment" ? "text-[#3C87E9]" : "text-[#161A21] dark:text-slate-100"}>Payment</span>
          )}
        </Link>

        {/* Reports */}
        <Link
          href="/reports"
          onClick={() => setActiveMenu("reports")}
          className={`flex items-center gap-3 px-3 py-2 font-semibold rounded-lg ${activeMenu === "reports"
            ? "bg-[#D8E6F4] text-[#3C87E9]"
            : "hover:bg-gray-50 text-gray-700"
            }`}
        >
          <FileText className="w-5 h-5" />
          {!collapsed && (
            <span className={activeMenu === "reports" ? "text-[#3C87E9]" : "text-[#161A21]"}>Reports</span>
          )}
        </Link>
      </nav>

      {/* BOTTOM */}
      <div>
        {!collapsed && (
          <div className="text-xs text-gray-500  font-semibold dark:text-slate-400">
            ACCOUNT
          </div>
        )}

        <Link
          href="/settings"
          onClick={() => setActiveMenu("settings")}
          className={`flex items-center gap-3 px-3 py-2 rounded-lg ${activeMenu === "settings"
            ? "bg-[#D8E6F4] text-[#3C87E9] dark:bg-slate-800 dark:text-slate-100"
            : "hover:bg-gray-50 text-gray-700 dark:hover:bg-slate-800 dark:text-slate-300"
            }`}
        >
          <Settings className="w-5 h-5" />
          {!collapsed && (
            <span className={`font-semibold ${activeMenu === "settings" ? "text-[#3C87E9]" : "text-[#161A21] dark:text-slate-100"}`}>
              Settings
            </span>
          )}
        </Link>


        {/* ROLES */}
        <div className="text-[#161A21]">


          <Link href="/roles"
            onClick={() => toggleMenu("roles")}
            className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-gray-100"
          >
            <div className="flex items-center gap-3">
              <Settings className="w-5 h-5" />
              {!collapsed && <span className="font-semibold">Roles</span>}
            </div>

            {!collapsed && (
              <ChevronDown
                className={`w-4 h-4 transition-transform ${openMenu === "roles" ? "rotate-180" : ""
                  }`}
              />
            )}
          </Link>

          {/* DROPDOWN */}
          {!collapsed && openMenu === "roles" && (
            <div className="mt-2 space-y-2">

              {/* SUPER ADMIN */}
              <div
                onClick={() => setRole("super-admin")}
                className="bg-gray-100 rounded-xl px-4 py-3 flex justify-between items-center cursor-pointer hover:bg-gray-200 dark:bg-slate-800 dark:hover:bg-slate-700"
              >
                <div>
                  <p className="text-sm font-medium">Super Admin</p>
                  <p className="text-xs text-gray-400">SYSTEM ROLE</p>
                </div>
                <Lock className="w-4 h-4 text-gray-400 dark:text-slate-400" />
              </div>

              {/* ADMIN */}
              <div
                onClick={() => setRole("admin")}
                className="bg-blue-100 border-l-4 border-blue-500 rounded-xl px-4 py-3 flex justify-between items-center cursor-pointer dark:bg-slate-800"
              >
                <div>
                  <p className="text-sm font-medium">Admin</p>
                  <p className="text-xs text-gray-400">CUSTOM ROLE</p>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400 dark:text-slate-400" />
              </div>

              {/* EDITOR */}
              <Link
                href="/roles"
                className="block px-4 py-2 text-gray-700 hover:text-blue-600 dark:text-slate-300"
              >
                Editor
              </Link>

              {/* VIEWER */}
              <Link
                href="/roles"
                className="block px-4 py-2 text-gray-700 hover:text-blue-600 dark:text-slate-300"
              >
                Viewer
              </Link>

              {/* CREATE ROLE */}
              <Link
                href="/roles"
                className="block text-center border rounded-lg py-2 text-sm text-gray-600 hover:bg-gray-50 dark:text-slate-300 dark:border-slate-700 dark:hover:bg-slate-800"
              >
                Create New Role
              </Link>

            </div>
          )}
        </div>

        <Link
          href="/help"
          onClick={() => setActiveMenu("help")}
          className={`flex items-center gap-3 px-3 py-2 rounded-lg ${activeMenu === "help"
            ? "bg-[#D8E6F4] text-[#3C87E9]"
            : "hover:bg-gray-50 text-gray-700"
            }`}
        >
          <HelpCircle className="w-5 h-5" />
          {!collapsed && (
            <span className={`font-semibold ${activeMenu === "help" ? "text-[#3C87E9]" : "text-[#161A21]"}`}>
              Help
            </span>
          )}
        </Link>

        <Link
          href="/manage-user"
          onClick={() => setActiveMenu("manage-user")}
          className={`flex items-center gap-3 px-3 py-2 rounded-lg ${activeMenu === "manage-user"
            ? "bg-blue-50 text-blue-600"
            : "hover:bg-gray-50 text-gray-700"
            }`}
        >
          <Image src="/users.png" alt="manage user" width={18} height={18} />
          {!collapsed && (
            <span className={`font-semibold ${activeMenu === "manage-user" ? "text-[#3C87E9]" : "text-[#161A21]"}`}>
              Manage Users
            </span>
          )}
        </Link>

        <div className="mt-auto p-3 border-t border-gray-200">
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-red-50 text-gray-700 hover:text-red-600 w-full transition-colors"
          >
            <LogOut className="w-5 h-5" />
            {!collapsed && (
              <span className="font-semibold text-[#161A21]">
                Log Out
              </span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}