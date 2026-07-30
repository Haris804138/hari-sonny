import PageHeader from "@/components/ui/PageHeader";

const categories = [
  { name: "Smart Watches", products: 48, status: "Active", growth: "+12%" },
  { name: "Audio Gear", products: 31, status: "Active", growth: "+8%" },
  { name: "Accessories", products: 58, status: "Needs Review", growth: "+3%" },
  { name: "Home Tech", products: 22, status: "Inactive", growth: "-2%" },
];

const summary = [
  { label: "Total categories", value: "24" },
  { label: "Live categories", value: "19" },
  { label: "Inactive", value: "5" },
];

export default function CategoriesPage() {
  return (
    <div className="space-y-5">
      <PageHeader
        title="Categories"
        description="View and maintain the product categories available in the catalog."
      />

      <div className="grid gap-4 md:grid-cols-3">
        {summary.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-[#D9E2EC] bg-white px-5 py-4 shadow-sm"
          >
            <p className="text-sm text-[#697586]">{item.label}</p>
            <p className="mt-2 text-2xl font-semibold text-[#161A21]">{item.value}</p>
          </div>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#D9E2EC] bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-[#F7FAFD] text-[#697586]">
              <tr>
                <th className="px-4 py-3 font-medium">Category</th>
                <th className="px-4 py-3 font-medium">Products</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Growth</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((category) => (
                <tr key={category.name} className="border-t border-[#EEF2F7]">
                  <td className="px-4 py-3 font-medium text-[#161A21]">{category.name}</td>
                  <td className="px-4 py-3 text-[#454545]">{category.products}</td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-[#EAF4FF] px-2.5 py-1 text-xs font-medium text-[#3C87E9]">
                      {category.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-[#454545]">{category.growth}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
