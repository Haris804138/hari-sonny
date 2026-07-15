import PageHeader from "@/components/ui/PageHeader";

const inventory = [
  { sku: "SW-1024", product: "Pulse X Smart Watch", stock: 24, status: "In stock" },
  { sku: "AG-4081", product: "Studio Pro Headphones", stock: 9, status: "Low stock" },
  { sku: "HT-7712", product: "Smart Home Hub", stock: 0, status: "Out of stock" },
  { sku: "AC-5075", product: "Travel Charger Pack", stock: 41, status: "In stock" },
];

const summary = [
  { label: "Items tracked", value: "1,284" },
  { label: "Low stock alerts", value: "12" },
  { label: "Out of stock", value: "4" },
];

export default function InventoryPage() {
  return (
    <div className="space-y-5">
      <PageHeader
        title="Inventory"
        description="Monitor live stock levels, product availability, and low-stock exceptions."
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
                <th className="px-4 py-3 font-medium">SKU</th>
                <th className="px-4 py-3 font-medium">Product</th>
                <th className="px-4 py-3 font-medium">Stock</th>
                <th className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {inventory.map((item) => (
                <tr key={item.sku} className="border-t border-[#EEF2F7]">
                  <td className="px-4 py-3 font-medium text-[#161A21]">{item.sku}</td>
                  <td className="px-4 py-3 text-[#454545]">{item.product}</td>
                  <td className="px-4 py-3 text-[#454545]">{item.stock}</td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-[#EAF4FF] px-2.5 py-1 text-xs font-medium text-[#3C87E9]">
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
