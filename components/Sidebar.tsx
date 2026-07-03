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
import { useRouter } from "next/navigation";
import { useState } from "react";
import logo from "../public/image 1.png";
import { useRole } from "./context/RoleContext";


export default function Sidebar() {
  const [openMenu, setOpenMenu] = useState<string>("");
  const [collapsed, setCollapsed] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string>("dashboard");
  const router = useRouter();

  const { setRole } = useRole();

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

  return (
    <div
      className={`bg-[#f0eded] flex flex-col transition-all px-4 duration-300
      ${collapsed ? "w-18" : "w-64"}`}
    >
      {/* LOGO */}
      <div className="p-4  flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Image src={logo} alt="logo" width={40} height={40} />
          {!collapsed && (
            <span className="font-bold text-md">SONNY Admin</span>
          )}
        </div>

        {/* collapse btn */}
        <button onClick={() => setCollapsed(!collapsed)}>
          {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
        </button>
      </div>

      {/* MENU */}
      <nav className="">
        {!collapsed && (
          <div className="text-xs text-gray-500 mb-1 font-semibold">Main</div>
        )}

        {/* Dashboard */}
        <Link
          href="/dashboard"
          onClick={() => setActiveMenu("dashboard")}
          className={`flex items-center gap-3 px-3 py-2 rounded-lg mb-2 ${
            activeMenu === "dashboard"
              ? "bg-blue-50 text-blue-600"
              : "hover:bg-gray-50 text-gray-700"
          }`}
        >
          <LayoutDashboard className="w-5 h-5" />
          {!collapsed && <span className="font-medium">Dashboard</span>}
        </Link>

        {/* PRODUCTS */}
        <div >
          {!collapsed && (
            <div className="text-xs  text-gray-500 font-semibold">
              Products
            </div>
          )}

          <Link
          href="/products"
            onClick={() => {
              toggleMenu("products");
              setActiveMenu("products");
            }}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg ${
              activeMenu === "products"
                ? "bg-blue-50 text-blue-600"
                : "hover:bg-gray-50 text-gray-700"
            }`}
          >
            <div className="flex items-center gap-3 font-semibold">
              <Package className="w-5 h-5" />
              {!collapsed && <span>Products</span>}
            </div>

            {!collapsed && (
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  openMenu === "products" ? "rotate-180" : ""
                }`}
              />
            )}
          </Link>

          {!collapsed && openMenu === "products" && (
            <div className="ml-11 mt-1 space-y-1">
              <div className="text-sm text-gray-600 py-1.5 hover:text-blue-600 cursor-pointer">
                Product List
              </div>
              <div className="text-sm text-gray-600 py-1.5 hover:text-blue-600 cursor-pointer">
                Categories
              </div>
              <div className="text-sm text-gray-600 py-1.5 hover:text-blue-600 cursor-pointer">
                Inventory
              </div>
            </div>
          )}
        </div>




        {/* ORDERS */}
        {/* ORDERS */}
<div>
  {!collapsed && (
    <div className="text-xs text-gray-500 font-semibold">Orders</div>
  )}

  <Link
    href="/orders"
    onClick={() => {
      toggleMenu("orders");
      setActiveMenu("orders");
    }}
    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg ${
      activeMenu === "orders"
        ? "bg-blue-50 text-blue-600"
        : "hover:bg-gray-50 text-gray-700"
    }`}
  >
    <div className="flex items-center gap-3 font-semibold">
      <ShoppingCart className="w-5 h-5" />
      {!collapsed && <span>Orders</span>}
    </div>

    {!collapsed && (
      <ChevronDown
        className={`w-4 h-4 transition-transform ${
          openMenu === "orders" ? "rotate-180" : ""
        }`}
      />
    )}
  </Link>

  {!collapsed && openMenu === "orders" && (
    <div className="ml-11 mt-1 space-y-1">
      <Link
        href="/orders"
        className="block text-sm text-gray-600 py-1.5 hover:text-blue-600"
      >
        All Orders
      </Link>

      <Link
        href="/orders/returns"
        className="block text-sm text-gray-600 py-1.5 hover:text-blue-600"
      >
        Returns
      </Link>

      <Link
        href="/orders/tracking"
        className="block text-sm text-gray-600 py-1.5 hover:text-blue-600"
      >
        Order Tracking
      </Link>
    </div>
  )}
</div>

        {/* Customers */}
        <Link
          href="/customers"
          onClick={() => setActiveMenu("customers")}
          className={`flex items-center gap-3 px-3 py-2 font-semibold rounded-lg ${
            activeMenu === "customers"
              ? "bg-blue-50 text-blue-600"
              : "hover:bg-gray-50 text-gray-700"
          }`}
        >
          <Users className="w-5 h-5" />
          {!collapsed && <span>Customers</span>}
        </Link>

        {/* Review */}
        <Link
          href="/review"
          onClick={() => setActiveMenu("review")}
          className={`flex items-center gap-3 font-semibold px-3 py-2 rounded-lg ${
            activeMenu === "review"
              ? "bg-blue-50 text-blue-600"
              : "hover:bg-gray-50 text-gray-700"
          }`}
        >
          <Star className="w-5 h-5" />
          {!collapsed && <span>Review</span>}
        </Link>

        {/* Payment */}
        <Link
          href="/payment"
          onClick={() => setActiveMenu("payment")}
          className={`flex items-center gap-3 px-3 py-2 font-semibold rounded-lg ${
            activeMenu === "payment"
              ? "bg-blue-50 text-blue-600"
              : "hover:bg-gray-50 text-gray-700"
          }`}
        >
          <CreditCard className="w-5 h-5" />
          {!collapsed && <span>Payment</span>}
        </Link>

        {/* Reports */}
        <Link
          href="/reports"
          onClick={() => setActiveMenu("reports")}
          className={`flex items-center gap-3 px-3 py-2 font-semibold rounded-lg ${
            activeMenu === "reports"
              ? "bg-blue-50 text-blue-600"
              : "hover:bg-gray-50 text-gray-700"
          }`}
        >
          <FileText className="w-5 h-5" />
          {!collapsed && <span>Reports</span>}
        </Link>
      </nav>

      {/* BOTTOM */}
      <div>
        {!collapsed && (
          <div className="text-xs text-gray-500  font-semibold">
            ACCOUNT
          </div>
        )}

        <Link
          href="/settings"
          onClick={() => setActiveMenu("settings")}
          className={`flex items-center gap-3 px-3 py-2 rounded-lg ${
            activeMenu === "settings"
              ? "bg-blue-50 text-blue-600"
              : "hover:bg-gray-50 text-gray-700"
          }`}
        >
          <Settings className="w-5 h-5" />
          {!collapsed && <span>Settings</span>}
        </Link>

      
{/* ROLES */}
<div className="">
 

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
        className={`w-4 h-4 transition-transform ${
          openMenu === "roles" ? "rotate-180" : ""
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
  className="bg-gray-100 rounded-xl px-4 py-3 flex justify-between items-center cursor-pointer hover:bg-gray-200"
>
  <div>
    <p className="text-sm font-medium">Super Admin</p>
    <p className="text-xs text-gray-400">SYSTEM ROLE</p>
  </div>
  <Lock className="w-4 h-4 text-gray-400" />
</div>

      {/* ADMIN */}
<div
  onClick={() => setRole("admin")}
  className="bg-blue-100 border-l-4 border-blue-500 rounded-xl px-4 py-3 flex justify-between items-center cursor-pointer"
>
  <div>
    <p className="text-sm font-medium">Admin</p>
    <p className="text-xs text-gray-400">CUSTOM ROLE</p>
  </div>
  <ChevronRight className="w-4 h-4 text-gray-400" />
</div>

      {/* EDITOR */}
      <Link
        href="/roles"
        className="block px-4 py-2 text-gray-700 hover:text-blue-600"
      >
        Editor
      </Link>

      {/* VIEWER */}
      <Link
        href="/roles"
        className="block px-4 py-2 text-gray-700 hover:text-blue-600"
      >
        Viewer
      </Link>

      {/* CREATE ROLE */}
      <Link
        href="/roles"
        className="block text-center border rounded-lg py-2 text-sm text-gray-600 hover:bg-gray-50"
      >
        Create New Role
      </Link>

    </div>
  )}
</div>
      
        <Link
          href="/help"
          onClick={() => setActiveMenu("help")}
          className={`flex items-center gap-3 px-3 py-2 rounded-lg ${
            activeMenu === "help"
              ? "bg-blue-50 text-blue-600"
              : "hover:bg-gray-50 text-gray-700"
          }`}
        >
          <HelpCircle className="w-5 h-5" />
          {!collapsed && <span>Help</span>}
        </Link>

        <Link
          href="/manage-user"
          onClick={() => setActiveMenu("manage-user")}
          className={`flex items-center gap-3 px-3 py-2 rounded-lg ${
            activeMenu === "manage-user"
              ? "bg-blue-50 text-blue-600"
              : "hover:bg-gray-50 text-gray-700"
          }`}
        >
          <Image src="/users.png" alt="manage user" width={18} height={18} />
          {!collapsed && <span>Manage User</span>}
        </Link>

        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-gray-700 transition hover:bg-red-50 hover:text-red-600"
        >
          <LogOut className="h-5 w-5" />
          {!collapsed && <span>Log Out</span>}
        </button>
      </div>
    </div>
  );
}