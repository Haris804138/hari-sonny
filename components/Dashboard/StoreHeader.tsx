import { FileText, Star } from "lucide-react";
import Image from "next/image";

type StoreHeaderProps = {
  storeName: string;
  totalProducts: number;
  activeProducts: number;
  merchantId: string;
  reviews: number;
  since: string;
  location: string;
  status: "Active" | "Inactive";
  plan: "Standard" | "Premium";
};

export default function StoreHeader({
  storeName,
  totalProducts,
  activeProducts,
  merchantId,
  reviews,
  since,
  location,
  status,
  plan,
}: StoreHeaderProps) {
  return (
    <div className="flex gap-6 items-start justify-between my-6 w-full">
      {/* LEFT */}
      <div className="flex flex-col gap-4 flex-1">
        {/* TOP */}
        <div className="flex items-center gap-8 w-full">
          <div className="flex items-center gap-4 flex-1">
            <Image
              src="/store.png"
              alt="logo"
              width={18}
              height={18}
            />
            <h2 className="text-2xl font-bold text-[#161a21]">
              {storeName}
            </h2>
          </div>

          <div className="flex gap-2">
            <div className="border border-[#B8C4D4] rounded-lg px-2 py-2 w-50 text-center text-[#697586] font-semibold text-[16px]">
              {totalProducts} Total Products
            </div>
            <div className="border border-[#B8C4D4] rounded-lg px-2 py-2 w-50 text-center text-[#697586] font-semibold text-[16px]">
              {activeProducts} Active Products
            </div>
          </div>
        </div>

        {/* INFO ROW */}
        <div className="flex justify-center gap-4 w-full">

          <div className="flex flex-1 flex-col items-center justify-center  border border-[#B8C4D4] rounded-lg px-3 py-2 text-[#697586] font-semibold text-[16px] text-center">
            Merchant ID: {merchantId}
          </div>



          {/* rating */}
          <div className="flex flex-col items-center border border-[#B8C4D4] rounded-lg px-3 py-2">
            <div className="text-[#697586] font-semibold text-[16px]">
              Rating
            </div>

            <div className="flex gap-2">
              {[1, 2, 3, 4].map((_, i) => (
                <Star key={i} size={16} fill="#FACC15" stroke="#FACC15" />
              ))}
            </div>

            <div className="text-[12px] text-[#697586]">
              {reviews} reviews
            </div>
          </div>

          <div className="flex-1 border border-[#B8C4D4] rounded-lg px-3 py-2 text-[#697586] font-semibold text-[16px] text-center">
            Since:
            <br />
            {since}
          </div>

          <div className="flex items-center">
            {/* Location */}
            <div className="h-11 min-w-35 px-6 border border-[#D0D5DD] rounded-xl flex items-center justify-center text-[#667085] font-semibold text-[16px]">
              {location}
            </div>

            {/* Status */}
            <div className="h-11 min-w-35 px-6 rounded-xl bg-[#ECFDF3] flex items-center justify-center text-[#667085] font-semibold text-[16px]">
              {status}
            </div>

            {/* Plan */}
            <div className="h-11 min-w-35 px-6 rounded-xl bg-[#FFF8D6] flex items-center justify-center text-[#667085] font-semibold text-[16px]">
              {plan}
            </div>
          </div>

        </div>
      </div>

      {/* BUTTON */}
      <button className="flex items-center gap-2 h-12 px-5 bg-[#3C87E9] rounded-lg hover:bg-[#3578d1] transition">
        <FileText size={20} className="text-white" />
        <span className="text-white text-[20px] font-bold">
          Generate Report
        </span>
      </button>
    </div>
  );
}
