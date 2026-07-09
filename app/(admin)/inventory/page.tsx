"use client";

import { useMemo, useState } from "react";
import SearchBar from "@/components/Inventory/SearchBar";
import FilterDropdown from "@/components/Inventory/FilterDropdown";
import InventoryTable from "@/components/Inventory/InventoryTable";
import Pagination from "@/components/Inventory/Pagination";
import {
    inventoryData,
    InventoryItem,
} from "@/components/Inventory/inventoryData";
import HeaderActions from "@/components/Dashboard/HeaderActions";
import InventoryStats from "@/components/Inventory/InventoryStats";

const ITEMS_PER_PAGE = 10;

const InventoryPage = () => {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [status, setStatus] = useState("All");
    const [currentPage, setCurrentPage] = useState(1);

    // Get unique categories
    const categories = useMemo(() => {
        return [
            "All",
            ...new Set(inventoryData.map((item) => item.category)),
        ];
    }, []);

    const statuses = [
        "All",
        "In Stock",
        "Low Stock",
        "Out of Stock",
    ];

    // Filter items
    const filteredItems = useMemo(() => {
        return inventoryData.filter((item: InventoryItem) => {
            const matchesSearch =
                item.name.toLowerCase().includes(search.toLowerCase()) ||
                item.sku.toLowerCase().includes(search.toLowerCase());

            const matchesCategory =
                category === "All" || item.category === category;

            const matchesStatus =
                status === "All" || item.status === status;

            return (
                matchesSearch &&
                matchesCategory &&
                matchesStatus
            );
        });
    }, [search, category, status]);

    // Pagination
    const totalPages = Math.ceil(
        filteredItems.length / ITEMS_PER_PAGE
    );

    const paginatedItems = filteredItems.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );

    return (
        <div className="space-y-6 p-6">
            {/* Header */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-[#161A21]">
                        Inventory
                    </h1>
                    <p className="text-gray-500">
                        Manage all inventory items.
                    </p>
                </div>
                <HeaderActions />

            </div>

            <InventoryStats items={inventoryData} />

            {/* Filters */}
            <div className="flex flex-col gap-4 lg:flex-row">

                <div className="flex-1">
                    
                    <SearchBar
                        value={search}
                        onChange={(value) => {
                            setSearch(value);
                            setCurrentPage(1);
                        }}
                    />
                </div>

                <FilterDropdown
                    value={category}
                    options={categories}
                    onChange={(value) => {
                        setCategory(value);
                        setCurrentPage(1);
                    }}
                />

                <FilterDropdown
                    value={status}
                    options={statuses}
                    onChange={(value) => {
                        setStatus(value);
                        setCurrentPage(1);
                    }}
                />

                <button className="rounded-lg bg-black px-5 py-2 text-white transition hover:bg-gray-800">
                    + Add New Item
                </button>
            </div>

            {/* Table */}
            <InventoryTable items={paginatedItems} />

            {/* Pagination */}
            <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
            />
        </div>
    );
};

export default InventoryPage;