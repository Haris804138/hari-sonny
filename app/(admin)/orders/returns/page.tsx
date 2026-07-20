"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Bell, Search, Filter, ArrowUpDown } from "lucide-react";
import StatusBadge from "@/components/ui/StatusBadge";
import FilterBar from "@/components/ui/FilterBar";

interface ReturnRequest {
  id: string;
  customer: string;
  product: string;
  reason: string;
  status: "Pending" | "Approved" | "Rejected";
  date: string;
}

interface ConfirmModalState {
  request: ReturnRequest | null;
  action: "Approve" | "Reject" | null;
}

type ReturnStatusFilter = "All" | ReturnRequest["status"];

interface FilterValues {
  status: ReturnStatusFilter;
  from: string;
  to: string;
}

const initialReturns: ReturnRequest[] = [
  {
    id: "RET-1001",
    customer: "Mina Patel",
    product: "Wireless Headphones",
    reason: "Defective sound output",
    status: "Pending",
    date: "2026-07-05",
  },
  {
    id: "RET-1002",
    customer: "David Lee",
    product: "Smart Watch",
    reason: "Wrong color received",
    status: "Approved",
    date: "2026-07-03",
  },
  {
    id: "RET-1003",
    customer: "Sarah Gomez",
    product: "Laptop Sleeve",
    reason: "Item arrived damaged",
    status: "Rejected",
    date: "2026-07-01",
  },
  {
    id: "RET-1004",
    customer: "Arjun Singh",
    product: "Portable Charger",
    reason: "Battery not charging",
    status: "Pending",
    date: "2026-06-28",
  },
  {
    id: "RET-1005",
    customer: "Lina Brooks",
    product: "Phone Stand",
    reason: "Changed mind",
    status: "Approved",
    date: "2026-06-24",
  },
  {
    id: "RET-1006",
    customer: "Omar Hassan",
    product: "Mechanical Keyboard",
    reason: "Key malfunction",
    status: "Pending",
    date: "2026-06-20",
  },
];

export default function ReturnsPage() {
  const [returns, setReturns] = useState<ReturnRequest[]>(initialReturns);
  const [filters, setFilters] = useState<FilterValues>({
    status: "All",
    from: "",
    to: "",
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [confirmModal, setConfirmModal] = useState<ConfirmModalState>({
    request: null,
    action: null,
  });
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 6;

  const filteredReturns = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return returns.filter((item) => {
      const matchesSearch =
        normalizedQuery.length === 0 ||
        item.id.toLowerCase().includes(normalizedQuery) ||
        item.customer.toLowerCase().includes(normalizedQuery) ||
        item.product.toLowerCase().includes(normalizedQuery);
      const matchesStatus = filters.status === "All" || item.status === filters.status;
      const from = filters.from ? new Date(filters.from) : null;
      const to = filters.to ? new Date(filters.to) : null;
      const itemDate = new Date(item.date);

      const matchesFrom = !from || itemDate >= from;
      const matchesTo = !to || itemDate <= to;

      return matchesSearch && matchesStatus && matchesFrom && matchesTo;
    });
  }, [filters, returns, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredReturns.length / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentReturns = filteredReturns.slice(startIndex, startIndex + itemsPerPage);

  const handleConfirm = () => {
    if (!confirmModal.request || !confirmModal.action) {
      return;
    }

    setReturns((prev) =>
      prev.map((item) =>
        item.id === confirmModal.request?.id
          ? { ...item, status: confirmModal.action === "Approve" ? "Approved" : "Rejected" }
          : item
      )
    );

    setConfirmModal({ request: null, action: null });
  };

  const statusOptions: ReturnStatusFilter[] = ["All", "Pending", "Approved", "Rejected"];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 dark:text-slate-100 p-4 sm:p-6">
      <header className="flex flex-col gap-4 rounded-2xl border border-[#D3DCE3] bg-white/90 px-4 py-4 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:px-5 dark:border-slate-700 dark:bg-slate-900/90">
        <div>
          <h1 className="text-xl font-semibold text-[#161A21] dark:text-slate-100">Returns Management</h1>
          <p className="text-sm text-[#697586] dark:text-slate-400">Review and action return requests for customer orders.</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              value={searchQuery}
              onChange={(event) => {
                setSearchQuery(event.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search by return, customer, or product"
              className="w-full rounded-lg border border-[#D3DCE3] bg-white py-2 pl-10 pr-4 text-sm outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>

          <button className="rounded-lg border border-[#D3DCE3] bg-white p-2 dark:border-slate-700 dark:bg-slate-800">
            <Bell className="h-5 w-5 text-gray-500" />
          </button>

          <div className="flex items-center gap-3 rounded-lg border border-[#D3DCE3] bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-800">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-300">
              <Image src="/pic1.png" alt="avatar" width={32} height={32} className="rounded-full" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#161A21]">John Doe</p>
              <p className="text-xs text-gray-500">Admin</p>
            </div>
          </div>
        </div>
      </header>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 rounded-lg border border-[#D3DCE3] bg-white px-4 py-2 text-sm text-[#161A21] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
            <Filter size={14} />
            Filter
          </button>
          <button className="flex items-center gap-2 rounded-lg border border-[#D3DCE3] bg-white px-4 py-2 text-sm text-[#161A21] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
            <ArrowUpDown size={14} />
            Sort By
          </button>
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-[#D3DCE3] bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
        <FilterBar
          statusOptions={statusOptions}
          values={filters}
          onChange={(nextValues) => {
            setFilters(nextValues);
            setCurrentPage(1);
          }}
        />
      </div>

      <div className="mt-6 overflow-x-auto rounded-2xl border border-[#D3DCE3] bg-white dark:border-slate-700 dark:bg-slate-900">
        <table className="min-w-[760px] w-full text-sm">
          <thead className="bg-gray-100 text-left text-gray-600">
            <tr>
              <th className="p-4">Return ID</th>
              <th>Customer</th>
              <th>Product</th>
              <th>Reason</th>
              <th>Status</th>
              <th>Date</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentReturns.map((item) => (
              <tr key={item.id} className="border-t border-[#D3DCE3] hover:bg-gray-50 dark:border-slate-700 dark:hover:bg-slate-800">
                <td className="p-4 font-medium text-[#161A21] dark:text-slate-100">{item.id}</td>
                <td>{item.customer}</td>
                <td>{item.product}</td>
                <td>{item.reason}</td>
                <td>
                  <StatusBadge status={item.status} variant="returns" />
                </td>
                <td>{item.date}</td>
                <td className="text-center">
                  {item.status === "Pending" ? (
                    <div className="flex flex-wrap justify-center gap-2">
                      <button
                        onClick={() => setConfirmModal({ request: item, action: "Approve" })}
                        className="rounded-lg border border-green-200 bg-green-50 px-3 py-1 text-xs font-medium text-green-700 dark:bg-green-900"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => setConfirmModal({ request: item, action: "Reject" })}
                        className="rounded-lg border border-red-200 bg-red-50 px-3 py-1 text-xs font-medium text-red-700"
                      >
                        Reject
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setConfirmModal({ request: item, action: item.status === "Approved" ? "Reject" : "Approve" })}
                      className="rounded-lg border border-[#D3DCE3] bg-white px-3 py-1 text-xs font-medium text-[#161A21]"
                    >
                      Edit Status
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 flex justify-center gap-2 text-sm">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
          className="rounded border px-3 py-1 disabled:opacity-40"
        >
          ‹
        </button>

        {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={`rounded px-3 py-1 ${currentPage === page ? "bg-blue-600 text-white" : "border"}`}
          >
            {page}
          </button>
        ))}

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
          className="rounded border px-3 py-1 disabled:opacity-40"
        >
          ›
        </button>
      </div>

      {confirmModal.request && confirmModal.action && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">
          <div className="w-full max-w-md overflow-y-auto rounded-2xl border border-[#D3DCE3] bg-white p-6 shadow-lg">
            <h2 className="text-lg font-semibold text-[#161A21]">
              {confirmModal.action === "Approve" ? "Approve return" : "Reject return"}
            </h2>
            <p className="mt-2 text-sm text-[#697586]">
              Are you sure you want to {confirmModal.action.toLowerCase()} this return?
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setConfirmModal({ request: null, action: null })}
                className="rounded-lg border border-[#D3DCE3] px-4 py-2 text-sm text-[#161A21]"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirm}
                className={`rounded-lg px-4 py-2 text-sm font-medium text-white ${
                  confirmModal.action === "Approve" ? "bg-green-600" : "bg-red-600"
                }`}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
