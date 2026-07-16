import Link from "next/link";
import { InventoryItem } from "./inventoryData";
import StatusBadge from "./StatusBadge";

interface InventoryTableProps {
  items: InventoryItem[];
}

const InventoryTable = ({ items }: InventoryTableProps) => {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm text-gray-600">
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="sticky top-0 bg-gray-50">
            <tr className="border-b text-left text-sm font-semibold text-gray-600">
              <th className="px-6 py-4">Product</th>
              <th className="px-6 py-4">SKU</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4 text-center">Stock</th>
              <th className="px-6 py-4 text-right">Price</th>
              <th className="px-6 py-4 text-center">Status</th>
            </tr>
          </thead>

          <tbody>
            {items.length > 0 ? (
              items.map((item, index) => (
                <tr
                  key={item.id}
                  className={`border-b transition hover:bg-gray-50 ${index % 2 === 0 ? "bg-white" : "bg-gray-50/30"
                    }`}
                >
                  <td className="px-6 py-4 font-medium text-gray-800">
                    <Link
                      href={`/inventory/${item.id}`}
                      className="hover:text-blue-600"
                    >
                      {item.name}
                    </Link>
                  </td>

                  <td className="px-6 py-4 text-gray-600">
                    {item.sku}
                  </td>

                  <td className="px-6 py-4 text-gray-600">
                    {item.category}
                  </td>

                  <td className="px-6 py-4 text-center font-semibold">
                    {item.stock}
                  </td>

                  <td className="px-6 py-4 text-right font-medium">
                    $
                    {item.price.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                    })}
                  </td>

                  <td className="px-6 py-4 text-center">
                    <StatusBadge status={item.status} />
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={6}
                  className="py-14 text-center text-gray-500"
                >
                  <div className="space-y-2">
                    <p className="text-lg font-semibold">
                      No inventory found
                    </p>

                    <p className="text-sm">
                      Try changing your search or filters.
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InventoryTable;