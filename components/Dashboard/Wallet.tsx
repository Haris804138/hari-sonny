"use client";

import { ChevronDown, Filter } from "lucide-react";

type Product = {
  name: string;
  price: string;
  returnTime: string;
};

const returnProducts: Product[] = [
  {
    name: "Bed Lamp",
    price: "$45",
    returnTime: "45",
  },
  {
    name: "Laptop Cleaner",
    price: "$150",
    returnTime: "27",
  },
];

export default function Wallet() {
  return (
    <div className="grid grid-cols-[360px_1fr] gap-6 mt-6">
      {/* LEFT */}
      <div className="bg-white border border-[#D3DCE3] rounded-lg h-69 p-4">
        {/* Header */}
        <div>
          <h3 className="text-[18px] font-medium text-[#20252D]">
            High Returning Products
          </h3>

          <p className="text-[14px] text-[#697586] mt-1">
            Products with Most Returns
          </p>
        </div>

        {/* Buttons */}
        <div className="flex gap-4 mt-4 mb-5">
          <button className="w-[146px] h-10 rounded-full border border-[#3B82F6] text-[#3B82F6] text-[15px] font-medium flex items-center justify-center gap-2">
            Sort By
            <ChevronDown size={16} strokeWidth={2.2} />
          </button>

          <button className="w-[146px] h-10 rounded-full border border-[#20252D] text-[#20252D] text-[15px] font-medium flex items-center justify-center gap-2">
            Filter
            <Filter size={15} strokeWidth={2.2} />
          </button>
        </div>

        {/* Table */}
        <table className="w-full table-fixed">
          <thead>
            <tr className="text-[15px] font-semibold text-[#20252D]">
              <th className="w-[45%] text-center pb-4">Name</th>
              <th className="w-[20%] text-center pb-4">Price</th>
              <th className="w-[35%] text-center pb-4">
                Time Return
              </th>
            </tr>
          </thead>

          <tbody>
            {returnProducts.map((item, index) => (
              <tr
                key={index}
                className="h-[32px] text-[15px] text-[#344054]"
              >
                <td className="text-center leading-6">
                  {item.name}
                </td>

                <td className="text-center">
                  {item.price}
                </td>

                <td className="text-center">
                  {item.returnTime}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* RIGHT */}
      <div className="bg-white border border-[#D3DCE3] rounded-lg p-4 h-58.75">
        <h3 className="text-[18px] font-medium text-[#20252D]">
          Wallet
        </h3>

        <p className="text-[14px] text-[#697586] mt-1 mb-5">
          To ensure Financial Transparency
        </p>

        <div className="space-y-3">
          {/* Available */}
          <div className="h-9 rounded-md border border-[#8FD28F] bg-[#EAF9EA] flex items-center justify-between px-3">
            <span className="text-[14px] text-[#344054]">
              Available Balance
            </span>

            <span className="text-[13px] text-[#344054]">
              $3567.49
            </span>
          </div>

          {/* Pending */}
          <div className="h-9 rounded-md border border-[#F3D14C] bg-[#FFF8D7] flex items-center justify-between px-3">
            <span className="text-[14px] text-[#344054]">
              Pending Balance
            </span>

            <span className="text-[13px] text-[#344054]">
              $456.17
            </span>
          </div>

          {/* Withdrawn */}
          <div className="h-9 rounded-md border border-[#E85D75] bg-[#F7C6D0] flex items-center justify-between px-3">
            <span className="text-[14px] text-[#344054]">
              Total Withdrawn
            </span>

            <span className="text-[13px] text-[#344054]">
              $234.90
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}