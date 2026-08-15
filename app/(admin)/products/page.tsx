"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Filter, Pencil, Trash2, Plus, ChevronLeft, ChevronRight } from "lucide-react";
import SuperAdminAddProduct from "@/components/addProducts/SuperAdminAddProduct";

import { useRole } from "@/components/context/RoleContext";
import AdminAddProduct from "@/components/addProducts/AdminAddProducts";
import BulkUploadProduct from "@/components/addProducts/BulkUpLoadProduct";
import { useRouter } from "next/navigation";
import HeaderActions from "@/components/Dashboard/HeaderActions";
import { useToast } from "@/components/ui/Toast";
import { type ProductDetails } from "@/lib/api";
import { DUMMY_PRODUCTS } from "@/lib/dummyData";

function stockStatus(count: number): { label: string; className: string } {
  if (count <= 0) return { label: "Out of Stock", className: "bg-rose-50 text-rose-600 ring-1 ring-rose-100" };
  if (count < 10) return { label: "Low Stock", className: "bg-amber-50 text-amber-600 ring-1 ring-amber-100" };
  return { label: "In Stock", className: "bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100" };
}

export default function ProductsPage() {
  const router = useRouter()
  const toast = useToast();

  const [currentPage, setCurrentPage] = useState(1);
  const [openModal, setOpenModal] = useState(false);
  const { role } = useRole();
  const [openMenu, setOpenMenu] = useState(false);
  const [openBulkModal, setOpenBulkModal] = useState(false);
  const [filterActive, setFilterActive] = useState(false);

  const [products, setProducts] = useState<ProductDetails[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // DEMO MODE: load hardcoded dummy products instead of calling the backend.
  const loadProducts = async () => {
    setLoading(true);
    setError(null);
    // brief delay so the shimmer loading state is visible
    await new Promise((r) => setTimeout(r, 350));
    setProducts(DUMMY_PRODUCTS);
    setLoading(false);
  };

  useEffect(() => {
    void loadProducts();
  }, []);

  const handleDelete = async (productId: number, name: string) => {
    // Demo-only: remove from local state, no backend call.
    setProducts((prev) => prev.filter((p) => p.productId !== productId));
    toast.success(`Product “${name}” deleted`);
  };

  const handleFilter = () => {
    const next = !filterActive;
    setFilterActive(next);
    setCurrentPage(1);
    toast.info(next ? "Filter applied: in-stock only" : "Filter cleared");
  };

  const itemsPerPage = 8;

  const visibleProducts = filterActive
    ? products.filter((p) => p.inventoryCount > 0)
    : products;

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;

  const currentProducts = visibleProducts.slice(indexOfFirstItem, indexOfLastItem);

  const totalPages = Math.max(1, Math.ceil(visibleProducts.length / itemsPerPage));

  return (
    <div className="min-h-screen bg-slate-50 p-6">

      {/* Header */}
      <div className="animate-fade-in-down mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Products</h1>
          <p className="text-sm text-slate-500">Manage your catalog &amp; inventory</p>
        </div>
        <HeaderActions />
      </div>

      {/* Buttons */}
      <div className="animate-fade-in-up mb-4 flex justify-end gap-3">
        <button
          onClick={handleFilter}
          className={`press flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-all hover:shadow-sm ${
            filterActive
              ? "border-blue-400 bg-blue-50 text-blue-600"
              : "border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-600"
          }`}
        >
          <Filter size={16} />
          {filterActive ? "Filtered" : "Filter"}
        </button>

        <div className="relative">
          <button
            onClick={() => setOpenMenu(!openMenu)}
            className="press flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.5)] transition-all hover:shadow-[0_10px_26px_-6px_rgba(37,99,235,0.65)]"
          >
            <Plus size={16} /> Add Product
          </button>

          {openMenu && (
            <div className="animate-scale-in absolute right-0 z-20 mt-2 w-44 origin-top-right overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg">
              <button
                onClick={() => {
                  setOpenModal(true);
                  setOpenMenu(false);
                }}
                className="block w-full px-4 py-2.5 text-left text-sm text-slate-600 transition-colors hover:bg-blue-50 hover:text-blue-600"
              >
                Single Product
              </button>
              <button
                onClick={() => {
                  setOpenBulkModal(true);
                  setOpenMenu(false);
                }}
                className="block w-full px-4 py-2.5 text-left text-sm text-slate-600 transition-colors hover:bg-blue-50 hover:text-blue-600"
              >
                Bulk Upload
              </button>
            </div>
          )}
        </div>
      </div>

      {/* bulkUpLoadModal  */}
      {openBulkModal && (
        <BulkUploadProduct setOpenBulkModal={setOpenBulkModal} />
      )}

      {/* Table */}
      <div className="animate-fade-in-up overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
            <tr>
              <th className="p-4 text-left">Image</th>
              <th className="text-left">Product Name</th>
              <th>Price</th>
              <th>Inventory</th>
              <th>Status</th>
              <th>ID</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              Array.from({ length: 6 }).map((_, i) => (
                <tr key={i} className="border-t border-slate-100">
                  <td className="p-4"><div className="shimmer h-10 w-10 rounded-lg" /></td>
                  <td><div className="shimmer h-3 w-32 rounded" /></td>
                  <td><div className="shimmer mx-auto h-3 w-12 rounded" /></td>
                  <td><div className="shimmer mx-auto h-3 w-10 rounded" /></td>
                  <td><div className="shimmer mx-auto h-6 w-20 rounded-full" /></td>
                  <td><div className="shimmer mx-auto h-3 w-8 rounded" /></td>
                  <td><div className="shimmer mx-auto h-3 w-12 rounded" /></td>
                </tr>
              ))
            ) : error ? (
              <tr>
                <td colSpan={7} className="py-16 text-center text-rose-500">
                  {error}{" "}
                  <button onClick={() => void loadProducts()} className="ml-2 underline">
                    Retry
                  </button>
                </td>
              </tr>
            ) : currentProducts.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-16 text-center text-slate-500">
                  No products found.
                </td>
              </tr>
            ) : (
              currentProducts.map((product, idx) => {
                const stock = stockStatus(product.inventoryCount);
                const firstImage = product.productImages?.split(",")[0]?.trim();
                return (
                  <tr
                    key={product.productId}
                    onClick={() => router.push(`/products/${product.productId}`)}
                    className="animate-fade-in-up cursor-pointer border-t border-slate-100 text-slate-700 transition-colors hover:bg-blue-50/50"
                    style={{ animationDelay: `${idx * 0.04}s` }}
                  >
                    <td className="p-4">
                      <Image
                        src={firstImage && firstImage.startsWith("http") ? firstImage : "/apple.png"}
                        alt={product.productName}
                        width={40}
                        height={40}
                        className="h-10 w-10 rounded-lg object-cover ring-1 ring-slate-100 transition-transform hover:scale-110"
                        unoptimized
                      />
                    </td>

                    <td className="font-medium text-slate-800">{product.productName}</td>

                    <td className="text-center font-mono-nums">${product.productPrice?.toFixed(2)}</td>

                    <td className="text-center font-mono-nums">{product.inventoryCount}</td>

                    <td className="text-center">
                      <span className={`rounded-full px-3 py-1 text-xs font-medium ${stock.className}`}>
                        {stock.label}
                      </span>
                    </td>

                    <td className="text-center text-xs text-slate-400">{product.productId}</td>

                    <td className="py-3">
                      <div className="flex justify-center gap-2">
                        <button
                          className="press rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-blue-50 hover:text-blue-600"
                          onClick={(e) => {
                            e.stopPropagation();
                            router.push(`/products/${product.productId}`);
                          }}
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          className="press rounded-lg p-1.5 text-rose-500 transition-colors hover:bg-rose-50"
                          onClick={(e) => {
                            e.stopPropagation();
                            void handleDelete(product.productId, product.productName);
                          }}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>

        {openModal && (
          role === "super-admin"
            ? <SuperAdminAddProduct setOpenModal={setOpenModal} />
            : <AdminAddProduct setOpenModal={setOpenModal} />
        )}
      </div>

      {/* Pagination */}
      <div className="mt-6 flex justify-center gap-2 text-sm">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
          className="press flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-blue-300 hover:text-blue-600 disabled:opacity-40"
        >
          <ChevronLeft size={16} />
        </button>

        {[...Array(totalPages)].map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentPage(index + 1)}
            className={`press h-9 min-w-9 rounded-lg border px-3 font-medium transition-all ${
              currentPage === index + 1
                ? "border-transparent bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-[0_6px_16px_-6px_rgba(37,99,235,0.6)]"
                : "border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-600"
            }`}
          >
            {index + 1}
          </button>
        ))}

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
          className="press flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-blue-300 hover:text-blue-600 disabled:opacity-40"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
