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
}: Readonly<{
  title: string;
  subtitle: string;
  data: Product[];
}>) {
  return (
    <div className="w-full rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_10px_30px_rgba(15,23,42,0.05)] md:p-6">
      <div>
        <h3 className="text-[18px] font-semibold text-slate-900">{title}</h3>
        <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
      </div>

      <div className="mt-4 mb-5 flex flex-wrap gap-3">
        <button className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-sky-500 px-4 text-sm font-medium text-sky-600">
          Sort By <ChevronDown size={16} />
        </button>

        <button className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-slate-800 px-4 text-sm font-medium text-slate-800">
          Filter <Filter size={15} />
        </button>
      </div>

      <div className="mt-4 overflow-hidden rounded-[24px] border border-slate-200">
        <table className="w-full table-fixed">
          <thead className="bg-slate-50">
            <tr className="text-[15px] font-semibold text-slate-800">
              <th className="w-[42%] border-b border-slate-200 px-4 py-4 text-center">Name</th>
              <th className="w-[18%] border-b border-slate-200 px-4 py-4 text-center">Price</th>
              <th className="w-[22%] border-b border-slate-200 px-4 py-4 text-center">Revenue</th>
              <th className="w-[18%] border-b border-slate-200 px-4 py-4 text-right">Earnings</th>
            </tr>
          </thead>

          <tbody>
            {data.map((item) => (
              <tr key={item.name} className="text-[15px] text-slate-600 transition hover:bg-slate-50">
                <td className="whitespace-pre-line border-b border-slate-100 px-4 py-4 text-center leading-6">{item.name}</td>
                <td className="border-b border-slate-100 px-4 py-4 text-center">{item.price}</td>
                <td className="border-b border-slate-100 px-4 py-4 text-center">{item.revenue}</td>
                <td className="border-b border-slate-100 px-4 py-4 text-right">{item.earnings}</td>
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
    <div className="grid gap-4 xl:grid-cols-2">
      <ProductTable title="Top Products" subtitle="Best selling products this period" data={topProducts} />
      <ProductTable title="Low Performing Products" subtitle="Worst selling products this period" data={lowProducts} />
    </div>
  );
}
