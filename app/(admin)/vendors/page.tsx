"use client";

import { useEffect, useState } from "react";
import HeaderActions from "@/components/Dashboard/HeaderActions";
import { sellersApi } from "@/lib/api";

type VendorRow = {
  id?: number | string;
  userName: string;
  email: string;
  role?: string;
};

export default function VendorsPage() {
  const [vendors, setVendors] = useState<VendorRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    const load = async () => {
      try {
        const result = await sellersApi.byBusiness("");
        const records = Array.isArray(result) ? result : result ? [result] : [];
        if (!active) return;
        setVendors(records as VendorRow[]);
      } catch (err) {
        if (!active) return;
        setError(err instanceof Error ? err.message : "Unable to load vendors.");
      } finally {
        if (active) setLoading(false);
      }
    };

    void load();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 p-6 text-slate-800">
      <HeaderActions />

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-blue-600">Vendors</p>
            <h1 className="mt-2 text-2xl font-bold">Vendor directory</h1>
          </div>
        </div>

        {loading ? (
          <div className="py-12 text-center text-sm text-slate-500">Loading vendors…</div>
        ) : error ? (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-slate-200">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-slate-100 text-slate-700">
                <tr>
                  <th className="px-4 py-3 font-semibold">Name</th>
                  <th className="px-4 py-3 font-semibold">Email</th>
                  <th className="px-4 py-3 font-semibold">Role</th>
                </tr>
              </thead>
              <tbody>
                {vendors.map((vendor) => (
                  <tr key={String(vendor.id ?? vendor.email)} className="border-t border-slate-200">
                    <td className="px-4 py-3 font-medium text-slate-800">{vendor.userName}</td>
                    <td className="px-4 py-3 text-slate-600">{vendor.email}</td>
                    <td className="px-4 py-3 text-slate-600">{vendor.role ?? "Seller"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
