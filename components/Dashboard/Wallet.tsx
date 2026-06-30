import { ChevronDown, Filter } from "lucide-react";

type Product = {
  name: string;
  price: string;
  returnTime: string;
};

const returnProducts: Product[] = [
  { name: "Bed Lamp", price: "$45", returnTime: "45" },
  { name: "Laptop Cleaner", price: "$150", returnTime: "27" },
];

export default function Wallet() {
  return (
    <div className="flex gap-4 mt-6">

      {/* LEFT CARD */}
      <div className="w-[400px] border border-[#D3DCE3] rounded-lg p-5 bg-white">

        {/* header */}
        <h3 className="text-[18px] text-[#161A21]">High Returning Products</h3>
        <p className="text-[14px] text-[#697586] mb-4">
          Products with Most Returns
        </p>

        {/* buttons */}
        <div className="flex gap-3 mb-4">
          <button className="flex items-center justify-center gap-1 px-4 h-9 border border-[#3C87E9] text-[#3C87E9] rounded-full text-[14px]">
            Sort By <ChevronDown size={16} />
          </button>

          <button className="flex items-center justify-center gap-1 px-4 h-9 border rounded-full text-[14px]">
            Filter <Filter size={16} />
          </button>
        </div>

        {/* table */}
        <div className="grid grid-cols-3 text-center text-[14px]">

          <div className="font-semibold py-2">Name</div>
          <div className="font-semibold py-2">Price</div>
          <div className="font-semibold py-2">Time Return</div>

          {returnProducts.map((item, i) => (
            <div key={`return-${i}`} className="grid grid-cols-3 gap-0 text-center">
              <div className="py-2">{item.name}</div>
              <div className="py-2">{item.price}</div>
              <div className="py-2">{item.returnTime}</div>
            </div>
          ))}
        </div>
      </div>


      {/* RIGHT CARD */}
      <div className="flex-1 border border-[#D3DCE3] rounded-lg p-5 bg-white">

        <h3 className="text-[18px] text-[#161A21]">Wallet</h3>
        <p className="text-[14px] text-[#697586] mb-4">
          To ensure Financial Transparency
        </p>

        {/* balance rows */}
        <div className="flex flex-col gap-3">

          <div className="flex justify-between items-center bg-[#E9F7EC] border border-[#7FC98B] rounded-md px-4 py-2">
            <span className="text-[14px]">Available Balance</span>
            <span className="text-[14px]">$3567.49</span>
          </div>

          <div className="flex justify-between items-center bg-[#FFF7E3] border border-[#E6C55C] rounded-md px-4 py-2">
            <span className="text-[14px]">Pending Balance</span>
            <span className="text-[14px]">$456.17</span>
          </div>

          <div className="flex justify-between items-center bg-[#FDEAEA] border border-[#E48A8A] rounded-md px-4 py-2">
            <span className="text-[14px]">Total Withdrawn</span>
            <span className="text-[14px]">$234.90</span>
          </div>

        </div>
      </div>
    </div>
  );
}
