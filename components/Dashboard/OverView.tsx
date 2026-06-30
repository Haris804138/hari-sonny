import { ChevronDown, Filter } from "lucide-react";

type Product = {
  name: string;
  price: string;
  revenue: string;
  earnings: string;
};

const topProducts = [
  {
    name: "Smart LED Desk\nLamp",
    price: "$45",
    revenue: "$4,500",
    earnings: "$1,350",
  },
  {
    name: "Ergonomic Office\nChair",
    price: "$150",
    revenue: "$15,000",
    earnings: "$4,500",
  },
  {
    name: "Vacuum Cleaner",
    price: "$150",
    revenue: "$15,000",
    earnings: "$4,500",
  },
  {
    name: "Minimalist Coffee\nTable",
    price: "$200",
    revenue: "$20,000",
    earnings: "$6,000",
  },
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
    <div className="w-full bg-white border border-[#D3DCE3] rounded-lg px-4 py-6">
      {/* Header */}
      <div>
        <h3 className="text-[18px] font-medium text-[#20252D]">
          {title}
        </h3>

        <p className="text-[14px] text-[#697586] mt-1">
          {subtitle}
        </p>
      </div>

      {/* Buttons */}
      <div className="flex gap-4 mt-4 mb-5">

        <button className="w-36 h-10 rounded-full border border-[#3B82F6] text-[#3B82F6] flex items-center justify-center gap-2 text-[15px] font-medium">
          Sort By
          <ChevronDown size={16} />
        </button>

        <button className="w-36 h-10 rounded-full border border-[#20252D] flex items-center justify-center gap-2 text-[15px] font-medium text-[#161A21]">
          Filter
          <Filter size={15} />
        </button>

      </div>

      {/* Table */}
      <div className="mt-5">
        <table className="w-full table-fixed ">
          <thead>
            <tr className="text-[15px] font-semibold text-center text-[#20252D]">
              <th className="text-center w-[42%] pb-3 ">Name</th>
              <th className="text-center w-[18%] pb-3">Price</th>
              <th className="text-center w-[22%] pb-3">Revenue</th>
              <th className="text-right w-[18%] pb-3">Earnings</th>
            </tr>
          </thead>

          <tbody className="text-center">
            {data.map((item, index) => (
              <tr
                key={index}
                className="h-13 text-[15px] text-[#344054]"
              >
                <td className="whitespace-pre-line leading-6 ">
                  {item.name}
                </td>

                <td className="text-center">
                  {item.price}
                </td>

                <td className="text-center">
                  {item.revenue}
                </td>

                <td className="text-right">
                  {item.earnings}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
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
