"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AlertTriangle, Boxes, Package, Search, Bell, Filter, ArrowUpDown } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import StatCard from "@/components/StatCard";

type InventoryItem = {
  id: number;
  productName: string;
  sku: string;
  quantity: number;
  reorderLevel: number;
  status: "In Stock" | "Low Stock" | "Out of Stock";
  lastUpdated: string;
};

function getStatus(quantity: number, reorderLevel: number): InventoryItem["status"] {
  if (quantity <= 0) {
    return "Out of Stock";
  }

  if (quantity <= reorderLevel) {
    return "Low Stock";
  }

  return "In Stock";
}

export default function InventoryPage() {
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [editingQuantities, setEditingQuantities] = useState<Record<number, string>>({});
  const [savingId, setSavingId] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | InventoryItem["status"]>("All");
  const [sortMode, setSortMode] = useState<"name" | "quantity" | "status">("name");

  const itemsPerPage = 8;
  const pagesPerGroup = 3;

  useEffect(() => {
    const fetchInventory = async () => {
      try {
        setLoading(true);
        const response = await fetch("/api/inventory");

        if (!response.ok) {
          throw new Error("Failed to load inventory");
        }

        const data = (await response.json()) as InventoryItem[];
        setInventory(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load inventory");
      } finally {
        setLoading(false);
      }
    };

    fetchInventory();
  }, []);

  const filteredInventory = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return inventory.filter((item) => {
      const matchesSearch =
        normalizedQuery.length === 0 ||
        item.productName.toLowerCase().includes(normalizedQuery) ||
        item.sku.toLowerCase().includes(normalizedQuery);
      const matchesStatus = statusFilter === "All" || item.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [inventory, searchQuery, statusFilter]);

  const sortedInventory = useMemo(() => {
    const items = [...filteredInventory];

    items.sort((a, b) => {
      if (sortMode === "quantity") {
        return a.quantity - b.quantity;
      }

      if (sortMode === "status") {
        return a.status.localeCompare(b.status);
      }

      return a.productName.localeCompare(b.productName);
    });

    return items;
  }, [filteredInventory, sortMode]);

  const totalPages = Math.max(1, Math.ceil(sortedInventory.length / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = sortedInventory.slice(startIndex, startIndex + itemsPerPage);
  const currentGroup = Math.floor((currentPage - 1) / pagesPerGroup);
  const startPage = currentGroup * pagesPerGroup + 1;
  const endPage = Math.min(startPage + pagesPerGroup - 1, totalPages);
  const pages = [] as number[];

  for (let i = startPage; i <= endPage; i += 1) {
    pages.push(i);
  }

  const stats = [
    {
      title: "Total Items",
      value: inventory.length.toString(),
      icon: Boxes,
      change: "+8.2%",
      isPositive: true,
    },
    {
      title: "Low Stock",
      value: inventory.filter((item) => item.status === "Low Stock").length.toString(),
      icon: AlertTriangle,
      change: "+3.1%",
      isPositive: true,
    },
    {
      title: "Out of Stock",
      value: inventory.filter((item) => item.status === "Out of Stock").length.toString(),
      icon: Package,
      change: "-1.2%",
      isPositive: false,
    },
  ];

  const badge = (status: InventoryItem["status"]) => {
    if (status === "In Stock") return "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-100";
    if (status === "Low Stock") return "bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-100";
    return "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-100";
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const cycleStatusFilter = () => {
    setStatusFilter((current) => {
      if (current === "All") return "In Stock";
      if (current === "In Stock") return "Low Stock";
      if (current === "Low Stock") return "Out of Stock";
      return "All";
    });
    setCurrentPage(1);
  };

  const cycleSortMode = () => {
    setSortMode((current) => {
      if (current === "name") return "quantity";
      if (current === "quantity") return "status";
      return "name";
    });
    setCurrentPage(1);
  };

  const filterLabel = statusFilter === "All" ? "Filter" : `Filter: ${statusFilter}`;
  const sortLabel =
    sortMode === "name" ? "Sort By" : sortMode === "quantity" ? "Sort: Quantity" : "Sort: Status";

  const handleQuantityChange = (id: number, value: string) => {
    setEditingQuantities((prev) => ({ ...prev, [id]: value }));
  };

  const handleSaveQuantity = async (item: InventoryItem) => {
    const parsedQuantity = Number(editingQuantities[item.id] ?? item.quantity);

    if (Number.isNaN(parsedQuantity) || parsedQuantity < 0) {
      setError("Quantity must be a non-negative number");
      return;
    }

    try {
      setSavingId(item.id);
      const nextStatus = getStatus(parsedQuantity, item.reorderLevel);
      const response = await fetch("/api/inventory", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: item.id, quantity: parsedQuantity, status: nextStatus }),
      });

      if (!response.ok) {
        throw new Error("Failed to update inventory item");
      }

      const updatedItem = (await response.json()) as InventoryItem;
      setInventory((prev) => prev.map((entry) => (entry.id === updatedItem.id ? updatedItem : entry)));
      setEditingQuantities((prev) => ({ ...prev, [item.id]: String(updatedItem.quantity) }));
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update inventory item");
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 dark:bg-slate-950 dark:text-slate-100">
      <PageHeader
        title="Inventory"
        description="Track stock levels, reorder points, and recent inventory updates."
        action={
          <div className="flex items-center gap-2">
            <button
              onClick={cycleStatusFilter}
              className="flex items-center gap-2 rounded-lg border border-[#D3DCE3] bg-white px-4 py-2 text-sm text-[#161A21] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              <Filter size={14} />
              {filterLabel}
            </button>
            <button
              onClick={cycleSortMode}
              className="flex items-center gap-2 rounded-lg border border-[#D3DCE3] bg-white px-4 py-2 text-sm text-[#161A21] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              <ArrowUpDown size={14} />
              {sortLabel}
            </button>
          </div>
        }
      />

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 dark:text-slate-400" />
            <input
              value={searchQuery}
              onChange={(event) => handleSearchChange(event.target.value)}
              placeholder="Search by product or SKU"
              className="w-80 rounded-lg border border-[#D3DCE3] bg-white py-2 pl-10 pr-4 text-sm outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>
          <button className="relative rounded-lg border border-[#D3DCE3] bg-white p-2 dark:border-slate-700 dark:bg-slate-800">
            <Bell className="h-5 w-5 text-gray-500 dark:text-slate-300" />
            <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" />
          </button>
        </div>

        <div className="flex items-center gap-3 rounded-lg border border-[#D3DCE3] bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-800">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-300">
            <Image src="/pic1.png" alt="avatar" width={32} height={32} className="rounded-full" />
          </div>
          <div>
            <p className="text-sm font-semibold text-[#161A21] dark:text-slate-100">John Doe</p>
            <p className="text-xs text-gray-500 dark:text-slate-400">Admin</p>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {stats.map((stat, index) => (
          <StatCard
            key={index}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            change={stat.change}
            isPositive={stat.isPositive}
          />
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-[#D3DCE3] bg-white dark:border-slate-700 dark:bg-slate-900">
        {loading && <div className="p-4 text-sm text-gray-500 dark:text-slate-400">Loading inventory...</div>}
        {error && <div className="p-4 text-sm text-red-500">{error}</div>}

        {!loading && !error && (
          <>
            <table className="w-full text-sm">
              <thead className="bg-gray-100 text-left text-gray-600 dark:bg-slate-800 dark:text-slate-300">
                <tr>
                  <th className="p-4">Product Name</th>
                  <th>SKU</th>
                  <th>Quantity</th>
                  <th>Reorder Level</th>
                  <th>Status</th>
                  <th>Last Updated</th>
                  <th className="text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                {currentItems.map((item) => (
                  <tr key={item.id} className="border-t border-[#D3DCE3] hover:bg-gray-50 dark:border-slate-700 dark:hover:bg-slate-800">
                    <td className="p-4 font-medium text-[#161A21] dark:text-slate-100">{item.productName}</td>
                    <td className="dark:text-slate-200">{item.sku}</td>
                    <td>
                      <input
                        type="number"
                        min="0"
                        value={editingQuantities[item.id] ?? item.quantity}
                        onChange={(event) => handleQuantityChange(item.id, event.target.value)}
                        className="w-20 rounded border border-[#D3DCE3] px-2 py-1 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                      />
                    </td>
                    <td className="dark:text-slate-200">{item.reorderLevel}</td>
                    <td>
                      <span className={`rounded-full px-2 py-1 text-xs ${badge(item.status)}`}>{item.status}</span>
                    </td>
                    <td className="dark:text-slate-200">{new Date(item.lastUpdated).toLocaleDateString()}</td>
                    <td className="text-center">
                      <button
                        onClick={() => handleSaveQuantity(item)}
                        disabled={savingId === item.id}
                        className="rounded-lg border border-[#D3DCE3] px-3 py-1 text-xs font-medium text-[#161A21] disabled:opacity-60 dark:border-slate-700 dark:text-slate-100"
                      >
                        {savingId === item.id ? "Saving..." : "Save"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="flex justify-center gap-2 p-4">
              {startPage > 1 && (
                <button onClick={() => setCurrentPage(startPage - 1)} className="rounded border px-3 py-1 dark:border-slate-700">
                  «
                </button>
              )}

              {pages.map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`rounded px-3 py-1 ${currentPage === page ? "bg-blue-600 text-white" : "border"} dark:border-slate-700`}
                >
                  {page}
                </button>
              ))}

              {endPage < totalPages && (
                <button onClick={() => setCurrentPage(endPage + 1)} className="rounded border px-3 py-1 dark:border-slate-700">
                  »
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
