import Link from "next/link";
import { notFound } from "next/navigation";
import { inventoryData } from "@/components/Inventory/inventoryData";
import StatusBadge from "@/components/Inventory/StatusBadge";

interface PageProps {
    params: Promise<{
        id: string;
    }>;
}

export default async function InventoryDetailsPage({
    params,
}: PageProps) {
    const { id } = await params;

    const item = inventoryData.find(
        (product) => product.id === Number(id)
    );

    if (!item) {
        notFound();
    }

    return (
        <div className="space-y-6 p-6">
            <Link
                href="/inventory"
                className="text-sm font-medium text-blue-600 hover:underline"
            >
                ← Back to Inventory
            </Link>

            <div className="rounded-xl border bg-white p-6 shadow-sm">
                <div className="flex flex-col justify-between gap-4 md:flex-row">
                    <div>
                        <h1 className="text-3xl font-bold text-[#161A21]">{item.name}</h1>
                        <p className="mt-2 text-gray-500">SKU: {item.sku}</p>
                    </div>

                    <StatusBadge status={item.status} />
                </div>

                <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    <div>
                        <p className="text-sm text-gray-500">Category</p>
                        <p className="font-semibold text-[#161A21]">{item.category}</p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">Stock Quantity</p>
                        <p className="font-semibold text-[#161A21]">{item.stock}</p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">Price</p>
                        <p className="font-semibold text-[#161A21]">${item.price}</p>
                    </div>
                </div>

                <button className="mt-8 rounded-lg bg-black px-5 py-2 text-white">
                    Edit Stock
                </button>
            </div>

            <div className="rounded-xl border bg-white p-6 shadow-sm">
                <h2 className="mb-4 text-xl font-semibold text-[#161A21]">Activity Log</h2>

                <ul className="space-y-3 text-sm text-gray-600">
                    <li> Updated stock from 15 → 25 by Admin (Today)</li>
                    <li> Product created by Super Admin (2 days ago)</li>
                    <li> Price updated (Last week)</li>
                </ul>
            </div>
        </div>
    );
}