interface StatusBadgeProps {
    status: "In Stock" | "Low Stock" | "Out of Stock";
}

const styles = {
    "In Stock": {
        bg: "bg-green-100",
        text: "text-green-700",
        dot: "bg-green-500",
    },
    "Low Stock": {
        bg: "bg-yellow-100",
        text: "text-yellow-700",
        dot: "bg-yellow-500",
    },
    "Out of Stock": {
        bg: "bg-red-100",
        text: "text-red-700",
        dot: "bg-red-500",
    },
};

const StatusBadge = ({ status }: StatusBadgeProps) => {
    const style = styles[status];

    return (
        <span
            className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${style.bg} ${style.text}`}
        >
            {status}
        </span>
    );
};

export default StatusBadge;