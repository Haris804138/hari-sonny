"use client";

import { useState } from "react";
import Image from "next/image";
import { Search, Bell, Filter, Pencil, Trash2 } from "lucide-react";
import SuperAdminAddProduct from "@/components/addProducts/SuperAdminAddProduct";

import { useRole } from "@/components/context/RoleContext";
import AdminAddProduct from "@/components/addProducts/AdminAddProducts";
import BulkUploadProduct from "@/components/addProducts/BulkUpLoadProduct";
import { useRouter } from "next/navigation";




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

  const [currentPage, setCurrentPage] = useState(1);
//   const [role, setRole] = useState<"super-admin" | "admin">("super-admin");
  const [openModal, setOpenModal] = useState(false);
  const { role } = useRole();
  const [openMenu, setOpenMenu] = useState(false);
  const [openBulkModal, setOpenBulkModal] = useState(false);

  const itemsPerPage = 8;

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;

  const currentProducts = products.slice(indexOfFirstItem, indexOfLastItem);

  const totalPages = Math.ceil(products.length / itemsPerPage);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">

        <h1 className="text-xl font-semibold">Products</h1>

        <div className="flex items-center gap-4">

          {/* Search */}
          <div className="flex  border border-[#D3DCE3] items-center border rounded-lg px-3 py-2 bg-white">
            <Search size={16} className="text-gray-400" />
            <input
              placeholder="Search"
              className="ml-2 outline-none text-sm"
            />
          </div>

         <div className=" border border-[#D3DCE3] p-2">
           <Bell size={18} className="text-gray-500" />
         </div>

          {/* User */}
          <div className="flex items-center gap-2  border border-[#D3DCE3] rounded-lg px-3 py-2 bg-white">
            <div className="w-7 h-7 bg-gray-300 rounded-full"></div>
            <div className="text-sm">
              <p>John Doe</p>
              <p className="text-xs text-gray-500">Admin</p>
            </div>
          </div>

        </div>

      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-3 mb-4">

        <button className="flex items-center gap-2 border border-[#D3DCE3] px-4 py-2 rounded-lg bg-white text-sm">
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
        className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
      >
        Single Product
      </button>

      <button
        onClick={() => {
          setOpenBulkModal(true);
          setOpenMenu(false);
        }}
        className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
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
  className="border-t  border-[#D3DCE3] cursor-pointer hover:bg-gray-50"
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
                    className={`px-3 py-1 text-xs rounded-full ${
                      product.status === "Approved"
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

                  <Pencil size={16} className="text-gray-500 cursor-pointer" />

                  <Trash2 size={16} className="text-red-500 cursor-pointer" />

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
            className={`px-3 py-1 border rounded ${
              currentPage === index + 1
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

