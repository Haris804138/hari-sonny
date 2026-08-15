"use client";

import { X } from "lucide-react";
import { useToast } from "@/components/ui/Toast";

type Props = {
  setOpenModal: (v: boolean) => void;
};

export default function SuperAdminAddProduct({ setOpenModal }: Props) {
  const toast = useToast();

  const handleAdd = () => {
    toast.success("Product added successfully");
    setOpenModal(false);
  };

  const handleSaveDraft = () => {
    toast.info("Product saved as draft");
    setOpenModal(false);
  };

  return (
    <div className="animate-fade-in fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-900/50 py-10 backdrop-blur-sm">

      <div className="animate-pop-in w-225 max-w-[95vw] rounded-2xl bg-white p-8 shadow-2xl">

        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Add Product</h2>

          <div className="flex items-center gap-3">

            <button
              onClick={() => toast.info("Opening product preview…")}
              className="press h-11 w-36 rounded-xl bg-gray-100 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-200"
            >
              Preview
            </button>

            <button
              onClick={() => toast.info("Attribute editor opened")}
              className="press h-11 w-36 rounded-xl bg-[#3B82F6] text-sm font-medium text-white transition-colors hover:bg-blue-600"
            >
              Add Attributes
            </button>

            <button
              onClick={() => setOpenModal(false)}
              className="press flex h-10 w-10 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
              aria-label="Close"
            >
              <X size={20} />
            </button>

          </div>

        </div>

        {/* FORM */}
        <div className="space-y-6">

          {/* Row 1 */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="text-[13px] font-medium text-[#606060] mb-1 block">Product Name</label>
              <input
                className="w-full border border-[#d3dce3] border-[#d3dce3]-[#D3DCE3] rounded-lg px-3 py-2 text-sm placeholder:text-[#A6A6A6]"
                placeholder="Enter product name"
              />
            </div>

            <div>
              <label className="text-[13px] font-medium text-[#606060] mb-1 block">Category</label>
              <select className="w-full border border-[#d3dce3] rounded-lg px-3 py-2 text-sm text-[#A6A6A6]">
                <option>Mobile</option>
                <option>Electronics</option>
                <option>Fashion</option>
              </select>
            </div>
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="text-[13px] font-medium text-[#606060] mb-1 block">Product Description</label>
              <input
                className="w-full border border-[#d3dce3] rounded-lg px-3 py-2 text-sm placeholder:text-[#A6A6A6]"
                placeholder="Enter product description"
              />
            </div>

            <div>
              <label className="text-[13px] font-medium text-[#606060] mb-1 block">Discount</label>
              <input
                className="w-full border border-[#d3dce3] rounded-lg px-3 py-2 text-sm placeholder:text-[#A6A6A6]"
                placeholder="Enter discount (%)"
              />
            </div>
          </div>

          {/* Row 3 */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="text-[13px] font-medium text-[#606060] mb-1 block">Price</label>
              <input
                className="w-full border border-[#d3dce3] rounded-lg px-3 py-2 text-sm placeholder:text-[#A6A6A6]"
                placeholder="Enter price of the product"
              />
            </div>

            <div>
              <label className="text-[13px] font-medium text-[#606060] mb-1 block">Quantity</label>
              <input
                className="w-full border border-[#d3dce3] rounded-lg px-3 py-2 text-sm placeholder:text-[#A6A6A6]"
                placeholder="Enter number of pieces"
              />
            </div>
          </div>

          {/* Row 4 */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="text-[13px] font-medium text-[#606060] mb-1 block">Stock Status</label>
              <input
                className="w-full border border-[#d3dce3] rounded-lg px-3 py-2 text-sm placeholder:text-[#A6A6A6]"
                placeholder="In Stock / Low / Out of Stock"
              />
            </div>

            <div>
              <label className="text-[13px] font-medium text-[#606060] mb-1 block">Date Created</label>
              <input
                type="date"
                className="w-full border border-[#d3dce3] rounded-lg px-3 py-2 text-sm placeholder:text-[#A6A6A6]"
                placeholder="Select the Date"
              />
            </div>
          </div>

          {/* Row 5 */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="text-[13px] font-medium text-[#606060] mb-1 block">Sku</label>
              <input
                className="w-full border border-[#d3dce3] rounded-lg px-3 py-2 text-sm placeholder:text-[#A6A6A6]"
                placeholder="Enter sku of the product"
              />
            </div>

            <div>
              <label className="text-[13px] font-medium text-[#606060] mb-1 block">Visibility Status</label>
              <input
                className="w-full border border-[#d3dce3] rounded-lg px-3 py-2 text-sm placeholder:text-[#A6A6A6]"
                placeholder="Draft / Pending / Published"
              />
            </div>
          </div>

          {/* Row 5 */}

          <div className="grid grid-cols-2 gap-6">

            {/* Colors */}

            <div>

              <label className="text-[13px] font-medium text-[#161A21] mb-2 block">
                Color Choices
              </label>

              <div className="flex gap-2">

                <input
                  placeholder="Enter Colors"
                  className=" h-11 flex-1 rounded-lg border border-[#D3DCE3] px-3 text-sm placeholder:text-[#A6A6A6] "
                />

                <button
                  className="  h-11 px-6 rounded-lg border border-[#D3DCE3] bg-[#F8F8F8]text-sm text-[#A6A6A6] "
                >
                  Red
                </button>

              </div>

            </div>

            {/* Size */}

            <div>

              <label className="text-[13px] font-medium text-[#161A21] mb-2 block">
                Size Options
              </label>

              <div className="flex gap-2">

                {["S", "M", "L", "XL", "XXL"].map((size) => (

                  <button
                    key={size}
                    className=" w-11 h-11 rounded-lg border border-[#D3DCE3] bg-[#F8F8F8] text-sm text-[#A6A6A6] hover:border-blue-500"
                  >
                    {size}
                  </button>

                ))}

              </div>

            </div>

          </div>

        </div>

        {/* ADD IMAGES */}
        <div className="mt-8">
          <h3 className="text-lg font-semibold mb-4 text-[#161A21] ">Add Images</h3>

          <div className=" border border-[#d3dce3] rounded-lg h-40 flex items-center justify-center bg-gray-50">
            <span className="text-gray-400 text-sm">Upload main image</span>
          </div>

          {/* Dimensions */}
          <p className="mt-2 text-[#161A21]">Dimensions (optional): </p>
          <div className="grid grid-cols-2 gap-6 mt-4">

            <input
              className="border border-[#d3dce3] rounded-lg px-3 py-2 text-sm placeholder:text-[#A6A6A6]"
              placeholder="Height (px)"
            />
            <input
              className="border border-[#d3dce3] rounded-lg px-3 py-2 text-sm placeholder:text-[#A6A6A6]"
              placeholder="Width (px)"
            />
          </div>

          {/* Small image boxes */}
          <div className="grid grid-cols-3 gap-4 mt-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="space-y-2">
                <div className=" border border-[#d3dce3]  rounded-lg h-28 flex items-center justify-center bg-gray-50">
                  <span className="text-gray-300 text-xs">Image</span>
                </div>
                <span className="text-[#161A21]">Dimensions (optional): </span>
                <div className="flex gap-2">
                  <input
                    className="border border-[#d3dce3] w-25 rounded px-2 py-1 text-xs placeholder:text-[#A6A6A6]"
                    placeholder="Height (px)"
                  />

                  <input
                    className="border border-[#d3dce3] w-25 rounded px-2 py-1 text-xs placeholder:text-[#A6A6A6]"
                    placeholder="Width (px)"
                  />
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-10 flex justify-center gap-4">

          <button
            onClick={handleAdd}
            className="press rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.5)] transition-all hover:shadow-[0_10px_26px_-6px_rgba(37,99,235,0.65)]"
          >
            Add Now
          </button>

          <button
            onClick={handleSaveDraft}
            className="press rounded-lg border border-slate-300 px-6 py-2.5 text-sm font-medium text-[#161A21] transition-colors hover:bg-slate-50"
          >
            Save Draft
          </button>

        </div>

      </div>

    </div>
  );
}