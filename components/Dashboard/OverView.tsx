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

function Table({ title, subtitle, data }: { title: string; subtitle: string; data: Product[] }) {
  return (
    <div className="bg-white rounded-xl border p-5 w-full">
      
      {/* header */}
      <div className="mb-4">
        <h3 className="text-[18px] font-semibold text-[#111]">{title}</h3>
        <p className="text-[13px] text-gray-500">{subtitle}</p>
      </div>

      {/* actions */}
      <div className="flex gap-2 mb-4">
        <button className="px-4 h-9 border rounded-full text-[14px]">
          Sort By
        </button>
        <button className="px-4 h-9 border rounded-full text-[14px]">
          Filter
        </button>
      </div>

      {/* table */}
      <table className="w-full text-left">
        <thead>
          <tr className="text-[13px] text-gray-500">
            <th className="pb-2">Name</th>
            <th>Price</th>
            <th>Revenue</th>
            <th>Earnings</th>
          </tr>
        </thead>

        <tbody>
          {data.map((item, i) => (
            <tr key={i} className="border-t text-[14px]">
              <td className="py-3">{item.name}</td>
              <td>{item.price}</td>
              <td>{item.revenue}</td>
              <td>{item.earnings}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function OverviewProducts() {
  return (
    <div className="grid grid-cols-2 gap-6 mt-6">
      <Table
        title="Top Products"
        subtitle="Best selling products this period"
        data={topProducts}
      />

      <Table
        title="Low Performing Products"
        subtitle="Worst selling products this period"
        data={lowProducts}
      />
    </div>
  );
}
