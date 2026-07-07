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
  value: string;
  percent: string;
  icon: React.ReactNode;
  isPositive: boolean;
  button?: boolean;
};

const cards: CardType[] = [
  {
    title: "Total Revenue",
    value: "$1,200",
    percent: "+12.4%",
    icon: <Package size={20} strokeWidth={2} />,
    isPositive: true,
  },
  {
    title: "Revenue (Today)",
    value: "$45",
    percent: "+12.4%",
    icon: <ShoppingCart size={20} strokeWidth={2} />,
    isPositive: true,
  },
  {
    title: "Revenue 7 Days",
    value: "$127",
    percent: "+12.4%",
    icon: <Users size={20} strokeWidth={2} />,
    isPositive: true,
  },
  {
    title: "Revenue 30 Days",
    value: "$236",
    percent: "+12.4%",
    icon: <Briefcase size={20} strokeWidth={2} />,
    isPositive: true,
    button: true,
  },
  {
    title: "Total Orders",
    value: "456",
    percent: "-1.4%",
    icon: <TrendingDown size={20} strokeWidth={2} />,
    isPositive: false,
  },
  {
    title: "Orders waiting\nFulfillment",
    value: "2",
    percent: "+12.4%",
    icon: <TrendingUp size={20} strokeWidth={2} />,
    isPositive: true,
  },
];

export default function AllCount() {
  return (
    <section className="grid grid-cols-6 gap-4 mt-5">

      {cards.map((card, index) => (
        <div
          key={index}
          className="bg-white border border-[#E6ECF2] rounded-xl h-37.5 px-4 py-4 flex flex-col justify-between"
        >
          {/* Top */}
          <div className="flex items-center justify-between">

            <div className="text-[#20252D]">
              {card.icon}
            </div>

            <div
              className={`flex items-center gap-1 rounded-full px-3 py-1 text-[12px] font-medium text-white
              ${
                card.isPositive
                  ? "bg-[#41A63F]"
                  : "bg-[#E11D48]"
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
          <p className="text-[15px] leading-5 text-[#667085] whitespace-pre-line">
            {card.title}
          </p>

          {/* Value */}
          <h3 className="text-[18px] font-bold text-[#20252D]">
            {card.value}
          </h3>

          {/* Only Revenue 30 Days */}
          {card.button && (
            <button className="mt-1 h-9 rounded-lg bg-[#4285F4] text-white text-xs font-medium hover:bg-[#3578e5]">
              Custom Range
            </button>
          )}
        </div>
      ))}
    </section>
  );
}