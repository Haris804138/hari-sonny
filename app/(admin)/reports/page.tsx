"use client";

import { useMemo, useState } from "react";
import {
  Search,
  RefreshCw,
  FileText,
  Download,
  CalendarDays,
  ChevronDown,
  BarChart2,
} from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";

type ReportStatus = "Completed" | "Pending" | "Failed";

type Report = {
  id: number;
  name: string;
  category: string;
  owner: string;
  status: ReportStatus;
  lastRun: string;
  schedule: string;
  size: string;
};

const reportSeed: Report[] = [
  {
    id: 1,
    name: "Monthly Revenue Summary",
    category: "Financial",
    owner: "Mia Johnson",
    status: "Completed",
    lastRun: "Today, 09:20 AM",
    schedule: "Daily",
    size: "1.2 MB",
  },
  {
    id: 2,
    name: "Top Selling Products",
    category: "Sales",
    owner: "Noah Brooks",
    status: "Pending",
    lastRun: "Jun 26, 2026",
    schedule: "Weekly",
    size: "820 KB",
  },
  {
    id: 3,
    name: "Customer Growth Breakdown",
    category: "Customer",
    owner: "Ava Martinez",
    status: "Completed",
    lastRun: "Jun 28, 2026",
    schedule: "Weekly",
    size: "1.0 MB",
  },
  {
    id: 4,
    name: "Refund & Returns Overview",
    category: "Operations",
    owner: "Daniel Kim",
    status: "Failed",
    lastRun: "Jun 28, 2026",
    schedule: "Monthly",
    size: "540 KB",
  },
  {
    id: 5,
    name: "Inventory Forecast",
    category: "Inventory",
    owner: "Leah Thomas",
    status: "Completed",
    lastRun: "Jun 27, 2026",
    schedule: "Weekly",
    size: "930 KB",
  },
  {
    id: 6,
    name: "Vendor Performance",
    category: "Vendor",
    owner: "Chris Ortega",
    status: "Pending",
    lastRun: "Jun 26, 2026",
    schedule: "Monthly",
    size: "760 KB",
  },
];

const statusStyles: Record<ReportStatus, string> = {
  Completed: "bg-emerald-50 text-emerald-700",
  Pending: "bg-amber-50 text-amber-700",
  Failed: "bg-rose-50 text-rose-700",
};

export default function ReportsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [currentView, setCurrentView] = useState("All reports");

  const filteredReports = useMemo(() => {
    return reportSeed.filter((report) => {
      const matchesSearch =
        report.name.toLowerCase().includes(search.toLowerCase()) ||
        report.owner.toLowerCase().includes(search.toLowerCase()) ||
        report.category.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "all" || report.status === statusFilter;
      const matchesCategory =
        categoryFilter === "all" || report.category === categoryFilter;

      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [search, statusFilter, categoryFilter]);

  const summaryCards = [
    {
      title: "Reports generated",
      value: 154,
      label: "Last 30 days",
      icon: <BarChart2 className="h-5 w-5 text-blue-600" />,
    },
    {
      title: "Scheduled reports",
      value: 28,
      label: "Active schedules",
      icon: <CalendarDays className="h-5 w-5 text-slate-600" />,
    },
    {
      title: "Export ready",
      value: 5,
      label: "Ready for download",
      icon: <Download className="h-5 w-5 text-emerald-600" />,
    },
  ];

  return (
    <div className="space-y-5 dark:bg-slate-950 dark:text-slate-100">
      <PageHeader
        title="Reports"
        description="Track report activity, review scheduled exports, and access key business insights in one place."
        action={
          <button
            type="button"
            onClick={() => setSearch("")}
            className="flex items-center gap-2 rounded-lg border border-[#D9E2EC] bg-white px-3 py-2 text-sm font-medium text-[#161A21] transition hover:bg-[#F5F8FC]"
          >
            <RefreshCw className="h-4 w-4" />
            Refresh
          </button>
        }
      />

      <div className="grid gap-4 xl:grid-cols-[1.75fr_0.95fr]">
        <div className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            {summaryCards.map((card) => (
              <div
                  key={card.title}
                  className="rounded-2xl border border-[#D9E2EC] bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900"
                >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm text-[#697586]">{card.title}</p>
                    <p className="mt-3 text-3xl font-semibold text-[#161A21]">
                      {card.value}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-[#F4F8FF] p-3 dark:bg-slate-800">
                    {card.icon}
                  </div>
                </div>
                <p className="mt-4 text-sm text-[#697586]">{card.label}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-[#D9E2EC] bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-2">
                <p className="text-sm text-[#697586]">Report library</p>
                <h2 className="text-xl font-semibold text-[#161A21]">
                  Active report workflows
                </h2>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
                <div className="relative w-full sm:w-[260px]">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#697586] dark:text-slate-400" />
                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search reports"
                    className="w-full rounded-lg border border-[#D9E2EC] bg-[#F7FAFD] py-2.5 pl-10 pr-3 text-sm outline-none focus:border-[#3C87E9] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <label className="flex items-center gap-2 rounded-lg border border-[#D9E2EC] bg-[#F7FAFD] px-3 py-2 text-sm text-[#697586] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
                    <span className="text-sm font-medium">Status</span>
                    <select
                      value={statusFilter}
                      onChange={(event) => setStatusFilter(event.target.value)}
                      className="cursor-pointer bg-transparent text-sm outline-none"
                    >
                      <option value="all">All</option>
                      <option value="Completed">Completed</option>
                      <option value="Pending">Pending</option>
                      <option value="Failed">Failed</option>
                    </select>
                  </label>

                  <label className="flex items-center gap-2 rounded-lg border border-[#D9E2EC] bg-[#F7FAFD] px-3 py-2 text-sm text-[#697586] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
                    <span className="text-sm font-medium">Category</span>
                    <select
                      value={categoryFilter}
                      onChange={(event) => setCategoryFilter(event.target.value)}
                      className="cursor-pointer bg-transparent text-sm outline-none"
                    >
                      <option value="all">All</option>
                      <option value="Financial">Financial</option>
                      <option value="Sales">Sales</option>
                      <option value="Customer">Customer</option>
                      <option value="Operations">Operations</option>
                      <option value="Inventory">Inventory</option>
                      <option value="Vendor">Vendor</option>
                    </select>
                  </label>
                </div>
              </div>
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead className="bg-[#F7FAFD] text-left text-[#697586] dark:bg-slate-900 dark:text-slate-400">
                  <tr>
                    <th className="px-4 py-3">Report name</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Owner</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Last run</th>
                    <th className="px-4 py-3">Schedule</th>
                    <th className="px-4 py-3">Size</th>
                    <th className="px-4 py-3">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredReports.map((report, index) => (
                    <tr
                      key={report.id}
                      className={`border-t border-[#E7EDF4] dark:border-slate-700 ${
                        index % 2 === 0 ? "bg-white dark:bg-slate-900" : "bg-[#FCFDFF] dark:bg-slate-800"
                      }`}
                    >
                      <td className="px-4 py-4 text-[#161A21] font-medium dark:text-slate-100">
                        {report.name}
                      </td>
                      <td className="px-4 py-4 text-[#454545] dark:text-slate-400">{report.category}</td>
                      <td className="px-4 py-4 text-[#454545] dark:text-slate-400">{report.owner}</td>
                      <td className="px-4 py-4">
                        <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[report.status]}`}>
                          {report.status}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-[#454545] dark:text-slate-400">{report.lastRun}</td>
                      <td className="px-4 py-4 text-[#454545] dark:text-slate-400">{report.schedule}</td>
                      <td className="px-4 py-4 text-[#454545] dark:text-slate-400">{report.size}</td>
                      <td className="px-4 py-4">
                        <button className="flex items-center gap-2 rounded-lg border border-[#D9E2EC] bg-white px-3 py-2 text-xs text-[#161A21] transition hover:bg-[#F5F8FC] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700">
                          <FileText className="h-4 w-4" />
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-[#697586] dark:text-slate-400">
                Showing {filteredReports.length} report(s) matching your filters.
              </p>
              <button className="inline-flex items-center gap-2 rounded-lg border border-[#D9E2EC] bg-white px-4 py-2 text-sm font-medium text-[#161A21] transition hover:bg-[#F5F8FC] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700">
                <Download className="h-4 w-4" />
                Export list
              </button>
            </div>
          </div>
        </div>

        <aside className="space-y-4">
          <div className="rounded-2xl border border-[#D9E2EC] bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-[#697586]">Recent activity</p>
                <h3 className="mt-2 text-lg font-semibold text-[#161A21]">Latest report runs</h3>
              </div>
              <button className="rounded-full border border-[#D9E2EC] p-2 text-[#697586] transition hover:bg-[#F5F8FC]">
                <ChevronDown className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-4">
              {reportSeed.slice(0, 4).map((report) => (
                <div key={report.id} className="rounded-2xl border border-[#E7EDF4] bg-[#F7FAFD] px-4 py-4 dark:border-slate-700 dark:bg-slate-800">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-medium text-[#161A21] dark:text-slate-100">{report.name}</p>
                    <span className={`rounded-full px-2 py-1 text-[11px] font-semibold ${statusStyles[report.status]}`}>
                      {report.status}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[#697586] dark:text-slate-400">{report.owner} · {report.lastRun}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#D9E2EC] bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <p className="text-sm text-[#697586]">Scheduled reports</p>
            <div className="mt-4 grid gap-3">
              {[
                { title: "Weekly sales digest", subtitle: "Next run: Jul 1, 2026" },
                { title: "Inventory snapshot", subtitle: "Next run: Jul 2, 2026" },
                { title: "Vendor scorecard", subtitle: "Next run: Jul 5, 2026" },
              ].map((item) => (
                <div key={item.title} className="rounded-2xl border border-[#E7EDF4] bg-[#F7FAFD] px-4 py-3 dark:border-slate-700 dark:bg-slate-800">
                  <p className="font-medium text-[#161A21] dark:text-slate-100">{item.title}</p>
                  <p className="text-sm text-[#697586] dark:text-slate-400">{item.subtitle}</p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
