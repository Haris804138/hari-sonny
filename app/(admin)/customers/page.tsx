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
import { useToast } from "@/components/ui/Toast";
import { ApiError, customersApi, type BuyerResponse } from "@/lib/api";

type CustomerStatus = "Active" | "Pending" | "Blocked";
type CustomerSegment = "VIP" | "Regular" | "New";

type Customer = {
  id: number;
  customerId: string;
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

function formatDate(value?: string) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "2-digit" });
}

function mapStatus(status: string): CustomerStatus {
  const s = status?.toLowerCase() ?? "";
  if (s.includes("active")) return "Active";
  if (s.includes("block") || s.includes("suspend") || s.includes("inactive")) return "Blocked";
  return "Pending";
}

function mapSegment(buyer: BuyerResponse): CustomerSegment {
  if (buyer.totalSpending >= 3000) return "VIP";
  if (buyer.numberOfOrders <= 1) return "New";
  return "Regular";
}

function mapBuyer(buyer: BuyerResponse, index: number): Customer {
  return {
    id: index + 1,
    customerId: buyer.id,
    name: buyer.userName,
    email: buyer.email,
    location: buyer.phone || "—",
    joinDate: formatDate(buyer.createdAt),
    status: mapStatus(buyer.status),
    segment: mapSegment(buyer),
    spend: buyer.totalSpending ?? 0,
    orders: buyer.numberOfOrders ?? 0,
    lastOrder: formatDate(buyer.lastPurchaseDate),
  };
}

const itemsPerPage = 5;

export default function CustomersPage() {
  const toast = useToast();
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
  const [totalCustomerCount, setTotalCustomerCount] = useState(0);
  const [serverTotalPages, setServerTotalPages] = useState(1);

  const loadCustomers = async () => {
    setLoading(true);
    setError(false);
    try {
      const response = await customersApi.list({
        search: search.trim() || undefined,
        status: statusFilter === "all" ? undefined : statusFilter.toLowerCase(),
        page: currentPage - 1,
        size: itemsPerPage,
      });
      const content = Array.isArray(response) ? response : response.content;
      setCustomers(content.map(mapBuyer));
      setTotalCustomerCount(Array.isArray(response) ? content.length : response.totalElements);
      setServerTotalPages(Array.isArray(response) ? Math.max(1, Math.ceil(content.length / itemsPerPage)) : response.totalPages);
    } catch (err) {
      setError(true);
      toast.error(err instanceof ApiError ? err.message : "Unable to load customer data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadCustomers();
  }, [currentPage, search, statusFilter]);

  useEffect(() => {
    const customerId = selectedCustomer?.customerId;
    if (!customerId) return;

    let cancelled = false;
    void customersApi.get(customerId).then((buyer) => {
      if (!cancelled) setSelectedCustomer(mapBuyer(buyer, selectedCustomer.id - 1));
    }).catch((err: unknown) => {
      if (!cancelled) toast.error(err instanceof ApiError ? err.message : "Unable to load customer details");
    });
    return () => {
      cancelled = true;
    };
  }, [selectedCustomer?.customerId]);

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

  const totalPages = Math.max(1, serverTotalPages);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const pagedCustomers = filteredCustomers;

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
    <div className="space-y-5">
      <PageHeader
        title="Customers"
        description="Monitor customer lifetime value, order activity, and account health in one place."
        action={
          <button
            onClick={() => {
              void loadCustomers();
              toast.success("Customer list refreshed");
            }}
            className="press flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-[#161A21] transition hover:bg-slate-50"
          >
            <RefreshCw className="h-4 w-4" />
            Refresh
          </button>
        }
      />

      <div className="grid gap-4 xl:grid-cols-[1.75fr_0.95fr]">
        <div className="space-y-4">
          <div className="grid gap-3 md:grid-cols-3">
            <div className="hover-lift animate-fade-in-up rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <p className="text-sm text-[#697586]">Active customers</p>
              <p className="mt-2 text-2xl font-semibold text-[#161A21]">{customers.filter((customer) => customer.status === "Active").length}</p>
            </div>
            <div className="hover-lift animate-fade-in-up rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <p className="text-sm text-[#697586]">Avg. order value</p>
              <p className="mt-2 text-2xl font-semibold text-[#161A21]">${Math.round(customers.reduce((sum, item) => sum + item.spend, 0) / Math.max(customers.length, 1) / 100)}k</p>
            </div>
            <div className="hover-lift animate-fade-in-up rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <p className="text-sm text-[#697586]">Pending accounts</p>
              <p className="mt-2 text-2xl font-semibold text-[#161A21]">{customers.filter((customer) => customer.status === "Pending").length}</p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#D9E2EC] bg-white p-4 shadow-sm">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative w-full lg:max-w-sm">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#697586]" />
                <input
                  value={search}
                  onChange={(event) => {
                    setSearch(event.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Search by name, email, or location"
                  className="w-full rounded-lg border border-[#D9E2EC] bg-[#F7FAFD] py-2.5 pl-10 pr-3 text-sm outline-none ring-0 focus:border-[#3C87E9]"
                />
              </div>

              <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                <label className="flex items-center gap-2 rounded-lg border border-[#D9E2EC] bg-[#F7FAFD] px-3 py-2 text-sm text-[#697586]">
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

                <label className="flex items-center gap-2 rounded-lg border border-[#D9E2EC] bg-[#F7FAFD] px-3 py-2 text-sm text-[#697586]">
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

                <label className="flex items-center gap-2 rounded-lg border border-[#D9E2EC] bg-[#F7FAFD] px-3 py-2 text-sm text-[#697586]">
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
                  <div key={index} className="flex items-center gap-3 rounded-xl border border-slate-200 p-3">
                    <div className="shimmer h-10 w-10 rounded-full" />
                    <div className="flex-1 space-y-2">
                      <div className="shimmer h-3 w-24 rounded" />
                      <div className="shimmer h-3 w-32 rounded" />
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
                    className={`flex w-full flex-col gap-3 rounded-2xl border p-4 text-left transition sm:flex-row sm:items-center sm:justify-between ${selectedCustomer?.id === customer.id ? "border-[#3C87E9] bg-[#F5F9FF]" : "border-[#D9E2EC] bg-white hover:border-[#3C87E9]"}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EAF4FF] font-semibold text-[#3C87E9]">
                        {customer.name
                          .split(" ")
                          .map((part) => part[0])
                          .join("")}
                      </div>
                      <div>
                        <p className="font-semibold text-[#161A21]">{customer.name}</p>
                        <p className="text-sm text-[#697586]">{customer.email}</p>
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
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#D9E2EC] bg-[#F7FAFD] px-3 py-3">
                <p className="text-sm text-[#697586]">
                  Showing {filteredCustomers.length === 0 ? 0 : startIndex + 1}-{Math.min(startIndex + itemsPerPage, startIndex + filteredCustomers.length)} of {totalCustomerCount} customers
                </p>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                    disabled={currentPage === 1}
                    className="rounded-lg border border-[#D9E2EC] p-2 text-[#161A21] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
                    disabled={currentPage === totalPages}
                    className="rounded-lg border border-[#D9E2EC] p-2 text-[#161A21] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <aside className="rounded-2xl border border-[#D9E2EC] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[#697586]">Customer details</p>
              <h2 className="text-lg font-semibold text-[#161A21]">{selectedCustomer?.name ?? "No selection"}</h2>
            </div>
            <button
              onClick={() =>
                toast.info(
                  selectedCustomer
                    ? `Viewing ${selectedCustomer.name}'s profile`
                    : "No customer selected"
                )
              }
              className="press rounded-lg border border-slate-200 p-2.5 text-[#3C87E9] transition hover:bg-[#EAF4FF]"
            >
              <Eye className="h-4 w-4" />
            </button>
          </div>

          {selectedCustomer ? (
            <div className="mt-5 space-y-4">
              <div className="rounded-2xl bg-[#F7FAFD] p-4">
                <p className="text-sm text-[#697586]">Lifetime spend</p>
                <p className="mt-1 text-2xl font-semibold text-[#161A21]">${selectedCustomer.spend.toLocaleString()}</p>
                <p className="mt-2 text-sm text-[#3C87E9] font-medium">{selectedCustomer.orders} orders placed</p>
              </div>

              <div className="space-y-2 text-sm text-[#697586]">
                <div className="flex items-center justify-between border-b border-[#EAF0F6] pb-2.5">
                  <span>Email</span>
                  <span className="font-medium text-[#161A21]">{selectedCustomer.email}</span>
                </div>
                <div className="flex items-center justify-between border-b border-[#EAF0F6] pb-2.5">
                  <span>Phone</span>
                  <span className="font-medium text-[#161A21]">{selectedCustomer.location}</span>
                </div>
                <div className="flex items-center justify-between border-b border-[#EAF0F6] pb-2.5">
                  <span>Joined</span>
                  <span className="font-medium text-[#161A21]">{selectedCustomer.joinDate}</span>
                </div>
                <div className="flex items-center justify-between border-b border-[#EAF0F6] pb-2.5">
                  <span>Last order</span>
                  <span className="font-medium text-[#161A21]">{selectedCustomer.lastOrder}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Segment</span>
                  <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${segmentStyles[selectedCustomer.segment]}`}>
                    {selectedCustomer.segment}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                <button
                  onClick={() =>
                    toast.success(`Message sent to ${selectedCustomer.name}`)
                  }
                  className="press flex-1 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.5)] transition-all hover:shadow-[0_10px_26px_-6px_rgba(37,99,235,0.65)]"
                >
                  Message
                </button>
                <button
                  onClick={() =>
                    toast.info(`Editing ${selectedCustomer.name}'s account`)
                  }
                  className="press flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-[#161A21] transition hover:bg-slate-50"
                >
                  Edit
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-5 rounded-2xl border border-dashed border-[#D9E2EC] bg-[#F7FAFD] p-6 text-center text-sm text-[#697586]">
              Select a customer to view their account summary.
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
