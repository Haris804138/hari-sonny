import { ChevronDown, Filter } from "lucide-react";

type Product = {
  name: string;
  price: string;
  revenue: string;
  earnings: string;
};

const topProducts: Product[] = [
  { name: "Smart LED Desk Lamp", price: "$45", revenue: "$4,500", earnings: "$1,350" },
  { name: "Ergonomic Office Chair", price: "$150", revenue: "$15,000", earnings: "$4,500" },
  { name: "Vacuum Cleaner", price: "$150", revenue: "$15,000", earnings: "$4,500" },
  { name: "Minimalist Coffee Table", price: "$200", revenue: "$20,000", earnings: "$6,000" },
];

const lowProducts: Product[] = [
  { name: "Perfume", price: "$45", revenue: "$4,500", earnings: "$1,350" },
  { name: "Coffee Machine Cleaner", price: "$150", revenue: "$15,000", earnings: "$4,500" },
  { name: "Pipe Cleaner Plants", price: "$150", revenue: "$15,000", earnings: "$4,500" },
  { name: "Minimalistic Bed Frame", price: "$200", revenue: "$20,000", earnings: "$6,000" },
];

function ProductTable({
  title,
  subtitle,
  data,
}: {
  title: string;
  subtitle: string;
  data: Product[];
}) {
  return (
    <div className="flex flex-col gap-4 border border-[#D3DCE3] rounded-lg px-4 py-6 w-full bg-white">
      
      {/* header */}
      <div>
        <h3 className="text-[18px] text-[#161A21]">{title}</h3>
        <p className="text-[14px] text-[#697586]">{subtitle}</p>
      </div>

      {/* buttons */}
      <div className="flex gap-4">
        <button className="flex items-center justify-center gap-1 w-[172px] h-[40px] border border-[#3C87E9] text-[#3C87E9] rounded-full text-[16px]">
          Sort By <ChevronDown size={16} />
        </button>

        <button className="flex items-center justify-center gap-1 w-[172px] h-[40px] border border-[#161A21] text-[#161A21] rounded-full text-[16px]">
          Filter <Filter size={16} />
        </button>
      </div>

      {/* table */}
      <div className="grid grid-cols-4 text-center">
        
        {/* header row */}
        <div className="font-semibold py-3">Name</div>
        <div className="font-semibold py-3">Price</div>
        <div className="font-semibold py-3">Revenue</div>
        <div className="font-semibold py-3">Earnings</div>

        {data.map((item, i) => (
          <>

            <div key={`n-${i}`} className="py-3 text-[16px]">{item.name}</div>
            <div key={`p-${i}`} className="py-3 text-[16px]">{item.price}</div>
            <div key={`r-${i}`} className="py-3 text-[16px]">{item.revenue}</div>
            <div key={`e-${i}`} className="py-3 text-[16px]">{item.earnings}</div>

          </>
        ))}
      </div>
    </div>
  );
}

export default function OverviewProducts() {
  return (
    <div className="flex gap-4 w-full mt-6">
      <ProductTable
        title="Top Products"
        subtitle="Best selling products this period"
        data={topProducts}
      />

      <ProductTable
        title="Low Performing Products"
        subtitle="Worst selling products this period"
        data={lowProducts}
      />
    </div>
  );
}
