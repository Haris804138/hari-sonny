"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  Filter,
  RefreshCw,
  Search,
} from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";

type CustomerStatus = "Active" | "Pending" | "Blocked";
type CustomerSegment = "VIP" | "Regular" | "New";

type Customer = {
  id: number;
  name: string;
  email: string;
  location: string;
  joinDate: string;
  status: CustomerStatus;
  segment: CustomerSegment;
  spend: number;
  orders: number;
  lastOrder: string;
};

const customerSeed: Customer[] = [
  {
    id: 1,
    name: "Ava Martinez",
    email: "ava@northstar.co",
    location: "Brooklyn, NY",
    joinDate: "Jan 14, 2024",
    status: "Active",
    segment: "VIP",
    spend: 4380,
    orders: 14,
    lastOrder: "2 days ago",
  },
  {
    id: 2,
    name: "Daniel Kim",
    email: "dkim@urbanloop.io",
    location: "Chicago, IL",
    joinDate: "Mar 02, 2024",
    status: "Pending",
    segment: "New",
    spend: 1180,
    orders: 3,
    lastOrder: "1 week ago",
  },
  {
    id: 3,
    name: "Mina Patel",
    email: "mina@brightlane.com",
    location: "Austin, TX",
    joinDate: "Nov 29, 2023",
    status: "Active",
    segment: "Regular",
    spend: 2890,
    orders: 9,
    lastOrder: "4 days ago",
  },
  {
    id: 4,
    name: "Noah Brooks",
    email: "nbrooks@loopwest.com",
    location: "Denver, CO",
    joinDate: "May 17, 2024",
    status: "Blocked",
    segment: "Regular",
    spend: 540,
    orders: 2,
    lastOrder: "3 weeks ago",
  },
  {
    id: 5,
    name: "Leah Thomas",
    email: "leah@lumenmart.com",
    location: "San Diego, CA",
    joinDate: "Jun 08, 2024",
    status: "Active",
    segment: "VIP",
    spend: 6210,
    orders: 18,
    lastOrder: "Today",
  },
  {
    id: 6,
    name: "Chris Ortega",
    email: "chris@pineworks.dev",
    location: "Seattle, WA",
    joinDate: "Feb 01, 2024",
    status: "Pending",
    segment: "New",
    spend: 920,
    orders: 2,
    lastOrder: "6 days ago",
  },
];

const itemsPerPage = 5;

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [segmentFilter, setSegmentFilter] = useState("all");
  const [sortBy, setSortBy] = useState<keyof Customer>("spend");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const loadCustomers = async () => {
    setLoading(true);
    setError(false);

    try {
      await new Promise((resolve) => setTimeout(resolve, 700));
      setCustomers(customerSeed);
      setSelectedCustomer(customerSeed[0] ?? null);
      setCurrentPage(1);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadCustomers();
  }, []);

  const filteredCustomers = useMemo(() => {
    const filtered = customers.filter((customer) => {
      const matchesSearch =
        customer.name.toLowerCase().includes(search.toLowerCase()) ||
        customer.email.toLowerCase().includes(search.toLowerCase()) ||
        customer.location.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === "all" || customer.status === statusFilter;
      const matchesSegment = segmentFilter === "all" || customer.segment === segmentFilter;

      return matchesSearch && matchesStatus && matchesSegment;
    });

    return [...filtered].sort((a, b) => {
      const valueA = a[sortBy];
      const valueB = b[sortBy];
      if (typeof valueA === "number" && typeof valueB === "number") {
        return sortDirection === "asc" ? valueA - valueB : valueB - valueA;
      }

      const left = String(valueA).toLowerCase();
      const right = String(valueB).toLowerCase();
      return sortDirection === "asc"
        ? left.localeCompare(right)
        : right.localeCompare(left);
    });
  }, [customers, search, statusFilter, segmentFilter, sortBy, sortDirection]);

  useEffect(() => {
    if (filteredCustomers.length === 0) {
      setSelectedCustomer(null);
      return;
    }

    if (!selectedCustomer || !filteredCustomers.some((customer) => customer.id === selectedCustomer.id)) {
      setSelectedCustomer(filteredCustomers[0]);
    }
  }, [filteredCustomers, selectedCustomer]);

  const totalPages = Math.max(1, Math.ceil(filteredCustomers.length / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const pagedCustomers = filteredCustomers.slice(startIndex, startIndex + itemsPerPage);

  const statusStyles: Record<CustomerStatus, string> = {
    Active: "bg-emerald-50 text-emerald-700",
    Pending: "bg-amber-50 text-amber-700",
    Blocked: "bg-rose-50 text-rose-700",
  };

  const segmentStyles: Record<CustomerSegment, string> = {
    VIP: "bg-blue-50 text-blue-700",
    Regular: "bg-slate-100 text-slate-700",
    New: "bg-violet-50 text-violet-700",
  };

  const handleSort = (field: keyof Customer) => {
    if (field === sortBy) {
      setSortDirection((value) => (value === "asc" ? "desc" : "asc"));
      return;
    }

    setSortBy(field);
    setSortDirection("desc");
  };

  return (
    <div className="space-y-5 dark:text-slate-100">
      <PageHeader
        title="Customers"
        description="Monitor customer lifetime value, order activity, and account health in one place."
        action={
          <button
            onClick={() => void loadCustomers()}
            className="flex items-center gap-2 rounded-lg border border-[#D9E2EC] bg-white px-3 py-2 text-sm font-medium text-[#161A21] transition hover:bg-[#F5F8FC] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
          >
            <RefreshCw className="h-4 w-4" />
            Refresh
          </button>
        }
      />

      <div className="grid gap-4 xl:grid-cols-[1.75fr_0.95fr]">
        <div className="space-y-4">
          <div className="grid gap-3 md:grid-cols-3">
            <div className="rounded-2xl border border-[#D9E2EC] bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900">
              <p className="text-sm text-[#697586] dark:text-slate-400">Active customers</p>
              <p className="mt-2 text-2xl font-semibold text-[#161A21] dark:text-slate-100">{customers.filter((customer) => customer.status === "Active").length}</p>
            </div>
            <div className="rounded-2xl border border-[#D9E2EC] bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900">
              <p className="text-sm text-[#697586] dark:text-slate-400">Avg. order value</p>
              <p className="mt-2 text-2xl font-semibold text-[#161A21] dark:text-slate-100">${Math.round(customers.reduce((sum, item) => sum + item.spend, 0) / Math.max(customers.length, 1) / 100)}k</p>
            </div>
            <div className="rounded-2xl border border-[#D9E2EC] bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900">
              <p className="text-sm text-[#697586] dark:text-slate-400">Pending accounts</p>
              <p className="mt-2 text-2xl font-semibold text-[#161A21] dark:text-slate-100">{customers.filter((customer) => customer.status === "Pending").length}</p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#D9E2EC] bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative w-full lg:max-w-sm">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#697586] dark:text-slate-400" />
                <input
                  value={search}
                  onChange={(event) => {
                    setSearch(event.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Search by name, email, or location"
                  className="w-full rounded-lg border border-[#D9E2EC] bg-[#F7FAFD] py-2.5 pl-10 pr-3 text-sm outline-none ring-0 focus:border-[#3C87E9] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>

              <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                <label className="flex items-center gap-2 rounded-lg border border-[#D9E2EC] bg-[#F7FAFD] px-3 py-2 text-sm text-[#697586] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
                  <ArrowUpDown className="h-4 w-4" />
                  <select
                    value={sortBy}
                    onChange={(event) => {
                      handleSort(event.target.value as keyof Customer);
                      setCurrentPage(1);
                    }}
                    className="bg-transparent outline-none"
                  >
                    <option value="spend">Sort by spend</option>
                    <option value="name">Sort by name</option>
                    <option value="orders">Sort by orders</option>
                  </select>
                </label>

                <label className="flex items-center gap-2 rounded-lg border border-[#D9E2EC] bg-[#F7FAFD] px-3 py-2 text-sm text-[#697586] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
                  <Filter className="h-4 w-4" />
                  <select
                    value={statusFilter}
                    onChange={(event) => {
                      setStatusFilter(event.target.value);
                      setCurrentPage(1);
                    }}
                    className="bg-transparent outline-none"
                  >
                    <option value="all">All status</option>
                    <option value="Active">Active</option>
                    <option value="Pending">Pending</option>
                    <option value="Blocked">Blocked</option>
                  </select>
                </label>

                <label className="flex items-center gap-2 rounded-lg border border-[#D9E2EC] bg-[#F7FAFD] px-3 py-2 text-sm text-[#697586] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
                  <Filter className="h-4 w-4" />
                  <select
                    value={segmentFilter}
                    onChange={(event) => {
                      setSegmentFilter(event.target.value);
                      setCurrentPage(1);
                    }}
                    className="bg-transparent outline-none"
                  >
                    <option value="all">All segments</option>
                    <option value="VIP">VIP</option>
                    <option value="Regular">Regular</option>
                    <option value="New">New</option>
                  </select>
                </label>
              </div>
            </div>

              {loading ? (
              <div className="mt-4 space-y-3">
                {Array.from({ length: 4 }).map((_, index) => (
                  <div key={index} className="flex items-center gap-3 rounded-xl border border-[#D9E2EC] p-3 animate-pulse dark:border-slate-700">
                    <div className="h-10 w-10 rounded-full bg-gray-200 dark:bg-slate-700" />
                    <div className="flex-1 space-y-2">
                      <div className="h-3 w-24 rounded bg-gray-200 dark:bg-slate-700" />
                      <div className="h-3 w-32 rounded bg-gray-200 dark:bg-slate-700" />
                    </div>
                  </div>
                ))}
              </div>
            ) : error ? (
              <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center">
                <p className="font-medium text-rose-700">We could not load customer data.</p>
                <p className="mt-1 text-sm text-rose-600">Please try again in a moment.</p>
                <button
                  onClick={() => void loadCustomers()}
                  className="mt-4 rounded-lg bg-rose-600 px-3 py-2 text-sm font-medium text-white"
                >
                  Retry
                </button>
              </div>
            ) : filteredCustomers.length === 0 ? (
              <div className="mt-4 rounded-2xl border border-dashed border-[#D9E2EC] bg-[#F7FAFD] p-8 text-center">
                <p className="font-medium text-[#161A21]">No customers match these filters.</p>
                <p className="mt-1 text-sm text-[#697586]">Try another name, status, or segment.</p>
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                {pagedCustomers.map((customer) => (
                  <button
                    key={customer.id}
                    onClick={() => setSelectedCustomer(customer)}
                    className={`flex w-full flex-col gap-3 rounded-2xl border p-4 text-left transition sm:flex-row sm:items-center sm:justify-between ${selectedCustomer?.id === customer.id ? "border-[#3C87E9] bg-[#F5F9FF] dark:border-slate-700 dark:bg-slate-800" : "border-[#D9E2EC] bg-white hover:border-[#3C87E9] dark:border-slate-700 dark:bg-slate-900 dark:hover:border-[#3C87E9]"}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EAF4FF] font-semibold text-[#3C87E9] dark:bg-slate-800 dark:text-slate-100">
                        {customer.name
                          .split(" ")
                          .map((part) => part[0])
                          .join("")}
                      </div>
                      <div>
                        <p className="font-semibold text-[#161A21] dark:text-slate-100">{customer.name}</p>
                        <p className="text-sm text-[#697586] dark:text-slate-400">{customer.email}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 sm:justify-end">
                      <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[customer.status]}`}>
                        {customer.status}
                      </span>
                      <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${segmentStyles[customer.segment]}`}>
                        {customer.segment}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {!loading && !error && filteredCustomers.length > 0 && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#D9E2EC] bg-[#F7FAFD] px-3 py-3 dark:border-slate-700 dark:bg-slate-800">
                <p className="text-sm text-[#697586] dark:text-slate-400">
                  Showing {startIndex + 1}-{Math.min(startIndex + itemsPerPage, filteredCustomers.length)} of {filteredCustomers.length} customers
                </p>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                    disabled={currentPage === 1}
                    className="rounded-lg border border-[#D9E2EC] p-2 text-[#161A21] disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:text-slate-100"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
                    disabled={currentPage === totalPages}
                    className="rounded-lg border border-[#D9E2EC] p-2 text-[#161A21] disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:text-slate-100"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <aside className="rounded-2xl border border-[#D9E2EC] bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[#697586]">Customer details</p>
              <h2 className="text-lg font-semibold text-[#161A21] dark:text-slate-100">{selectedCustomer?.name ?? "No selection"}</h2>
            </div>
            <button className="rounded-lg border border-[#D9E2EC] p-2.5 text-[#3C87E9] transition hover:bg-[#EAF4FF] dark:border-slate-700 dark:hover:bg-slate-800">
              <Eye className="h-4 w-4" />
            </button>
          </div>

            {selectedCustomer ? (
            <div className="mt-5 space-y-4">
              <div className="rounded-2xl bg-[#F7FAFD] p-4 dark:bg-slate-800">
                <p className="text-sm text-[#697586] dark:text-slate-400">Lifetime spend</p>
                <p className="mt-1 text-2xl font-semibold text-[#161A21] dark:text-slate-100">${selectedCustomer.spend.toLocaleString()}</p>
                <p className="mt-2 text-sm text-[#3C87E9] font-medium">{selectedCustomer.orders} orders placed</p>
              </div>

              <div className="space-y-2 text-sm text-[#697586] dark:text-slate-400">
                <div className="flex items-center justify-between border-b border-[#EAF0F6] pb-2.5 dark:border-slate-700">
                  <span>Email</span>
                  <span className="font-medium text-[#161A21] dark:text-slate-100">{selectedCustomer.email}</span>
                </div>
                <div className="flex items-center justify-between border-b border-[#EAF0F6] pb-2.5 dark:border-slate-700">
                  <span>Location</span>
                  <span className="font-medium text-[#161A21] dark:text-slate-100">{selectedCustomer.location}</span>
                </div>
                <div className="flex items-center justify-between border-b border-[#EAF0F6] pb-2.5 dark:border-slate-700">
                  <span>Joined</span>
                  <span className="font-medium text-[#161A21] dark:text-slate-100">{selectedCustomer.joinDate}</span>
                </div>
                <div className="flex items-center justify-between border-b border-[#EAF0F6] pb-2.5 dark:border-slate-700">
                  <span>Last order</span>
                  <span className="font-medium text-[#161A21] dark:text-slate-100">{selectedCustomer.lastOrder}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Segment</span>
                  <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${segmentStyles[selectedCustomer.segment]}`}>
                    {selectedCustomer.segment}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                <button className="flex-1 rounded-lg bg-[#3C87E9] px-3 py-2 text-sm font-medium text-white transition hover:bg-blue-700">
                  Message
                </button>
                <button className="flex-1 rounded-lg border border-[#D9E2EC] px-3 py-2 text-sm font-medium text-[#161A21] transition hover:bg-[#F5F8FC] dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800">
                  Edit
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-5 rounded-2xl border border-dashed border-[#D9E2EC] bg-[#F7FAFD] p-6 text-center text-sm text-[#697586] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
              Select a customer to view their account summary.
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
