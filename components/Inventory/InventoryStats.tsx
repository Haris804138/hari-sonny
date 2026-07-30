import { InventoryItem } from "./inventoryData";

interface InventoryStatsProps {
    items: InventoryItem[];
}

const InventoryStats = ({ items }: InventoryStatsProps) => {
    const total = items.length;
    const inStock = items.filter(
        (item) => item.status === "In Stock"
    ).length;

    const lowStock = items.filter(
        (item) => item.status === "Low Stock"
    ).length;

    const outOfStock = items.filter(
        (item) => item.status === "Out of Stock"
    ).length;

    const stats = [
        {
            title: "Total Products",
            value: total,
            color: "text-blue-600",
            bg: "bg-blue-50",
        },
        {
            title: "In Stock",
            value: inStock,
            color: "text-green-600",
            bg: "bg-green-50",
        },
        {
            title: "Low Stock",
            value: lowStock,
            color: "text-yellow-600",
            bg: "bg-yellow-50",
        },
        {
            title: "Out of Stock",
            value: outOfStock,
            color: "text-red-600",
            bg: "bg-red-50",
        },
    ];

    return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
                <div
                    key={stat.title}
                    className={`rounded-xl border p-5 shadow-sm ${stat.bg}`}
                >
                    <p className="text-sm text-gray-500">{stat.title}</p>

                    <h2 className={`mt-2 text-3xl font-bold ${stat.color}`}>
                        {stat.value}
                    </h2>
                </div>
            ))}
        </div>
    );
};

export default InventoryStats;