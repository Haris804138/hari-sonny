"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Filter, ArrowUpDown, Trash2 } from "lucide-react";
import Image from "next/image";
import HeaderActions from "@/components/Dashboard/HeaderActions";
import {
  ordersApi,
  type AdminOrderListItem,
  type AdminOrderSummary,
} from "@/lib/api";

const itemsPerPage = 8;
const pagesPerGroup = 3;

function badge(status: string) {
  const s = status?.toLowerCase() ?? "";
  if (s.includes("deliver")) return "bg-green-100 text-green-700";
  if (s.includes("ship")) return "bg-orange-100 text-orange-700";
  if (s.includes("process")) return "bg-blue-100 text-blue-700";
  return "bg-yellow-100 text-yellow-700";
}

function formatDate(value: string) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString();
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<AdminOrderListItem[]>([]);
  const [summary, setSummary] = useState<AdminOrderSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const loadOrders = async (page: number) => {
    setLoading(true);
    setError(null);
    try {
      const [pageData, summaryData] = await Promise.all([
        ordersApi.list({ page, limit: itemsPerPage }),
        summary ? Promise.resolve(summary) : ordersApi.summary(),
      ]);
      setOrders(pageData.content || []);
      setTotalPages(Math.max(1, pageData.totalPages || 1));
      setSummary(summaryData);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadOrders(currentPage);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage]);

  const handleDelete = async (orderId: number) => {
    try {
      await ordersApi.remove(orderId);
      setOrders((prev) => prev.filter((o) => o.orderId !== orderId));
    } catch (err) {
      console.error("Failed to delete order", err);
    }
  };

  const stats = [
    { title: "All Orders", value: summary?.totalOrders ?? 0, delta: 0, color: "green" },
    { title: "Pending", value: summary?.pending ?? 0, delta: summary?.pendingDelta ?? 0, color: "green" },
    { title: "Processing", value: summary?.processing ?? 0, delta: summary?.processingDelta ?? 0, color: "orange" },
    { title: "Shipped", value: summary?.shipped ?? 0, delta: summary?.shippedDelta ?? 0, color: "red" },
    { title: "Delivered", value: summary?.delivered ?? 0, delta: summary?.deliveredDelta ?? 0, color: "green" },
  ];

  const currentGroup = Math.floor((currentPage - 1) / pagesPerGroup);
  const startPage = currentGroup * pagesPerGroup + 1;
  const endPage = Math.min(startPage + pagesPerGroup - 1, totalPages);
  const pages = [];
  for (let i = startPage; i <= endPage; i++) pages.push(i);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">

      {/* HEADER */}
      <header className=" px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#161A21]">Orders</h1>
          <p className="text-sm text-gray-500">Business performance overview</p>
        </div>

        <HeaderActions />
      </header>

      {/* export btn */}
      <div className="flex my-5">
        <div className="ml-auto bg-[#3C87E9] rounded-lg px-5 py-3 flex items-center gap-2 h-12 cursor-pointer">
          <Image src='/export.png' alt="export icon" width={20} height={20} />
          <span className="text-[#FEFBF6] text-[20px] font-bold"> Export</span>
        </div>
      </div>

      {/* STATS */}
      <div className="flex justify-between mb-6">
        {stats.map((s, i) => {
          const badgeColor =
            s.color === "green" ? "bg-green-600" : s.color === "orange" ? "bg-orange-500" : "bg-red-600";
          return (
            <div
              key={i}
              className="border border-[#D3DCE3] rounded-lg px-4 py-6 flex flex-col gap-4 w-43.5 h-40"
            >
              <div className="flex items-center justify-between">
                <div className="w-6 h-6">📦</div>
                <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-white text-xs ${badgeColor}`}>
                  ↗ {s.delta > 0 ? "+" : ""}{s.delta}%
                </div>
              </div>
              <p className="text-[#697586] text-sm">{s.title}</p>
              <h2 className="text-2xl font-bold text-[#161A21]">{s.value}</h2>
            </div>
          );
        })}
      </div>

      {/* 2 btns */}
      <div className="flex justify-end gap-2 p-4 text-gray-600 ">
        <button className="border border-[#D3DCE3] px-3 py-1 rounded-lg flex items-center gap-2 text-sm">
          <Filter size={14} /> Filter
        </button>
        <button className="border border-[#D3DCE3] px-3 py-1 rounded-lg flex items-center gap-2 text-sm">
          <ArrowUpDown size={14} /> Sort By
        </button>
      </div>

      {/* TABLE */}
      <div className="bg-white border border-[#D3DCE3] rounded-2xl ">
        <table className="w-full text-sm rounded-2xl text-[#161A21]">
          <thead className=" ">
            <tr className="text-left rounded-2xl">
              <th className="p-4">Order ID</th>
              <th>Customer</th>
              <th>Item</th>
              <th>Order Date</th>
              <th>Status</th>
              <th>Type</th>
              <th className="text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} className="py-16 text-center text-gray-500">Loading orders…</td>
              </tr>
            ) : error ? (
              <tr>
                <td colSpan={7} className="py-16 text-center text-red-500">
                  {error}{" "}
                  <button onClick={() => void loadOrders(currentPage)} className="ml-2 underline">
                    Retry
                  </button>
                </td>
              </tr>
            ) : orders.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-16 text-center text-gray-500">No orders found.</td>
              </tr>
            ) : (
              orders.map((o) => (
                <tr key={o.orderId} className="border border-[#D3DCE3] hover:bg-gray-50">
                  <td className="p-4">{o.orderId}</td>
                  <td>{o.customerName}</td>
                  <td>{o.itemSummary}</td>
                  <td>{formatDate(o.orderDate)}</td>
                  <td>
                    <span className={`px-2 py-1 rounded-full text-xs ${badge(o.status)}`}>
                      {o.status}
                    </span>
                  </td>
                  <td>{o.orderType}</td>
                  <td className="flex justify-center gap-3 py-4">
                    <Link href={`/orders/${o.orderId}`}>
                      <Image src="/view.png" alt="view icon" width={20} height={20} className="cursor-pointer" />
                    </Link>
                    <Trash2
                      size={16}
                      className="text-red-500 cursor-pointer"
                      onClick={() => void handleDelete(o.orderId)}
                    />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* PAGINATION */}
        <div className="flex justify-center gap-2 p-4">
          {startPage > 1 && (
            <button onClick={() => setCurrentPage(startPage - 1)} className="px-3 py-1 border rounded">
              «
            </button>
          )}
          {pages.map((p) => (
            <button
              key={p}
              onClick={() => setCurrentPage(p)}
              className={`px-3 py-1 rounded ${currentPage === p ? "bg-blue-600 text-white" : "border"}`}
            >
              {p}
            </button>
          ))}
          {endPage < totalPages && (
            <button onClick={() => setCurrentPage(endPage + 1)} className="px-3 py-1 border rounded">
              »
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
