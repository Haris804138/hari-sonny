"use client";

import { useState } from "react";
import { Plus, Pencil, Trash2, X, Search, Info } from "lucide-react";
import { useToast } from "@/components/ui/Toast";
import { ApiError, sellersApi } from "@/lib/api";

interface Vendor {
  // Local id for list bookkeeping (the backend has no "list sellers" endpoint).
  localId: number;
  backendId?: number | string;
  name: string;
  company: string;
  email: string;
  phone: string;
  status: "Active" | "Inactive";
}

let nextLocalId = 1;

function sellerField(value: unknown, key: string): string {
  if (!value || typeof value !== "object") return "";
  const result = (value as Record<string, unknown>)[key];
  return typeof result === "string" ? result : "";
}

function mapSeller(value: unknown, fallback: { name: string; email: string; phone: string }): Vendor {
  const record = value && typeof value === "object" ? value as Record<string, unknown> : {};
  const id = record.id;
  return {
    localId: nextLocalId++,
    backendId: typeof id === "string" || typeof id === "number" ? id : undefined,
    name: sellerField(value, "userName") || fallback.name,
    company: sellerField(value, "businessName"),
    email: sellerField(value, "email") || fallback.email,
    phone: sellerField(value, "phone") || fallback.phone,
    status: "Active",
  };
}

export default function VendorsPage() {
  const toast = useToast();
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [openModal, setOpenModal] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [lookupEmail, setLookupEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    password: "",
    status: "Active" as "Active" | "Inactive",
  });

  const resetForm = () => {
    setForm({ name: "", company: "", email: "", phone: "", password: "", status: "Active" });
    setSelectedVendor(null);
  };

  const openAdd = () => {
    resetForm();
    setOpenModal(true);
  };

  const openEdit = (vendor: Vendor) => {
    setForm({ ...vendor, password: "" });
    setSelectedVendor(vendor);
    setOpenModal(true);
  };

  const handleSubmit = async () => {
    if (busy) return;
    setMessage(null);
    if (!form.name.trim() || !form.email.trim() || (!selectedVendor && !form.password.trim())) {
      toast.warning("Username, email, and password are required");
      return;
    }
    setBusy(true);
    try {
      const wasEditing = !!selectedVendor;
      const result = wasEditing && selectedVendor?.backendId !== undefined
        ? await sellersApi.update(selectedVendor.backendId, {
            userName: form.name.trim(), email: form.email.trim(), phone: form.phone.trim(), role: "SELLER",
          })
        : await sellersApi.create({
            userName: form.name.trim(), email: form.email.trim(), phone: form.phone.trim(), password: form.password, role: "SELLER",
          });
      const next = mapSeller(result, { name: form.name.trim(), email: form.email.trim(), phone: form.phone.trim() });
      setVendors((prev) => wasEditing && selectedVendor
        ? prev.map((item) => item.localId === selectedVendor.localId ? { ...next, localId: item.localId } : item)
        : [...prev, next]);
      setOpenModal(false);
      resetForm();
      setMessage("Seller saved successfully.");
      toast.success(wasEditing ? "Vendor updated successfully" : "Vendor created successfully");
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Unable to save seller");
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (localId: number) => {
    const vendor = vendors.find((v) => v.localId === localId);
    if (!vendor?.backendId || busy) return;
    setBusy(true);
    try {
      await sellersApi.remove(vendor.backendId);
      setVendors((prev) => prev.filter((item) => item.localId !== localId));
      toast.success(`Vendor ${vendor.company ? `“${vendor.company}” ` : ""}deleted`);
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Unable to delete seller");
    } finally {
      setBusy(false);
    }
  };

  const handleLookup = async () => {
    if (!lookupEmail.trim()) {
      toast.warning("Enter an email to look up");
      return;
    }
    setMessage(null);
    if (busy) return;
    setBusy(true);
    try {
      const email = lookupEmail.trim();
      const result = await sellersApi.byEmail(email);
      const seller = mapSeller(result, { name: email, email, phone: "" });
      setVendors((prev) => [...prev.filter((item) => item.email !== seller.email), seller]);
      setMessage(`Found seller: ${seller.name}${seller.company ? ` (${seller.company})` : ""}.`);
      toast.success(`Found seller: ${seller.company || seller.name}`);
      setLookupEmail("");
    } catch (err) {
      const message = err instanceof ApiError && err.status === 404 ? "No seller found with that email." : err instanceof ApiError ? err.message : "Unable to look up seller";
      setMessage(message);
      toast.error(message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="animate-fade-in-down mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Vendor Management</h1>
          <p className="text-sm text-slate-500">Register sellers and look them up via the Java backend.</p>
        </div>

        <button
          onClick={openAdd}
          className="press flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.5)] transition-all hover:shadow-[0_10px_26px_-6px_rgba(37,99,235,0.65)]"
        >
          <Plus size={16} /> Add Vendor
        </button>
      </div>

      {/* Backend limitation note */}
      <div className="mb-4 flex items-start gap-2 rounded-lg border border-blue-100 bg-blue-50 p-3 text-sm text-blue-800">
        <Info size={16} className="mt-0.5 shrink-0" />
        <span>
          The backend exposes seller registration and lookup but no “list all sellers” endpoint,
          so this list shows sellers you create or look up during this session.
        </span>
      </div>

      {/* Lookup */}
      <div className="mb-4 flex gap-2">
        <div className="relative flex-1 max-w-md">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={lookupEmail}
            onChange={(e) => setLookupEmail(e.target.value)}
            placeholder="Look up seller by email"
            className="w-full border border-gray-200 rounded-lg pl-9 pr-3 py-2 text-sm"
          />
        </div>
        <button onClick={handleLookup} className="press rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:border-blue-300 hover:text-blue-600">
          Look up
        </button>
      </div>

      {message && (
        <div className="mb-4 rounded-lg bg-gray-100 p-3 text-sm text-gray-700">{message}</div>
      )}

      <div className="bg-white rounded-2xl shadow-sm p-4">
        {vendors.length === 0 ? (
          <div className="py-20 text-center text-gray-500">
            No sellers yet. Add or look up a seller to get started.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-4 text-left">Username</th>
                  <th className="p-4 text-left">Company</th>
                  <th className="p-4 text-left">Email</th>
                  <th className="p-4 text-left">Phone</th>
                  <th className="p-4 text-left">Status</th>
                  <th className="p-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {vendors.map((vendor) => (
                  <tr key={vendor.localId} className="border-t border-gray-100 hover:bg-gray-50">
                    <td className="p-4">{vendor.name}</td>
                    <td className="p-4">{vendor.company}</td>
                    <td className="p-4">{vendor.email}</td>
                    <td className="p-4">{vendor.phone}</td>
                    <td className="p-4">{vendor.status}</td>
                    <td className="p-4 text-center flex items-center justify-center gap-2">
                      <button onClick={() => openEdit(vendor)} className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200">
                        <Pencil size={16} />
                      </button>
                      <button onClick={() => handleDelete(vendor.localId)} className="p-2 rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-700">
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
        <div className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
          <div className="animate-pop-in w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <h2 className="text-xl font-semibold">{selectedVendor ? "Edit Vendor" : "Add Vendor"}</h2>
                <p className="text-sm text-gray-500">Register the seller with the Java backend.</p>
              </div>
              <button onClick={() => setOpenModal(false)} className="p-2 rounded-lg bg-gray-100">
                <X size={18} />
              </button>
            </div>

            <div className="grid gap-4">
              <label className="block">
                <span className="text-sm font-medium">Username</span>
                <input
                  value={form.name}
                  onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                  className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium">Company</span>
                <input
                  value={form.company}
                  onChange={(e) => setForm((prev) => ({ ...prev, company: e.target.value }))}
                  className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium">Email</span>
                <input
                  value={form.email}
                  onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                  className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium">Phone</span>
                <input
                  value={form.phone}
                  onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                  className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium">Password</span>
                <input
                  type="password"
                  value={form.password}
                  onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
                  className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium">Status</span>
                <select
                  value={form.status}
                  onChange={(e) => setForm((prev) => ({ ...prev, status: e.target.value as "Active" | "Inactive" }))}
                  className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2"
                >
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </label>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button onClick={() => setOpenModal(false)} className="press rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50">
                Cancel
              </button>
              <button onClick={handleSubmit} className="press rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.5)] transition-all hover:shadow-[0_10px_26px_-6px_rgba(37,99,235,0.65)]">
                {selectedVendor ? "Update Vendor" : "Create Vendor"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
