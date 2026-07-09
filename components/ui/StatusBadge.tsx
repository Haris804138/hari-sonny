import type { ReactNode } from "react";

interface StatusBadgeProps {
  /** The current status value to render. */
  status: string;
  /** The UI context that determines the badge color map. */
  variant: "returns" | "tracking" | "orders" | "inventory" | string;
  /** Optional content to render instead of the raw status text. */
  children?: ReactNode;
}

const badgeClasses: Record<string, Record<string, string>> = {
  returns: {
    Pending: "bg-yellow-100 text-yellow-700",
    Approved: "bg-green-100 text-green-700",
    Rejected: "bg-red-100 text-red-700",
  },
  tracking: {
    Pending: "bg-yellow-100 text-yellow-700",
    InTransit: "bg-blue-100 text-blue-700",
    Delivered: "bg-green-100 text-green-700",
    Failed: "bg-red-100 text-red-700",
  },
  orders: {
    Processed: "bg-yellow-100 text-yellow-700",
    Delivered: "bg-green-100 text-green-700",
    Shipped: "bg-orange-100 text-orange-700",
  },
  inventory: {
    "In Stock": "bg-green-100 text-green-700",
    "Low Stock": "bg-orange-100 text-orange-700",
    "Out of Stock": "bg-red-100 text-red-700",
  },
};

export default function StatusBadge({ status, variant, children }: StatusBadgeProps) {
  const normalizedStatus = status.trim();
  const variantMap = badgeClasses[variant] ?? badgeClasses.orders;
  const className = variantMap[normalizedStatus] ?? "bg-gray-100 text-gray-700";

  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${className}`}>
      {children ?? normalizedStatus}
    </span>
  );
}
