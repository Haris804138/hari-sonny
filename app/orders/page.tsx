"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Search,
  Bell,
  Filter,
  ArrowUpDown,
  Trash2,
} from "lucide-react";
import Image from "next/image";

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

  const totalPages = Math.ceil(orders.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentOrders = orders.slice(startIndex, startIndex + itemsPerPage);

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
    <div className="p-6 bg-gray-50 min-h-screen">

      {/* HEADER */}
    <header className=" px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Orders</h1>
            <p className="text-sm text-gray-500">Business performance overview</p>
          </div>
    
          <div className="flex items-center gap-4">
            {/* Search Box */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search" 
                className="pl-10 pr-4 py-2 border border-gray-400 rounded-lg w-82 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
    
            {/* Notification Bell */}
            <button className="p-2 hover:bg-gray-100 rounded-lg relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
    
            {/* User Profile */}
            <div className="flex items-center gap-3 cursor-pointer">
              <div className="w-10 h-10rounded-full flex items-center justify-center font-semibold">
                <Image
                   src='/pic1.png'
                   alt="Picture of the author"
                   width={50}
                  height={50}
                 />
              </div>
              <div>
                <div className="text-sm font-semibold">John Doe</div>
                <div className="text-xs text-gray-500">Admin</div>
              </div>
            </div>
          </div>
        </header>

        {/* export btn */}
        <div className="flex my-[20px]">
        <div className="ml-auto bg-[#3C87E9] rounded-lg px-[20px] py-[12px] flex items-center gap-[8px] h-[48px] cursor-pointer">
            <Image
                src='/export.png'
                alt="export icon"
                width={20}
                height={20}
            /> 
    
            <span className="text-[#FEFBF6] text-[20px] font-bold"> Export</span>
 </div>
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
        className="border border-[#D3DCE3] rounded-lg px-4 py-6 flex flex-col gap-4 w-[174px] h-[160px]"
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
        <p className="text-[#697586] text-sm">
          {s.title}
        </p>

        {/* VALUE */}
        <h2 className="text-2xl font-bold text-[#161A21]">
          {s.value}
        </h2>

      </div>

    );
  })}
      </div>

      


      {/* 2 btns */}
       <div className="flex justify-end gap-2 p-4 ">
          <button className="border border-[#D3DCE3] px-3 py-1 rounded-lg flex items-center gap-2 text-sm">
            <Filter size={14}/> Filter
          </button>

          <button className="border border-[#D3DCE3] px-3 py-1 rounded-lg flex items-center gap-2 text-sm">
            <ArrowUpDown size={14}/> Sort By
          </button>
        </div>

      {/* TABLE  -----------------------ok asae*/}
      <div className="bg-white border border-[#D3DCE3] rounded-2xl ">
        {loading && <div className="p-4 text-sm text-gray-500">Loading orders...</div>}
        {error && <div className="p-4 text-sm text-red-500">{error}</div>}

        <table className="w-full text-sm rounded-2xl">

          <thead className="  ">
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

            {currentOrders.map((o, i) => (

              <tr key={i} className="border border-[#D3DCE3] hover:bg-gray-50">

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
    className="border border-[#D3DCE3] rounded px-2 py-1 text-xs"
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
              className={`px-3 py-1 rounded ${
                currentPage === p ? "bg-blue-600 text-white" : "border"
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