"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import HeaderActions from "@/components/Dashboard/HeaderActions";

interface Vendor {
  id: number;
  name: string;
  company: string;
  email: string;
  phone: string;
  status: "Active" | "Inactive";
}

export default function VendorsPage() {
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [loading, setLoading] = useState(true);
  const [openModal, setOpenModal] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null);
  const [form, setForm] = useState({ name: "", company: "", email: "", phone: "", status: "Active" as "Active" | "Inactive" });

  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [vendorToDelete, setVendorToDelete] = useState<Vendor | null>(null);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const showToast = (message: string, type: "success" | "error") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    fetch("/api/vendors")
      .then((res) => res.json())
      .then((data) => {
        setVendors(data || []);
      })
      .finally(() => setLoading(false));
  }, []);

  const resetForm = () => {
    setForm({ name: "", company: "", email: "", phone: "", status: "Active" });
    setSelectedVendor(null);
  };

  const openAdd = () => {
    resetForm();
    setOpenModal(true);
  };

  const openEdit = (vendor: Vendor) => {
    setForm({ ...vendor });
    setSelectedVendor(vendor);
    setOpenModal(true);
  };

  const handleSubmit = async () => {
    setIsSaving(true);
    try {
      const url = "/api/vendors";
      const method = selectedVendor ? "PUT" : "POST";
      const payload = selectedVendor ? { id: selectedVendor.id, ...form } : form;

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (!response.ok) {
        console.error(data.error || "Vendor save failed");
        showToast(data.error || "Failed to save vendor.", "error");
        return;
      }

      setVendors((prev) => {
        if (selectedVendor) {
          return prev.map((item) => (item.id === data.id ? data : item));
        }
        return [...prev, data];
      });

      showToast(`Vendor successfully ${selectedVendor ? "updated" : "created"}!`, "success");
      setOpenModal(false);
      resetForm();
    } catch (err) {
      console.error(err);
      showToast("An unexpected error occurred.", "error");
    } finally {
      setIsSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!vendorToDelete) return;
    setIsDeleting(true);
    try {
      const response = await fetch("/api/vendors", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: vendorToDelete.id }),
      });
      
      if (!response.ok) {
        showToast("Failed to delete vendor.", "error");
        return;
      }

      setVendors((prev) => prev.filter((item) => item.id !== vendorToDelete.id));
      showToast("Vendor deleted successfully.", "success");
    } catch (err) {
      console.error(err);
      showToast("An unexpected error occurred.", "error");
    } finally {
      setIsDeleting(false);
      setDeleteOpen(false);
      setVendorToDelete(null);
    }
  };

  return (
    <div className="p-6 min-h-screen bg-[#f7f9fc] dark:bg-slate-950 dark:text-slate-100">
      
      {/* Toast Notification */}
      {toast && (
        <div className={`fixed top-4 right-4 z-[60] px-4 py-3 rounded-lg shadow-lg text-sm text-white transition-all ${
          toast.type === "success" ? "bg-green-500" : "bg-red-500"
        }`}>
          {toast.message}
        </div>
      )}

      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-xl font-semibold text-[#161A21] dark:text-slate-100">Vendor Management</h1>
          <p className="text-sm text-gray-500 dark:text-slate-400 mt-1">Manage supplier contacts and vendor details.</p>
        </div>

        <HeaderActions />
      </div>

      <div className="flex justify-end gap-3 mb-4">
        <button
          onClick={openAdd}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm flex items-center gap-2"
        >
          <Plus size={16} /> Add Vendor
        </button>
      </div>

      <div className="bg-white border border-[#D3DCE3] rounded-xl overflow-hidden dark:bg-slate-900 dark:border-slate-700">
        {loading ? (
          <div className="py-20 text-center text-gray-500 dark:text-slate-400">Loading vendors...</div>
        ) : vendors.length === 0 ? (
          <div className="py-20 text-center text-gray-500 dark:text-slate-400">No vendors found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead className="bg-gray-50 dark:bg-slate-800 dark:text-slate-300">
                <tr>
                  <th className="p-4 text-left">Name</th>
                  <th className="p-4 text-left">Company</th>
                  <th className="p-4 text-left">Email</th>
                  <th className="p-4 text-left">Phone</th>
                  <th className="p-4 text-left">Status</th>
                  <th className="p-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {vendors.map((vendor) => (
                  <tr key={vendor.id} className="border-t border-gray-100 hover:bg-gray-50 dark:border-slate-700 dark:hover:bg-slate-800">
                    <td className="p-4 dark:text-slate-100">{vendor.name}</td>
                    <td className="p-4 dark:text-slate-200">{vendor.company}</td>
                    <td className="p-4 dark:text-slate-200">{vendor.email}</td>
                    <td className="p-4 dark:text-slate-200">{vendor.phone}</td>
                    <td className="p-4">
                      <span
                        className={`px-3 py-1 text-xs rounded-full ${
                          vendor.status === "Active"
                            ? "bg-green-100 text-green-600"
                            : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400"
                        }`}
                      >
                        {vendor.status}
                      </span>
                    </td>
                    <td className="p-4 text-center flex items-center justify-center gap-2">
                      <button onClick={() => openEdit(vendor)} className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700">
                        <Pencil size={16} />
                      </button>
                      <button 
                        onClick={() => {
                          setVendorToDelete(vendor);
                          setDeleteOpen(true);
                        }} 
                        className="p-2 rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-700 dark:bg-rose-900 dark:hover:bg-rose-800 dark:text-rose-100"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {openModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg p-6 dark:bg-slate-900 dark:text-slate-100">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <h2 className="text-xl font-semibold">{selectedVendor ? "Edit Vendor" : "Add Vendor"}</h2>
                <p className="text-sm text-gray-500 dark:text-slate-400">Save vendor details to the backend API.</p>
              </div>
              <button onClick={() => setOpenModal(false)} className="p-2 rounded-lg bg-gray-100 dark:bg-slate-700">
                <X size={18} />
              </button>
            </div>

            <div className="grid gap-4">
              <label className="block">
                <span className="text-sm font-medium">Vendor Name</span>
                <input
                  value={form.name}
                  onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                  className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium">Company</span>
                <input
                  value={form.company}
                  onChange={(e) => setForm((prev) => ({ ...prev, company: e.target.value }))}
                  className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium">Email</span>
                <input
                  value={form.email}
                  onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                  className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium">Phone</span>
                <input
                  value={form.phone}
                  onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                  className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium">Status</span>
                <select
                  value={form.status}
                  onChange={(e) => setForm((prev) => ({ ...prev, status: e.target.value as "Active" | "Inactive" }))}
                  className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                >
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </label>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button 
                onClick={() => setOpenModal(false)} 
                disabled={isSaving}
                className="px-4 py-2 rounded-lg border border-gray-300 dark:border-slate-700 dark:text-slate-100 disabled:opacity-50"
              >
                Cancel
              </button>
              <button 
                onClick={handleSubmit} 
                disabled={isSaving}
                className="px-4 py-2 rounded-lg bg-[#3C87E9] text-white disabled:opacity-50 flex items-center gap-2"
              >
                {isSaving ? "Saving..." : selectedVendor ? "Update Vendor" : "Create Vendor"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete confirmation modal */}
      {deleteOpen && vendorToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white w-96 rounded-2xl p-6 shadow-xl relative animate-in fade-in zoom-in-95 duration-200 dark:bg-slate-900 dark:text-slate-100">
            <h2 className="text-lg font-bold text-[#161A21] mb-2 dark:text-slate-100">Delete Vendor</h2>
            <p className="text-sm text-gray-500 mb-4 dark:text-slate-400">Are you sure you want to delete <strong>{vendorToDelete.name}</strong>?</p>

            <div className="flex justify-end gap-3 mt-6 border-t border-gray-100 pt-4 dark:border-slate-700">
              <button
                onClick={() => {
                  setDeleteOpen(false);
                  setVendorToDelete(null);
                }}
                disabled={isDeleting}
                className="px-4 py-2 border border-[#B8C4D4] rounded-lg text-sm text-[#161A21] hover:bg-gray-50 transition dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                onClick={confirmDelete}
                disabled={isDeleting}
                className="bg-[#D92D20] text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-red-700 transition disabled:opacity-50 flex items-center gap-2"
              >
                {isDeleting ? "Deleting..." : "Delete Vendor"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
