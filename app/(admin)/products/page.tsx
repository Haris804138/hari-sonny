"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Filter, Pencil, Trash2 } from "lucide-react";
import SuperAdminAddProduct from "@/components/addProducts/SuperAdminAddProduct";

import { useRole } from "@/components/context/RoleContext";
import AdminAddProduct from "@/components/addProducts/AdminAddProducts";
import BulkUploadProduct from "@/components/addProducts/BulkUpLoadProduct";
import { useRouter } from "next/navigation";
import HeaderActions from "@/components/Dashboard/HeaderActions";




type Product = {
  id: number;
  name: string;
  category: string;
  price: string;
  piece: number;
  status: "Pending" | "Approved";
  sku: string;
};

const products: Product[] = [
  { id: 1, name: "Watch", category: "Digital Product", price: "$300.00", piece: 12, status: "Pending", sku: "sku1" },
  { id: 2, name: "Watch", category: "Digital Product", price: "$300.00", piece: 12, status: "Approved", sku: "sku2" },
  { id: 3, name: "Watch", category: "Digital Product", price: "$300.00", piece: 12, status: "Pending", sku: "sku3" },
  { id: 4, name: "Watch", category: "Digital Product", price: "$300.00", piece: 12, status: "Pending", sku: "sku4" },
  { id: 5, name: "Watch", category: "Digital Product", price: "$300.00", piece: 12, status: "Pending", sku: "sku5" },
  { id: 6, name: "Watch", category: "Digital Product", price: "$300.00", piece: 12, status: "Pending", sku: "sku6" },
  { id: 7, name: "Watch", category: "Digital Product", price: "$300.00", piece: 12, status: "Pending", sku: "sku7" },
  { id: 8, name: "Watch", category: "Digital Product", price: "$300.00", piece: 12, status: "Pending", sku: "sku8" },
  { id: 9, name: "Watch", category: "Digital Product", price: "$300.00", piece: 12, status: "Pending", sku: "sku9" },
  { id: 10, name: "Watch", category: "Digital Product", price: "$300.00", piece: 12, status: "Pending", sku: "sku10" },
  { id: 11, name: "Watch", category: "Digital Product", price: "$300.00", piece: 12, status: "Pending", sku: "sku11" },
  { id: 12, name: "Watch", category: "Digital Product", price: "$300.00", piece: 12, status: "Pending", sku: "sku12" },
];

export default function ProductsPage() {
  const router = useRouter()

  const [search, setSearch] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  //   const [role, setRole] = useState<"super-admin" | "admin">("super-admin");
  const [openModal, setOpenModal] = useState(false);
  const { role } = useRole();
  const [openMenu, setOpenMenu] = useState(false);
  const [openBulkModal, setOpenBulkModal] = useState(false);
  const [productList, setProductList] = useState<Product[]>(products);
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const itemsPerPage = 8;

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return productList;

    return productList.filter((p) => {
      return (
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.id.toString().includes(q)
      );
    });
  }, [search, productList]);

  const currentProducts = filteredProducts.slice(indexOfFirstItem, indexOfLastItem);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / itemsPerPage));

  return (
    <div className="p-6 bg-gray-50 dark:bg-slate-950 dark:text-slate-100 min-h-screen">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">

        <h1 className="text-xl font-semibold text-[#161A21] dark:text-slate-100">Products</h1>

        {/* Header Actions */}
        <HeaderActions
          searchPlaceholder="Search by SKU, ID, or name"
          searchValue={search}
          onSearchChange={setSearch}
        />
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-3 mb-4">

        <button className="flex items-center gap-2 border text-[#697586] border-[#D3DCE3] px-4 py-2 rounded-lg bg-white text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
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
            <div className="absolute right-0 mt-2 w-40 bg-white  border border-[#D3DCE3] rounded-lg shadow-md z-20 dark:border-slate-700 dark:bg-slate-800">

              <button
                onClick={() => {
                  setOpenModal(true);
                  setOpenMenu(false);
                }}
                className="block w-full text-left px-4 py-2 text-sm text-[#697586] hover:bg-gray-100 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                Single Product
              </button>

              <button
                onClick={() => {
                  setOpenBulkModal(true);
                  setOpenMenu(false);
                }}
                className="block w-full text-left px-4 py-2 text-sm text-[#697586] hover:bg-gray-100 dark:text-slate-200 dark:hover:bg-slate-700"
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
      <div className="bg-white  border border-[#D3DCE3] rounded-xl overflow-hidden dark:bg-slate-900 dark:border-slate-700">

        <table className="w-full text-sm">

          <thead className="bg-gray-100 text-gray-600 dark:bg-slate-800 dark:text-slate-300">
            <tr>
              <th className="p-3 text-left">Image</th>
              <th className="text-left">Product Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Piece</th>
              <th>Status</th>
              <th>Sku</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {currentProducts.map((product) => (

              <tr
                key={product.id}
                onClick={() => router.push(`/products/${product.id}`)}
                className="border-t  border-[#D3DCE3] cursor-pointer text-[#161A21] hover:bg-gray-50 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
              >

                {/* Image */}
                <td className="p-3">
                  <Image
                    src="/apple.png"
                    alt="product"
                    width={40}
                    height={40}
                    className="rounded"
                  />
                </td>

                <td>{product.name}</td>

                <td className="text-center">{product.category}</td>

                <td className="text-center">{product.price}</td>

                <td className="text-center">{product.piece}</td>

                <td className="text-center">
                  <span
                    className={`px-3 py-1 text-xs rounded-full ${product.status === "Approved"
                        ? "bg-green-100 text-green-600"
                        : "bg-yellow-100 text-yellow-700"
                      }`}
                  >
                    {product.status}
                  </span>
                </td>

                <td className="text-center text-xs">
                  {product.sku}
                </td>

                {/* Action */}
                <td className="flex justify-center gap-3 py-3">

                  <Pencil
                    size={16}
                    className="text-gray-500 cursor-pointer dark:text-slate-300"
                    onClick={(e) => {
                      e.stopPropagation();
                      router.push(`/products/${product.id}`);
                    }}
                  />

                  <Trash2
                    size={16}
                    className="text-red-500 cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      setProductToDelete(product);
                      setDeleteOpen(true);
                    }}
                  />

                </td>

              </tr>

            ))}

          </tbody>

        </table>

          {openModal && (
          role === "super-admin"
            ? <SuperAdminAddProduct setOpenModal={setOpenModal} />
            : <AdminAddProduct setOpenModal={setOpenModal} />
        )}

        {/* Delete confirmation modal */}
          {deleteOpen && productToDelete && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div className="bg-white w-96 rounded-2xl p-6 shadow-xl relative animate-in fade-in zoom-in-95 duration-200 dark:bg-slate-900 dark:text-slate-100">
              <h2 className="text-lg font-bold text-[#161A21] mb-2 dark:text-slate-100">Delete Product</h2>
              <p className="text-sm text-gray-500 mb-4 dark:text-slate-400">Are you sure you want to delete <strong>{productToDelete.name}</strong>?</p>

              <div className="flex justify-end gap-3 mt-6 border-t border-gray-100 pt-4 dark:border-slate-700">
                <button
                  onClick={() => {
                    setDeleteOpen(false);
                    setProductToDelete(null);
                  }}
                  className="px-4 py-2 border border-[#B8C4D4] rounded-lg text-sm text-[#161A21] hover:bg-gray-50 transition dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>

                <button
                  onClick={() => {
                    if (!productToDelete) return;
                    const next = productList.filter((p) => p.id !== productToDelete.id);
                    setProductList(next);
                    setDeleteOpen(false);
                    setProductToDelete(null);

                    const newTotalPages = Math.max(1, Math.ceil(next.length / itemsPerPage));
                    if (currentPage > newTotalPages) setCurrentPage(newTotalPages);
                  }}
                  className="bg-[#D92D20] text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-red-700 transition"
                >
                  Delete Product
                </button>
              </div>
            </div>
          </div>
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
