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
} from "lucide-react";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import managerICon from "../public/Users.png";
import logo from "../public/image 1.png";

export default function Sidebar() {
  const [openMenu, setOpenMenu] = useState<string>("");
  const [collapsed, setCollapsed] = useState(false);

  const toggleMenu = (menu: string) => {
    setOpenMenu(openMenu === menu ? "" : menu);
  };

  return (
    <div
      className={`bg-[#f0eded] h-screen flex flex-col transition-all px-4 duration-300
      ${collapsed ? "w-[72px]" : "w-64"}`}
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
          className="flex items-center gap-3 px-3 py-2 rounded-lg bg-blue-50 text-blue-600 mb-2"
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

          <button
            onClick={() => toggleMenu("products")}
            className="w-full flex items-center justify-between px-3  py-2 rounded-lg hover:bg-gray-50 text-gray-700"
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
          </button>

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
        <div className="">
          {!collapsed && (
            <div className="text-xs text-gray-500 font-semibold">Orders</div>
          )}

          <button
            onClick={() => toggleMenu("orders")}
            className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-gray-50 text-gray-700"
          >
            <div className="flex items-center gap-3 font-semibold">
              <ShoppingCart className="w-5 h-5" />
              {!collapsed && <span >Orders</span>}
            </div>

            {!collapsed && (
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  openMenu === "orders" ? "rotate-180" : ""
                }`}
              />
            )}
          </button>

          {!collapsed && openMenu === "orders" && (
            <div className="ml-11 mt-1 space-y-1">
              <div className="text-sm text-gray-600 py-1.5 hover:text-blue-600 cursor-pointer">
                All Orders
              </div>
              <div className="text-sm text-gray-600 py-1.5 hover:text-blue-600 cursor-pointer">
                Returns
              </div>
              <div className="text-sm text-gray-600 py-1.5 hover:text-blue-600 cursor-pointer">
                Order Tracking
              </div>
            </div>
          )}
        </div>

        {/* Customers */}
        <Link
          href="/customers"
          className="flex items-center gap-3 px-3 py-2 font-semibold rounded-lg hover:bg-gray-50 text-gray-700 "
        >
          <Users className="w-5 h-5" />
          {!collapsed && <span>Customers</span>}
        </Link>

        {/* Review */}
        <Link
          href="/review"
          className="flex items-center gap-3 font-semibold px-3 py-2 rounded-lg hover:bg-gray-50 text-gray-700 "
        >
          <Star className="w-5 h-5" />
          {!collapsed && <span>Review</span>}
        </Link>

        {/* Payment */}
        <Link
          href="/payment"
          className="flex items-center gap-3 px-3 py-2 font-semibold rounded-lg hover:bg-gray-50 text-gray-700 "
        >
          <CreditCard className="w-5 h-5" />
          {!collapsed && <span>Payment</span>}
        </Link>

        {/* Reports */}
        <Link
          href="/reports"
          className="flex items-center gap-3 px-3 py-2 font-semibold rounded-lg hover:bg-gray-50 text-gray-700 "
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
          className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-50 text-gray-700 "
        >
          <Settings className="w-5 h-5" />
          {!collapsed && <span>Settings</span>}
        </Link>

        <Link
          href="/help"
          className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-50 text-gray-700 "
        >
          <HelpCircle className="w-5 h-5" />
          {!collapsed && <span>Help</span>}
        </Link>

        <Link
          href="/manageUser"
          className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-50 text-gray-700 "
        >
          <Image src={managerICon} alt="" width={18} height={18} />
          {!collapsed && <span>Manage User</span>}
        </Link>

        <button className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-red-50 text-gray-700 hover:text-red-600 w-full">
          <LogOut className="w-5 h-5" />
          {!collapsed && <span>Log Out</span>}
        </button>
      </div>
    </div>
  );
}
