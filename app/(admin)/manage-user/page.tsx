"use client";

import { useEffect, useState } from "react";
import {
  Search,
  Filter,
  Pencil,
  Trash2,
  LayoutGrid,
  List,
  Plus,
  ChevronLeft,
  ChevronRight,
  Bell,
  ChevronDown,
  AlertCircle,
} from "lucide-react";
import Image from "next/image";
import Skeleton from "@/components/Skeleton/Skeleton";
import Modal from "@/components/ManageUsers/AddAdminModal/AddModal";
import EditModal, { AdminUser } from "@/components/ManageUsers/AddAdminModal/EditModal";
import DeleteModal, { DeleteUser } from "@/components/ManageUsers/AddAdminModal/DeleteModal";
import FilterPanel from "@/components/ManageUsers/Filters/FilterPanel";

type Status = "Active" | "Suspended" | "Deactivated";

type Permissions = {
  active: boolean;
  reports: boolean;
  edit: boolean;
  orders: boolean;
};

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: Status;
  avatar: string;
  permissions: Permissions;
}

type NewAdminPayload = {
  name: string;
  email: string;
  role: string;
  status: Status;
  avatar: string;
  permissions: Permissions;
};

export default function ManageUser() {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [openModal, setOpenModal] = useState(false);
  const [users, setUsers] = useState<User[]>([]);
  const [isSelectMode, setIsSelectMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  // edit modal
  const [openEdit, setOpenEdit] = useState(false);
  const [selectedUser, setSelectedUser] = useState<AdminUser | null>(null);
  // delete modal
  const [openDelete, setOpenDelete] = useState(false);
  const [deleteUser, setDeleteUser] = useState<DeleteUser | null>(null);
  // filter
  const [openFilter, setOpenFilter] = useState(false);
  const [filterRoles, setFilterRoles] = useState<string[]>([]);
  const [filterStatus, setFilterStatus] = useState<string[]>([]);

  const loadAdmins = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/admin");
      if (!response.ok) {
        throw new Error("Failed to load admin data");
      }
      const data = await response.json();
      setUsers(data || []);
    } catch (error: any) {
      console.error("Failed to load admins", error);
      setError(error.message || "Failed to load admins");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAdmins();
  }, []);

  const filtered = users.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase());
    const matchesRole = filterRoles.length === 0 || filterRoles.includes(u.role);
    const matchesStatus = filterStatus.length === 0 || filterStatus.includes(u.status);
    return matchesSearch && matchesRole && matchesStatus;
  });

  const getStatusColor = (status: Status) => {
    if (status === "Active") return "bg-[#dfffde] text-[#0b8406]";
    if (status === "Suspended") return "bg-[#fff3de] text-[#cc8b35]";
    if (status === "Deactivated") return "bg-[#ffdede] text-[#db1f35]";
  };

  const enableSelectMode = () => {
    setIsSelectMode(true);
    setSelectedIds([]);
  };

  const handleCreateAdmin = async (payload: NewAdminPayload) => {
    try {
      const response = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (!response.ok) {
        console.error(data.error || "Failed to create admin");
        return;
      }

      setUsers((prev) => [...prev, data]);
      setOpenModal(false);
    } catch (error) {
      console.error("Failed to create admin", error);
    }
  };

  const handleUpdateAdmin = async (updated: AdminUser) => {
    try {
      const response = await fetch("/api/admin", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated),
      });

      const data = await response.json();
      if (!response.ok) {
        console.error(data.error || "Failed to update admin");
        return;
      }

      setUsers((prev) => prev.map((u) => (u.id === data.id ? data : u)));
      setOpenEdit(false);
    } catch (error) {
      console.error("Failed to update admin", error);
    }
  };

  const handleDeleteAdmin = async (id: number) => {
    try {
      const response = await fetch("/api/admin", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });

      const data = await response.json();
      if (!response.ok) {
        console.error(data.error || "Failed to delete admin");
        return;
      }

      setUsers((prev) => prev.filter((u) => u.id !== id));
      setOpenDelete(false);
    } catch (error) {
      console.error("Failed to delete admin", error);
    }
  };

  const cancelSelectMode = () => {
    setIsSelectMode(false);
    setSelectedIds([]);
  };

  const toggleSelect = (id: number) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === filtered.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filtered.map(u => u.id));
    }
  };

  const isSelected = (id: number) => selectedIds.includes(id);

  return (
    <div className="flex-1 bg-[#F5F7FA] min-h-screen dark:bg-slate-950 dark:text-slate-100">
      {/* HEADER */}
      <header className="px-8 py-4 flex items-center justify-between border-b border-gray-200 bg-white dark:border-slate-700 dark:bg-slate-900">
        <h1 className="text-2xl font-bold text-[#161A21] dark:text-slate-100">Admin Management</h1>

        <div className="flex items-center gap-4">
          {/* Search bar inside header */}
          <div className="relative">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search"
              className="pl-4 pr-10 h-10 border border-gray-200 rounded-lg text-sm w-[260px] focus:outline-none focus:border-[#3C87E9] focus:ring-1 focus:ring-[#3C87E9] transition-all text-[#161A21] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
            <Search size={16} className="absolute right-3 top-3 text-gray-400 dark:text-slate-400" />
          </div>

          {/* Notification */}
          <button className="relative flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white hover:bg-gray-50 transition dark:border-slate-700 dark:bg-slate-800">
            <Bell className="w-5 h-5 text-gray-600 dark:text-slate-300" />
          </button>

          {/* Profile */}
          <button className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-3 py-1.5 hover:bg-gray-50 transition dark:border-slate-700 dark:bg-slate-800">
            <Image
              src="/pic1.png"
              alt="Profile"
              width={32}
              height={32}
              className="rounded-full object-cover"
            />

            <div className="text-left leading-tight">
              <h3 className="text-[13px] font-semibold text-[#161A21] dark:text-slate-100">
                John Doe
              </h3>
              <p className="text-[11px] text-gray-400 dark:text-slate-400">
                Admin
              </p>
            </div>
            <ChevronDown className="w-4 h-4 text-gray-450 dark:text-slate-400" />
          </button>
        </div>
      </header>

      {/* Top action bar */}
      <div className="p-8">
        <div className="flex justify-between items-center gap-3 mb-6">
          {isSelectMode ? (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div
                  className={`w-5 h-5 rounded border flex items-center justify-center cursor-pointer transition ${
                    selectedIds.length === filtered.length && filtered.length > 0
                      ? 'bg-[#3C87E9] border-[#3C87E9]'
                      : 'border-gray-300 bg-white'
                  }`}
                  onClick={toggleSelectAll}
                >
                  {selectedIds.length === filtered.length && filtered.length > 0 && (
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M10 3L4.5 8.5L2 6" stroke="white" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  )}
                </div>
                <span className="text-sm font-semibold text-[#161A21]">{selectedIds.length} selected</span>
              </div>
              <button
                onClick={cancelSelectMode}
                className="text-sm font-bold text-[#D92D20] hover:text-red-700 transition"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              onClick={enableSelectMode}
              className="border text-[#161A21] border-[#B8C4D4] hover:bg-gray-50 transition h-10 px-4 rounded-lg flex items-center text-sm font-semibold"
            >
              Select
            </button>
          )}

          <div className="flex gap-3 items-center">
            <button
              onClick={() => setOpenFilter(true)}
              className="border border-[#B8C4D4] hover:bg-gray-50 transition h-10 px-4 rounded-lg flex items-center gap-2 text-sm font-semibold text-[#161A21]"
            >
              <Filter size={16} /> Filters
            </button>

            <div className="flex gap-3  rounded-lg p-1">
              <button
                onClick={() => setView("grid")}
                className={`px-3 py-1.5 rounded transition ${
                  view === "grid" ? "bg-[#3C87E9] text-white shadow-sm" : "text-gray-500 hover:bg-gray-50"
                }`}
              >
                Grid View
              </button>

              <button
                onClick={() => setView("list")}
                className={`px-3 py-1.5 rounded border transition ${
                  view === "list" ? "bg-[#3C87E9] text-white shadow-sm" : "text-gray-500 hover:bg-gray-50"
                }`}
              >
                List View
              </button>
            </div>

            <button
              onClick={() => setOpenModal(true)}
              className="bg-[#3C87E9] text-white px-4 h-10 rounded-lg flex items-center gap-2 text-sm font-semibold hover:bg-blue-600 transition"
            >
              <Plus size={16} /> Add Admin
            </button>
          </div>
        </div>

        {loading ? (
          <Skeleton />
        ) : error ? (
          /* ===== ERROR STATE ===== */
          <div className="bg-white rounded-2xl border border-gray-200 py-24 flex flex-col items-center justify-center text-center px-4 animate-in fade-in duration-200 dark:bg-slate-900 dark:border-slate-700">
            <div className="w-16 h-16 rounded-full bg-rose-50 flex items-center justify-center mb-4">
              <AlertCircle className="w-8 h-8 text-rose-600" />
            </div>
            <h2 className="text-lg font-bold text-[#161A21] mb-2 dark:text-slate-100">We could not load admin users</h2>
            <p className="text-gray-500 text-sm max-w-sm mb-6 dark:text-slate-400">
              There was a problem communicating with the server. Please check your connection and try again.
            </p>
            <button
              onClick={() => loadAdmins()}
              className="bg-[#3C87E9] text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-blue-600 transition"
            >
              Retry
            </button>
          </div>
        ) : filtered.length === 0 ? (
          /* ===== NO ADMIN FOUND UI ===== */
          <div className="bg-white rounded-2xl border border-gray-200 py-24 flex flex-col items-center justify-center text-center px-4 animate-in fade-in duration-200 dark:bg-slate-900 dark:border-slate-700">
            <div className="w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center mb-4">
              <svg width="24" height="24" fill="none" stroke="#3C87E9" strokeWidth="2">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 20c2-4 14-4 16 0" />
              </svg>
            </div>

            <h2 className="text-lg font-bold text-[#161A21] mb-2 dark:text-slate-100">No admins found</h2>
            <p className="text-gray-500 text-sm max-w-sm mb-6 dark:text-slate-400">
              There are currently no admins matching these filters in the system. Add a new admin to get started.
            </p>

            <button
              onClick={() => setOpenModal(true)}
              className="bg-[#3C87E9] text-white px-5 py-2 rounded-lg flex items-center gap-2 text-sm font-semibold hover:bg-blue-600 transition"
            >
              <Plus size={16} /> Add Admin
            </button>
          </div>
        ) : (
          <>
            {/* GRID VIEW */}
            {view === "grid" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filtered.map((user) => (
                  <div
                    key={user.id}
                    className={`bg-white border rounded-2xl p-5 flex flex-col justify-between transition-all duration-200 select-none ${
                      isSelectMode ? 'cursor-pointer hover:border-[#3C87E9]' : ''
                    } ${
                      isSelected(user.id)
                        ? 'border-[#3C87E9] border-2 shadow-md ring-1 ring-[#3C87E9]'
                        : 'border-gray-200 hover:shadow-sm'
                    } dark:border-slate-700 dark:bg-slate-900`}
                    onClick={isSelectMode ? () => toggleSelect(user.id) : undefined}
                  >
                    <div>
                      {isSelectMode && (
                        <div className="flex justify-end mb-2">
                          <div className={`w-5 h-5 rounded border flex items-center justify-center transition-all ${
                            isSelected(user.id)
                              ? 'bg-[#3C87E9] border-[#3C87E9]'
                              : 'border-gray-300 bg-white'
                          }`}>
                            {isSelected(user.id) && (
                              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                                <path d="M10 3L4.5 8.5L2 6" stroke="white" strokeWidth="2" strokeLinecap="round" />
                              </svg>
                            )}
                          </div>
                        </div>
                      )}

                      <div className="flex gap-3 items-center">
                        <Image
                          src={user.avatar}
                          alt={user.name}
                          width={40}
                          height={40}
                          className="rounded-full object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-bold text-[14px] text-[#161A21] dark:text-slate-100 truncate">{user.name}</p>
                          <p className="text-[12px] text-gray-500 dark:text-slate-400 truncate">{user.email}</p>
                        </div>
                      </div>

                      <div className="flex justify-between items-center mt-6">
                        <span className="font-semibold text-sm text-gray-700 dark:text-slate-100">{user.role}</span>
                        <span className={`px-3 py-0.5 rounded-full text-xs font-semibold ${getStatusColor(user.status)}`}>
                          {user.status}
                        </span>
                      </div>
                    </div>

                    <div className="border-t border-gray-150 mt-5 pt-4 flex justify-end gap-2 dark:border-slate-700">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedUser(user);
                          setOpenEdit(true);
                        }}
                        className="bg-[#fafbfd] hover:bg-gray-100 text-gray-600 p-2 rounded-lg border border-gray-205 transition dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-700"
                      >
                        <Pencil size={15} className="cursor-pointer" />
                      </button>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setDeleteUser({
                            id: user.id,
                            name: user.name,
                            email: user.email,
                            avatar: user.avatar,
                          });
                          setOpenDelete(true);
                        }}
                        className="bg-[#fafbfd] hover:bg-red-50 text-red-500 p-2 rounded-lg border border-gray-205 transition dark:bg-slate-800 dark:border-slate-700 dark:text-red-400 dark:hover:bg-slate-700"
                      >
                        <Trash2 size={15} className="cursor-pointer" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* LIST VIEW */}
            {view === "list" && (
              <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm dark:bg-slate-900 dark:border-slate-700">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 border-b border-gray-200 dark:bg-slate-900 dark:border-slate-700">
                    <tr className="text-left text-[#697586] font-semibold text-[13px] dark:text-slate-400">
                      {isSelectMode && <th className="p-4 w-12 text-center"></th>}
                      <th className={`py-3.5 ${isSelectMode ? "" : "pl-6"}`}>Name</th>
                      <th className="py-3.5">Role</th>
                      <th className="py-3.5">Email</th>
                      <th className="py-3.5">Status</th>
                      <th className="py-3.5 text-center pr-6">Actions</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
                    {filtered.map((u) => (
                      <tr
                        key={u.id}
                        className={`transition-colors text-[#161A21] ${
                          isSelectMode ? 'cursor-pointer hover:bg-gray-50 dark:hover:bg-slate-800' : ''
                        } ${isSelected(u.id) ? 'bg-[#EAF3FF] dark:bg-slate-800' : ''}`}
                        onClick={isSelectMode ? () => toggleSelect(u.id) : undefined}
                      >
                        {isSelectMode && (
                          <td className="p-4 text-center">
                            <div className={`w-5 h-5 mx-auto rounded border flex items-center justify-center transition-all ${
                              isSelected(u.id)
                                ? 'bg-[#3C87E9] border-[#3C87E9]'
                                : 'border-gray-300 bg-white'
                            }`}>
                              {isSelected(u.id) && (
                                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                                  <path d="M10 3L4.5 8.5L2 6" stroke="white" strokeWidth="2" strokeLinecap="round" />
                                </svg>
                              )}
                            </div>
                          </td>
                        )}
                        <td className={`flex items-center gap-3 py-3.5 ${!isSelectMode && 'pl-6'}`}>
                          <Image
                            src={u.avatar}
                            alt={u.name}
                            width={32}
                            height={32}
                            className="rounded-full object-cover shrink-0"
                          />
                          <span className="font-semibold text-sm dark:text-slate-100">{u.name}</span>
                        </td>
                        <td className="py-3.5 text-sm text-gray-700 dark:text-slate-100">{u.role}</td>
                        <td className="py-3.5 text-sm text-gray-500 dark:text-slate-400">{u.email}</td>
                        <td className="py-3.5">
                          <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${getStatusColor(u.status)}`}>
                            {u.status}
                          </span>
                        </td>
                        <td className="py-3.5 text-center pr-6">
                          <div className="flex justify-center gap-3">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedUser(u);
                                setOpenEdit(true);
                              }}
                              className="text-gray-500 hover:text-gray-900 transition p-1 hover:bg-gray-100 rounded dark:text-slate-300 dark:hover:bg-slate-700"
                            >
                              <Pencil size={15} />
                            </button>

                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setDeleteUser({
                                  id: u.id,
                                  name: u.name,
                                  email: u.email,
                                  avatar: u.avatar,
                                });
                                setOpenDelete(true);
                              }}
                              className="text-red-500 hover:text-red-700 transition p-1 hover:bg-red-50 rounded dark:text-red-400 dark:hover:bg-slate-700"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>

      {/* PAGINATION */}
      {filtered.length > 0 && (
        <div className="flex justify-center gap-2 mt-4 pb-12">
          <button className="w-9 h-9 border border-[#B8C4D4] hover:bg-gray-50 text-gray-600 rounded-lg flex items-center justify-center transition dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
            <ChevronLeft size={16} />
          </button>

          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              onClick={() => setPage(n)}
              className={`w-9 h-9 rounded-lg text-sm transition-colors ${
                page === n
                  ? "bg-[#3C87E9] text-white border border-[#3C87E9] font-bold"
                  : "border border-[#B8C4D4] text-gray-700 hover:bg-gray-50 font-medium"
              } dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300`}
            >
              {n}
            </button>
          ))}

          <button className="w-9 h-9 border border-[#B8C4D4] hover:bg-gray-50 text-gray-600 rounded-lg flex items-center justify-center transition dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
            <ChevronRight size={16} />
          </button>
        </div>
      )}

      {/* modals */}
      <Modal open={openModal} onClose={() => setOpenModal(false)} onSubmit={handleCreateAdmin} />

      <EditModal
        open={openEdit}
        user={selectedUser}
        onClose={() => setOpenEdit(false)}
        onSave={handleUpdateAdmin}
      />

      <DeleteModal
        open={openDelete}
        user={deleteUser}
        onClose={() => setOpenDelete(false)}
        onDelete={handleDeleteAdmin}
      />

      <FilterPanel
        open={openFilter}
        onClose={() => setOpenFilter(false)}
        selectedRoles={filterRoles}
        selectedStatus={filterStatus}
        onApplyFilters={(roles, status) => {
          setFilterRoles(roles);
          setFilterStatus(status);
        }}
      />
    </div>
  );
}
