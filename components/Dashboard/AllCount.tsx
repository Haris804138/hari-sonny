import {
  Package,
  ShoppingCart,
  Users,
  Briefcase,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

type CardType = {
  title: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  percent: string;
  icon: React.ReactNode;
  isPositive: boolean;
  button?: boolean;
};

type AllCountProps = {
  totalOrders?: number;
  ordersWaiting?: number;
};

const baseCards: CardType[] = [
  {
    title: "Total Revenue",
    value: 1200,
    prefix: "$",
    percent: "+12.4%",
    icon: <Package size={20} strokeWidth={2} />,
    isPositive: true,
  },
  {
    title: "Revenue (Today)",
    value: 45,
    prefix: "$",
    percent: "+12.4%",
    icon: <ShoppingCart size={20} strokeWidth={2} />,
    isPositive: true,
  },
  {
    title: "Revenue 7 Days",
    value: 127,
    prefix: "$",
    percent: "+12.4%",
    icon: <Users size={20} strokeWidth={2} />,
    isPositive: true,
  },
  {
    title: "Revenue 30 Days",
    value: 236,
    prefix: "$",
    percent: "+12.4%",
    icon: <Briefcase size={20} strokeWidth={2} />,
    isPositive: true,
    button: true,
  },
  {
    title: "Total Orders",
    value: 456,
    percent: "-1.4%",
    icon: <TrendingDown size={20} strokeWidth={2} />,
    isPositive: false,
  },
  {
    title: "Orders waiting\nFulfillment",
    value: 2,
    percent: "+12.4%",
    icon: <TrendingUp size={20} strokeWidth={2} />,
    isPositive: true,
  },
];

function formatValue(card: CardType) {
  const num = card.value.toLocaleString("en-US", {
    minimumFractionDigits: card.decimals ?? 0,
    maximumFractionDigits: card.decimals ?? 0,
  });
  return `${card.prefix ?? ""}${num}${card.suffix ?? ""}`;
}

export default function AllCount({ totalOrders, ordersWaiting }: AllCountProps = {}) {
  const cards = baseCards.map((card) => {
    if (card.title === "Total Orders" && totalOrders !== undefined) {
      return { ...card, value: totalOrders };
    }
    if (card.title.startsWith("Orders waiting") && ordersWaiting !== undefined) {
      return { ...card, value: ordersWaiting };
    }
    return card;
  });

  return (
    <section className="grid grid-cols-6 gap-4 mt-5">
      {cards.map((card, index) => (
        <div
          key={index}
          className="group relative flex h-37.5 flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white px-4 py-4 shadow-sm transition-shadow hover:shadow-md"
        >
          {/* Top */}
          <div className="flex items-center justify-between">
            <div className="rounded-lg bg-blue-50 p-1.5 text-blue-600">
              {card.icon}
            </div>

            <div
              className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-[12px] font-medium font-mono-nums ${
                card.isPositive
                  ? "bg-emerald-50 text-emerald-600"
                  : "bg-rose-50 text-rose-600"
              }`}
            >
              {card.isPositive ? (
                <ArrowUpRight size={13} />
              ) : (
                <ArrowDownRight size={13} />
              )}
              {card.percent}
            </div>
          </div>

          {/* Title */}
          <p className="whitespace-pre-line text-[13px] leading-5 text-slate-500">
            {card.title}
          </p>

          {/* Value */}
          <h3 className="font-mono-nums text-[20px] font-bold text-slate-900">
            {formatValue(card)}
          </h3>

          {/* Only Revenue 30 Days */}
          {card.button && (
            <button className="mt-1 h-9 rounded-lg border border-blue-200 bg-blue-50 text-xs font-medium text-blue-600 transition-colors hover:bg-blue-100">
              Custom Range
            </button>
          )}
        </div>
      ))}
    </section>
  );
}
