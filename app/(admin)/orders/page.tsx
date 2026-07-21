"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  Filter,
  ArrowUpDown,
  Trash2,
} from "lucide-react";
import Image from "next/image";
import HeaderActions from "@/components/Dashboard/HeaderActions";

type Order = {
  id: string;
  customer: string;
  item: string;
  date: string;
  status: "Processed" | "Delivered" | "Shipped";
  type: "Shipping" | "Pickup";
};

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const stats = [
    { title: "All Products", value: 576, change: "+12.4%", color: "green" },
    { title: "Pending", value: 256, change: "+5.6%", color: "green" },
    { title: "Processing", value: 100, change: "+2.4%", color: "orange" },
    { title: "Shipped", value: 110, change: "-5.6%", color: "red" },
    { title: "Delivered", value: 110, change: "+12.4%", color: "green" },
  ];

  const itemsPerPage = 8;
  const pagesPerGroup = 3;

  const [currentPage, setCurrentPage] = useState(1);
  const [sortOption, setSortOption] = useState<"date" | "customer" | "status" | "type">("date");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<"All" | Order["status"]>("All");
  const [filterType, setFilterType] = useState<"All" | Order["type"]>("All");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const response = await fetch("/api/orders");

        if (!response.ok) {
          throw new Error("Failed to load orders");
        }

        const data = (await response.json()) as Order[];
        setOrders(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load orders");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesSearch =
        order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.item.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus = filterStatus === "All" || order.status === filterStatus;
      const matchesType = filterType === "All" || order.type === filterType;

      return matchesSearch && matchesStatus && matchesType;
    });
  }, [orders, searchQuery, filterStatus, filterType]);

  const sortedOrders = useMemo(() => {
    return [...filteredOrders].sort((a, b) => {
      if (sortOption === "date") {
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      }
      if (sortOption === "customer") {
        return a.customer.localeCompare(b.customer);
      }
      if (sortOption === "status") {
        return a.status.localeCompare(b.status);
      }
      if (sortOption === "type") {
        return a.type.localeCompare(b.type);
      }
      return 0;
    });
  }, [filteredOrders, sortOption]);

  const totalPages = Math.ceil(sortedOrders.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentOrders = sortedOrders.slice(startIndex, startIndex + itemsPerPage);

  const currentGroup = Math.floor((currentPage - 1) / pagesPerGroup);
  const startPage = currentGroup * pagesPerGroup + 1;
  const endPage = Math.min(startPage + pagesPerGroup - 1, totalPages);

  const pages = [];
  for (let i = startPage; i <= endPage; i++) pages.push(i);

  const badge = (status: string) => {
    if (status === "Processed") return "bg-yellow-100 text-yellow-700";
    if (status === "Delivered") return "bg-green-100 text-green-700";
    if (status === "Shipped") return "bg-orange-100 text-orange-700";
  };

  const exportOrdersToCSV = (ordersToExport: Order[]) => {
    if (!ordersToExport || ordersToExport.length === 0) return;

    const headers = ["Order ID", "Customer", "Item", "Order Date", "Status", "Type"];
    const rows = ordersToExport.map((o) => [o.id, o.customer, o.item, o.date, o.status, o.type]);

    const csvContent = [headers, ...rows]
      .map((r) => r.map((c) => `${String(c).replace(/"/g, '""')}`).join(","))
      .join("\r\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `orders-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleStatusChange = async (id: string, status: Order["status"]) => {
    try {
      const response = await fetch("/api/orders", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });

      if (!response.ok) {
        throw new Error("Failed to update order status");
      }

      const updatedOrder = (await response.json()) as Order;
      setOrders((prevOrders) =>
        prevOrders.map((order) => (order.id === updatedOrder.id ? updatedOrder : order))
      );
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update order status");
    }
  };

  return (
    <div className="p-6 bg-gray-50 dark:bg-slate-950 dark:text-slate-100 min-h-screen">

      {/* HEADER */}
      <header className=" px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#161A21] dark:text-slate-100">Orders</h1>
          <p className="text-sm text-gray-500 dark:text-slate-400">Business performance overview</p>
        </div>

        {/* Header Actions */}
        <HeaderActions />
      </header>

      {/* export btn */}
      <div className="flex my-5">
        <button
          onClick={() => exportOrdersToCSV(currentOrders)}
          className="ml-auto bg-[#3C87E9] rounded-lg px-5 py-3 flex items-center gap-2 h-12 text-white"
        >
          <Image src="/export.png" alt="export icon" width={20} height={20} />
          <span className="text-[20px] font-bold"> Export</span>
        </button>
      </div>


      {/* STATS */}
      <div className="flex justify-between mb-6">

        {stats.map((s, i) => {

          const badgeColor =
            s.color === "green"
              ? "bg-green-600"
              : s.color === "orange"
                ? "bg-orange-500"
                : "bg-red-600";

          return (

            <div
              key={i}
              className="border border-[#D3DCE3] rounded-lg px-4 py-6 flex flex-col gap-4 w-43.5 h-40 dark:border-slate-700 dark:bg-slate-900"
            >

              {/* TOP */}
              <div className="flex items-center justify-between">

                <div className="w-6 h-6">
                  📦
                </div>

                <div
                  className={`flex items-center gap-1 px-2 py-1 rounded-full text-white text-xs ${badgeColor}`}
                >
                  ↗ {s.change}
                </div>

              </div>

              {/* TITLE */}
              <p className="text-[#697586] text-sm dark:text-slate-400">
                {s.title}
              </p>

              {/* VALUE */}
              <h2 className="text-2xl font-bold text-[#161A21] dark:text-slate-100">
                {s.value}
              </h2>

            </div>

          );
        })}
      </div>




      {/* 2 btns */}
      <div className="flex flex-wrap justify-end gap-2 p-4 text-gray-600 dark:text-slate-300">
        <div className="border border-[#D3DCE3] rounded-lg px-3 py-1 text-sm flex items-center gap-2 dark:border-slate-700 dark:text-slate-300">
          <Filter size={14} />
          <input
            value={searchQuery}
            onChange={(event) => {
              setSearchQuery(event.target.value);
              setCurrentPage(1);
            }}
            placeholder="Search orders"
            className="bg-transparent outline-none text-sm"
          />
        </div>

        <div className="border border-[#D3DCE3] rounded-lg px-3 py-1 text-sm flex items-center gap-2 dark:border-slate-700 dark:text-slate-300">
          <label className="text-xs text-gray-500">Status:</label>
          <select
            value={filterStatus}
            onChange={(event) => {
              setFilterStatus(event.target.value as "All" | Order["status"]);
              setCurrentPage(1);
            }}
            className="bg-transparent outline-none text-sm"
          >
            <option value="All">All</option>
            <option value="Processed">Processed</option>
            <option value="Shipped">Shipped</option>
            <option value="Delivered">Delivered</option>
          </select>
        </div>

        <div className="border border-[#D3DCE3] rounded-lg px-3 py-1 text-sm flex items-center gap-2 dark:border-slate-700 dark:text-slate-300">
          <label className="text-xs text-gray-500">Type:</label>
          <select
            value={filterType}
            onChange={(event) => {
              setFilterType(event.target.value as "All" | Order["type"]);
              setCurrentPage(1);
            }}
            className="bg-transparent outline-none text-sm"
          >
            <option value="All">All</option>
            <option value="Shipping">Shipping</option>
            <option value="Pickup">Pickup</option>
          </select>
        </div>

        <div className="border border-[#D3DCE3] rounded-lg flex items-center gap-2 px-3 py-1 text-sm">
          <ArrowUpDown size={14} />
          <select
            value={sortOption}
            onChange={(event) => {
              setSortOption(event.target.value as "date" | "customer" | "status" | "type");
              setCurrentPage(1);
            }}
            className="bg-transparent outline-none text-sm"
          >
            <option value="date">Newest Date</option>
            <option value="customer">Customer</option>
            <option value="status">Status</option>
            <option value="type">Type</option>
          </select>
        </div>
      </div>

      {/* TABLE  -----------------------ok asae*/}
      <div className="bg-white border border-[#D3DCE3] rounded-2xl dark:bg-slate-900 dark:border-slate-700">
        {loading && <div className="p-4 text-sm text-gray-500">Loading orders...</div>}
        {error && <div className="p-4 text-sm text-red-500">{error}</div>}

        <table className="w-full text-sm rounded-2xl text-[#161A21] dark:text-slate-100">

          <thead className=" ">
            <tr className="text-left rounded-2xl bg-gray-50 dark:bg-slate-800">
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

            {currentOrders.map((o, i) => (

              <tr key={i} className="border border-[#D3DCE3] hover:bg-gray-50 dark:border-slate-700 dark:hover:bg-slate-800">

                <td className="p-4">{o.id}</td>
                <td>{o.customer}</td>
                <td>{o.item}</td>
                <td>{o.date}</td>

                <td>
                  <span className={`px-2 py-1 rounded-full text-xs ${badge(o.status)}`}>
                    {o.status}
                  </span>
                </td>

                <td>{o.type}</td>

                <td className="flex justify-center gap-3 py-4">

<select
                    value={o.status}
                    onChange={(event) => handleStatusChange(o.id, event.target.value as Order["status"])}
                    className="border border-[#D3DCE3] rounded px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  >
                    <option value="Processed">Processed</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                  </select>

                  <Link href={`/orders/${o.id}`}>
                    <Image
                      src="/view.png"
                      alt="view icon"
                      width={20}
                      height={20}
                      className="cursor-pointer"
                    />
                  </Link>

                  <Trash2 size={16} className="text-red-500 cursor-pointer" />

                </td>

              </tr>

            ))}

          </tbody>

        </table>




        {/* PAGINATION */}
        <div className="flex justify-center gap-2 p-4">

          {startPage > 1 && (
            <button
              onClick={() => setCurrentPage(startPage - 1)}
              className="px-3 py-1 border rounded"
            >
              «
            </button>
          )}

          {pages.map((p) => (
            <button
              key={p}
              onClick={() => setCurrentPage(p)}
              className={`px-3 py-1 rounded ${currentPage === p ? "bg-blue-600 text-white" : "border"
                }`}
            >
              {p}
            </button>
          ))}

          {endPage < totalPages && (
            <button
              onClick={() => setCurrentPage(endPage + 1)}
              className="px-3 py-1 border rounded"
            >
              »
            </button>
          )}

        </div>

      </div>


    </div>
  );
}
