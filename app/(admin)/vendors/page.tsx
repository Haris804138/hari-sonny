"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Plus, Pencil, Trash2, X, Search, Store, Info, Loader2 } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { useToast } from "@/components/ui/Toast";

import {
  ApiError,
  BACKEND_UNREACHABLE_MESSAGE,
  sellersApi,
  type Seller,
  type SellerUpdate,
} from "@/lib/api";

// The seller APIs have no "list all sellers" endpoint, so the list is built
// from business-name lookups performed on this page (each hit is upserted into
// the session list). A row is only editable/deletable once the backend returns
// an id for it; POST returns a boolean, so newly created sellers must be looked
// up again by business name before their record carries an id.
type VendorRow = {
  id?: string;
  userName: string;

import { ApiError, sellersApi } from "@/lib/api";

interface Vendor {
  // Local id for list bookkeeping (the backend has no "list sellers" endpoint).
  localId: number;
  backendId?: number | string;
  name: string;
  company: string;

  email: string;
  phone?: string;
  role?: string;
  status?: string;
  businessName?: string;
};

function errorMessage(err: unknown): string {
  if (err instanceof ApiError) {
    return err.isNetworkError ? BACKEND_UNREACHABLE_MESSAGE : err.message;
  }
  return "Something went wrong. Please try again.";
}

function toVendorRow(record: Seller, searchedName: string): VendorRow {
  return {
    id: record.id || undefined,
    userName: record.userName || "—",
    email: record.email || "—",
    phone: record.phone || "—",
    role: record.role,
    status: record.status,
    businessName: record.businessName?.trim() || searchedName,
  };
}

function statusBadge(label?: string): string {
  const s = (label ?? "").toLowerCase();
  if (s.includes("active")) return "bg-emerald-50 text-emerald-700";
  if (s.includes("inactive") || s.includes("suspend") || s.includes("block")) {
    return "bg-rose-50 text-rose-700";
  }
  return "bg-slate-100 text-slate-600";
}


const roleBadge: Record<string, string> = {
  SELLER: "bg-blue-50 text-blue-700",
  ADMIN: "bg-violet-50 text-violet-700",
  BUYER: "bg-slate-100 text-slate-700",
  SUPER_ADMIN: "bg-amber-50 text-amber-700",
};

const statusLabel = (label?: string) => label ?? "—";

// Debounce for the live business-name search: typing is settled for this long
// before a request actually goes out, so keystrokes don't hammer the API.
const SEARCH_DEBOUNCE_MS = 350;

// Outcome of one live-search run. The caller decides whether to toast (e.g.
// only on explicit Search/Enter, not on every keystroke).
type SearchResult =
  | { status: "cleared" }
  | { status: "found"; businessName: string; count: number }
  | { status: "not-found"; message: string }
  | { status: "error"; message: string };

export default function VendorsPage() {
  const toast = useToast();
  const [vendors, setVendors] = useState<VendorRow[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);

  const [openModal, setOpenModal] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState<VendorRow | null>(null);
  const [saving, setSaving] = useState(false);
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
    userName: "",
    businessName: "",
    email: "",
    phone: "",
    password: "",
  });

  const [confirmDelete, setConfirmDelete] = useState<VendorRow | null>(null);
  const [deleting, setDeleting] = useState(false);

  // Live-search bookkeeping: the debounce timer for typing, a sequence counter
  // that lets us drop stale responses so an older request can never overwrite a
  // newer one, and a mounted flag so results are never applied after unmount.
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const searchSeqRef = useRef(0);
  const searchAliveRef = useRef(true);

  const resetForm = () => {
    setForm({
      userName: "",
      businessName: "",
      email: "",
      phone: "",
      password: "",
    });
    setSelectedVendor(null);
  };

  const openAdd = () => {
    resetForm();
    setOpenModal(true);
  };

  const openEdit = (vendor: VendorRow) => {
    if (!vendor.id) {
      toast.warning(
        "This vendor record has no id from the backend, so it can't be updated. Search by business name again."
      );
      return;
    }
    setForm({
      userName: vendor.userName,
      businessName: vendor.businessName ?? "",
      email: vendor.email,
      phone: vendor.phone ?? "",
      password: "",
    });
    setSelectedVendor(vendor);
    setOpenModal(true);
  };


  // One live search run for a (possibly) partial query. Uses the exact-match
  // business-name endpoint; superseded runs return "cleared" so the caller can
  // ignore them. Empty input clears the result list.
  const runSearch = useCallback(async (term: string): Promise<SearchResult> => {
    const trimmed = term.trim();
    const seq = ++searchSeqRef.current;

    if (!trimmed) {
      setSearching(false);
      setSearchError(null);
      setVendors([]);
      return { status: "cleared" };
    }

    setSearching(true);
    setSearchError(null);

    try {
      const seller = await sellersApi.byBusiness(trimmed);
      // Drop the result if a newer search has since been issued or the page
      // unmounted while the request was in flight.
      if (!searchAliveRef.current || seq !== searchSeqRef.current) {
        return { status: "cleared" };
      }
      setSearching(false);
      if (!seller) {
        const message = `No vendor found for “${trimmed}”.`;
        setSearchError(message);
        setVendors([]);
        return { status: "not-found", message };
      }
      setVendors([toVendorRow(seller, trimmed)]);
      return {
        status: "found",
        businessName: seller.businessName ?? trimmed,
        count: 1,
      };
    } catch (err) {
      if (!searchAliveRef.current || seq !== searchSeqRef.current) {
        return { status: "cleared" };
      }
      setSearching(false);
      const message = errorMessage(err);
      setSearchError(message);
      return { status: "error", message };
    }
  }, []);

  // Live search: debounce typing, then run a search. Typing updates results
  // automatically without pressing the Search button.
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      debounceRef.current = null;
      void runSearch(searchTerm);
    }, SEARCH_DEBOUNCE_MS);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [searchTerm, runSearch]);

  // A result from a search that started before unmount must never update state.
  useEffect(() => {
    return () => {
      searchAliveRef.current = false;
    };
  }, []);

  // Search button / Enter key: flush the pending debounce and search
  // immediately, toasting the outcome (typing alone stays quiet to avoid toast
  // spam).
  const handleSearch = async (event?: React.FormEvent) => {
    event?.preventDefault();
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
      debounceRef.current = null;
    }
    const result = await runSearch(searchTerm);
    if (result.status === "cleared") {
      toast.warning("Enter a business name to search");
      return;
    }
    if (result.status === "found") {
      toast.success(
        result.count === 1
          ? `Found vendor: ${result.businessName}`
          : `Found ${result.count} vendors for “${searchTerm.trim()}”.`
      );
      return;
    }
    if (result.status === "not-found" || result.status === "error") {
      toast.error(result.message);
    }
  };

  const handleSubmit = async () => {
    setSaving(true);

    try {
      if (selectedVendor) {
        if (!selectedVendor.id) {
          toast.error("This vendor record has no id, so it can't be updated.");
          return;
        }
        const payload: SellerUpdate = {
          userName: form.userName,
          email: form.email,
          phone: form.phone || undefined,
        };
        if (form.password.trim()) payload.password = form.password;
        await sellersApi.update(selectedVendor.id, payload);
        setVendors((prev) =>
          prev.map((v) =>
            v.id === selectedVendor.id
              ? {
                  ...v,
                  userName: form.userName,
                  email: form.email,
                  phone: form.phone || v.phone,
                }
              : v
          )
        );
        toast.success("Vendor updated successfully");
      } else {
        if (!form.userName.trim() || !form.email.trim()) {
          toast.warning("Username and email are required");
          return;
        }
        if (form.password.length < 8) {
          toast.warning("Password must be at least 8 characters");
          return;
        }
        await sellersApi.create({
          userName: form.userName,
          email: form.email,
          phone: form.phone || "",
          password: form.password,
          role: "SELLER",
        });
        toast.success(
          "Seller created. Search by business name to load it into the list."
        );
      }
      setOpenModal(false);
      resetForm();
    } catch (err) {
      toast.error(errorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirmDelete) return;
    setDeleting(true);

    try {
      if (!confirmDelete.id) {
        toast.error("This vendor record has no id, so it can't be deleted.");
        return;
      }
      await sellersApi.remove(confirmDelete.id);
      setVendors((prev) => prev.filter((v) => v.id !== confirmDelete.id));
      toast.success(
        `Vendor ${confirmDelete.businessName || confirmDelete.userName} deleted`
      );
      setConfirmDelete(null);
    } catch (err) {
      toast.error(errorMessage(err));
    } finally {
      setDeleting(false);
    }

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
    <div className="space-y-5">
      <PageHeader
        title="Vendor Management"
        description="Register sellers and manage them via business-name lookup."
        action={
          <button
            onClick={openAdd}
            className="press flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.5)] transition-all hover:shadow-[0_10px_26px_-6px_rgba(37,99,235,0.65)]"
          >
            <Plus className="h-4 w-4" />
            Add Vendor
          </button>
        }
      />

      {/* Backend limitation note */}
      <div className="flex items-start gap-2 rounded-lg border border-blue-100 bg-blue-50 p-3 text-sm text-blue-800">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        <span>
          The backend has no “list all sellers” endpoint, so this list shows the
          sellers you look up by business name during this session.
        </span>
      </div>

      {/* Business name search */}
      <form
        onSubmit={handleSearch}
        className="flex flex-col gap-2 sm:flex-row sm:items-center"
      >
        <div className="relative w-full sm:max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#697586]" />
          <input
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search vendors by business name"
            className="w-full rounded-lg border border-[#D9E2EC] bg-[#F7FAFD] py-2.5 pl-10 pr-3 text-sm outline-none ring-0 focus:border-[#3C87E9]"
          />
        </div>
        <button
          type="submit"
          disabled={searching}
          className="press flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-[#161A21] transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {searching ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Store className="h-4 w-4 text-[#3C87E9]" />
          )}
          {searching ? "Searching..." : "Search"}
        </button>
      </form>

      {searchError && (
        <div className="flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">
          <span className="mt-0.5">{searchError}</span>
        </div>
      )}

      <div className="overflow-hidden rounded-2xl border border-[#D9E2EC] bg-white shadow-sm">
        {searching ? (
          <div className="space-y-3 p-4">
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="flex items-center gap-3 rounded-xl border border-slate-200 p-3"
              >
                <div className="shimmer h-10 w-10 rounded-full" />
                <div className="flex-1 space-y-2">
                  <div className="shimmer h-3 w-24 rounded" />
                  <div className="shimmer h-3 w-40 rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : vendors.length === 0 ? (
          <div className="p-10 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#EAF4FF] text-[#3C87E9]">
              <Store className="h-6 w-6" />
            </div>
            <p className="font-medium text-[#161A21]">No vendors loaded yet.</p>
            <p className="mt-1 text-sm text-[#697586]">
              Search by business name to find a seller, or add a new vendor.
            </p>
          </div>
        ) : (
          <div>
            <div className="border-b border-[#EAF0F6] px-4 py-3 text-sm text-[#697586]">
              {vendors.length} vendor{vendors.length === 1 ? "" : "s"} in this
              session
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="p-4 text-left font-medium text-[#697586]">
                      Business
                    </th>
                    <th className="p-4 text-left font-medium text-[#697586]">
                      Username
                    </th>
                    <th className="p-4 text-left font-medium text-[#697586]">
                      Email
                    </th>
                    <th className="p-4 text-left font-medium text-[#697586]">
                      Phone
                    </th>
                    <th className="p-4 text-left font-medium text-[#697586]">
                      Role
                    </th>
                    <th className="p-4 text-left font-medium text-[#697586]">
                      Status
                    </th>
                    <th className="p-4 text-center font-medium text-[#697586]">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {vendors.map((vendor) => (
                    <tr
                      key={vendor.id ?? vendor.email}
                      className="border-t border-slate-100 hover:bg-slate-50/60"
                    >
                      <td className="p-4 font-medium text-[#161A21]">
                        {vendor.businessName ?? "—"}
                      </td>
                      <td className="p-4 text-[#161A21]">{vendor.userName}</td>
                      <td className="p-4 text-[#161A21]">{vendor.email}</td>
                      <td className="p-4 text-[#161A21]">{vendor.phone}</td>
                      <td className="p-4">
                        {vendor.role ? (
                          <span
                            className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                              roleBadge[vendor.role] ?? "bg-slate-100 text-slate-700"
                            }`}
                          >
                            {vendor.role}
                          </span>
                        ) : (
                          <span className="text-[#697586]">—</span>
                        )}
                      </td>
                      <td className="p-4">
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusBadge(
                            statusLabel(vendor.status)
                          )}`}
                        >
                          {statusLabel(vendor.status)}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => openEdit(vendor)}
                            className="press rounded-lg bg-slate-100 p-2 text-[#697586] transition-colors hover:bg-[#EAF4FF] hover:text-[#3C87E9]"
                            aria-label={`Edit ${vendor.businessName ?? vendor.userName}`}
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => setConfirmDelete(vendor)}
                            className="press rounded-lg bg-rose-50 p-2 text-rose-600 transition-colors hover:bg-rose-100"
                            aria-label={`Delete ${vendor.businessName ?? vendor.userName}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Add / Edit modal */}
      {openModal && (
        <div className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
          <div className="animate-pop-in w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold text-[#161A21]">
                  {selectedVendor ? "Edit Vendor" : "Add Vendor"}
                </h2>
                <p className="text-sm text-[#697586]">
                  {selectedVendor
                    ? "Changes are saved via the seller update API."
                    : "Register a new seller account."}
                </p>
              </div>
              <button
                onClick={() => setOpenModal(false)}
                className="press rounded-lg bg-gray-100 p-2 text-[#697586]"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid gap-4">
              {selectedVendor && (
                <label className="block">
                  <span className="text-sm font-medium text-[#161A21]">
                    Business Name
                  </span>
                  <input
                    value={form.businessName}
                    readOnly
                    className="mt-1 w-full rounded-lg border border-[#D9E2EC] bg-slate-50 px-3 py-2 text-sm text-[#697586] outline-none"
                  />
                </label>
              )}
              <label className="block">
                <span className="text-sm font-medium text-[#161A21]">
                  Username
                </span>
                <input
                  value={form.userName}
                  onChange={(event) =>
                    setForm((prev) => ({
                      ...prev,
                      userName: event.target.value,
                    }))
                  }
                  placeholder="e.g. acme_supply"
                  className="mt-1 w-full rounded-lg border border-[#D9E2EC] bg-[#F7FAFD] px-3 py-2 text-sm outline-none focus:border-[#3C87E9]"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-[#161A21]">Email</span>
                <input
                  type="email"
                  value={form.email}
                  onChange={(event) =>
                    setForm((prev) => ({
                      ...prev,
                      email: event.target.value,
                    }))
                  }
                  placeholder="vendor@example.com"
                  className="mt-1 w-full rounded-lg border border-[#D9E2EC] bg-[#F7FAFD] px-3 py-2 text-sm outline-none focus:border-[#3C87E9]"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-[#161A21]">Phone</span>
                <input
                  value={form.phone}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, phone: event.target.value }))
                  }
                  placeholder="+1 (555) 000-0000"
                  className="mt-1 w-full rounded-lg border border-[#D9E2EC] bg-[#F7FAFD] px-3 py-2 text-sm outline-none focus:border-[#3C87E9]"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-[#161A21]">
                  Password
                </span>
                <input
                  type="password"
                  value={form.password}
                  onChange={(event) =>
                    setForm((prev) => ({
                      ...prev,
                      password: event.target.value,
                    }))
                  }
                  placeholder={
                    selectedVendor
                      ? "Leave blank to keep current password"
                      : "Minimum 8 characters"
                  }
                  className="mt-1 w-full rounded-lg border border-[#D9E2EC] bg-[#F7FAFD] px-3 py-2 text-sm outline-none focus:border-[#3C87E9]"
                />
              </label>
            </div>

            <div className="mt-6 flex justify-end gap-3 border-t border-slate-100 pt-4">
              <button
                onClick={() => setOpenModal(false)}
                className="press rounded-lg border border-[#B8C4D4] px-4 py-2 text-sm font-medium text-[#161A21] transition hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={() => void handleSubmit()}
                disabled={saving}
                className="press flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.5)] transition-all hover:shadow-[0_10px_26px_-6px_rgba(37,99,235,0.65)] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                {selectedVendor ? "Update Vendor" : "Create Vendor"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete confirmation dialog */}
      {confirmDelete && (
        <div className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
          <div className="animate-pop-in w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-1 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-50 text-rose-600">
                <Trash2 className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-semibold text-[#161A21]">
                Delete Vendor
              </h2>
            </div>
            <p className="text-sm text-[#697586]">
              Are you sure you want to delete this vendor? This action cannot be
              undone.
            </p>

            <div className="mt-4 rounded-lg border border-gray-200 p-3">
              <p className="text-sm font-semibold text-[#161A21]">
                {confirmDelete.businessName ?? confirmDelete.userName}
              </p>
              <p className="text-xs text-[#697586]">{confirmDelete.email}</p>
            </div>

            <div className="mt-6 flex justify-end gap-3 border-t border-gray-100 pt-4">
              <button
                onClick={() => setConfirmDelete(null)}
                disabled={deleting}
                className="press rounded-lg border border-[#B8C4D4] px-4 py-2 text-sm font-medium text-[#161A21] transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60"
              >
                Cancel
              </button>
              <button
                onClick={() => void handleDelete()}
                disabled={deleting}
                className="press flex items-center gap-2 rounded-lg bg-rose-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {deleting && <Loader2 className="h-4 w-4 animate-spin" />}
                {deleting ? "Deleting..." : "Delete Vendor"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}