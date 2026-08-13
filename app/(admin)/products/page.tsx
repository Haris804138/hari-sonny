"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Filter, Pencil, Trash2 } from "lucide-react";
import SuperAdminAddProduct from "@/components/addProducts/SuperAdminAddProduct";

import { useRole } from "@/components/context/RoleContext";
import AdminAddProduct from "@/components/addProducts/AdminAddProducts";
import BulkUploadProduct from "@/components/addProducts/BulkUpLoadProduct";
import { useRouter } from "next/navigation";
import HeaderActions from "@/components/Dashboard/HeaderActions";
import { productsApi, type ProductDetails } from "@/lib/api";

function stockStatus(count: number): { label: string; className: string } {
  if (count <= 0) return { label: "Out of Stock", className: "bg-red-100 text-red-600" };
  if (count < 10) return { label: "Low Stock", className: "bg-yellow-100 text-yellow-700" };
  return { label: "In Stock", className: "bg-green-100 text-green-600" };
}

export default function ProductsPage() {
  const router = useRouter()

  const [currentPage, setCurrentPage] = useState(1);
  const [openModal, setOpenModal] = useState(false);
  const { role } = useRole();
  const [openMenu, setOpenMenu] = useState(false);
  const [openBulkModal, setOpenBulkModal] = useState(false);

  const [products, setProducts] = useState<ProductDetails[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await productsApi.search();
      setProducts(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadProducts();
  }, []);

  const handleDelete = async (productId: number) => {
    try {
      await productsApi.remove(productId);
      setProducts((prev) => prev.filter((p) => p.productId !== productId));
    } catch (err) {
      console.error("Failed to delete product", err);
    }
  };

  const itemsPerPage = 8;

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;

  const currentProducts = products.slice(indexOfFirstItem, indexOfLastItem);

  const totalPages = Math.max(1, Math.ceil(products.length / itemsPerPage));

  return (
    <div className="p-6 bg-gray-50 min-h-screen">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">

        <h1 className="text-xl font-semibold text-[#161A21]">Products</h1>

        {/* Header Actions */}
        <HeaderActions />
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-3 mb-4">

        <button className="flex items-center gap-2 border text-[#697586] border-[#D3DCE3] px-4 py-2 rounded-lg bg-white text-sm">
          <Filter size={16} />
          Filter
        </button>

        <div className="relative">

          <button
            onClick={() => setOpenMenu(!openMenu)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm"
          >
            + Add Product
          </button>

          {openMenu && (
            <div className="absolute right-0 mt-2 w-40 bg-white  border border-[#D3DCE3] rounded-lg shadow-md z-20">

              <button
                onClick={() => {
                  setOpenModal(true);
                  setOpenMenu(false);
                }}
                className="block w-full text-left px-4 py-2 text-sm text-[#697586] hover:bg-gray-100"
              >
                Single Product
              </button>

              <button
                onClick={() => {
                  setOpenBulkModal(true);
                  setOpenMenu(false);
                }}
                className="block w-full text-left px-4 py-2 text-sm text-[#697586] hover:bg-gray-100"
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
      <div className="bg-white  border border-[#D3DCE3] rounded-xl overflow-hidden">

        <table className="w-full text-sm">

          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="p-3 text-left">Image</th>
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
              <tr>
                <td colSpan={7} className="py-16 text-center text-gray-500">
                  Loading products…
                </td>
              </tr>
            ) : error ? (
              <tr>
                <td colSpan={7} className="py-16 text-center text-red-500">
                  {error}{" "}
                  <button onClick={() => void loadProducts()} className="ml-2 underline">
                    Retry
                  </button>
                </td>
              </tr>
            ) : currentProducts.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-16 text-center text-gray-500">
                  No products found.
                </td>
              </tr>
            ) : (
              currentProducts.map((product) => {
                const stock = stockStatus(product.inventoryCount);
                const firstImage = product.productImages?.split(",")[0]?.trim();
                return (
                  <tr
                    key={product.productId}
                    onClick={() => router.push(`/products/${product.productId}`)}
                    className="border-t  border-[#D3DCE3] cursor-pointer text-[#161A21] hover:bg-gray-50"
                  >
                    {/* Image */}
                    <td className="p-3">
                      <Image
                        src={firstImage && firstImage.startsWith("http") ? firstImage : "/apple.png"}
                        alt={product.productName}
                        width={40}
                        height={40}
                        className="rounded object-cover h-10 w-10"
                        unoptimized
                      />
                    </td>

                    <td>{product.productName}</td>

                    <td className="text-center">${product.productPrice?.toFixed(2)}</td>

                    <td className="text-center">{product.inventoryCount}</td>

                    <td className="text-center">
                      <span className={`px-3 py-1 text-xs rounded-full ${stock.className}`}>
                        {stock.label}
                      </span>
                    </td>

                    <td className="text-center text-xs">{product.productId}</td>

                    {/* Action */}
                    <td className="flex justify-center gap-3 py-3">
                      <Pencil
                        size={16}
                        className="text-gray-500 cursor-pointer"
                        onClick={(e) => {
                          e.stopPropagation();
                          router.push(`/products/${product.productId}`);
                        }}
                      />
                      <Trash2
                        size={16}
                        className="text-red-500 cursor-pointer"
                        onClick={(e) => {
                          e.stopPropagation();
                          void handleDelete(product.productId);
                        }}
                      />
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

      <div className="flex justify-center mt-6 gap-2 text-sm">

        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
          className="px-3 py-1 border rounded disabled:opacity-40"
        >
          ‹
        </button>

        {[...Array(totalPages)].map((_, index) => (

          <button
            key={index}
            onClick={() => setCurrentPage(index + 1)}
            className={`px-3 py-1 border rounded ${currentPage === index + 1
                ? "bg-blue-600 text-white"
                : ""
              }`}
          >
            {index + 1}
          </button>

        ))}

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
          className="px-3 py-1 border rounded disabled:opacity-40"
        >
          ›
        </button>

      </div>

    </div>
  );
}
