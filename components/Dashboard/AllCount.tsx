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
  percent: string;
  icon: React.ReactNode;
  isPositive: boolean;
};

const cards: CardType[] = [
  {
    title: "Total Revenue",
    value: 1200,
    percent: "+12.4%",
    icon: <Package size={22} />,
    isPositive: true,
  },
  {
    title: "Revenue (Today)",
    value: 45,
    percent: "+12.4%",
    icon: <ShoppingCart size={22} />,
    isPositive: true,
  },
  {
    title: "Revenue 7 Days",
    value: 127,
    percent: "+12.4%",
    icon: <Users size={22} />,
    isPositive: true,
  },
  {
    title: "Revenue 30Days",
    value: 1200,
    percent: "+12.4%",
    icon: <Briefcase size={22} />,
    isPositive: true,
  },
  {
    title: "Total Orders",
    value: 1200,
    percent: "-1.4%",
    icon: <TrendingDown size={22} />,
    isPositive: false,
  },
  {
    title: "Orders waiting Fullfillment",
    value: 1200,
    percent: "+12.4%",
    icon: <TrendingUp size={22} />,
    isPositive: true,
  },
  
];

const AllCount = () => {
  return (
    <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-[18px]">
      {cards.map((card, index) => (
        <div
          key={index}
          className="border border-[#D3DCE3] rounded-lg bg-white px-4 py-6 flex flex-col gap-4"
        >
          {/* top row */}
          <div className="flex items-center justify-between">
            <div className="text-gray-700">{card.icon}</div>

            {/* badge */}
            <div
              className={`flex items-center gap-1 text-xs px-2 py-1 rounded-full font-medium
              ${
                card.isPositive
                  ? "bg-green-700 text-white"
                  : "bg-red-600 text-white"
              }`}
            >
              {card.isPositive ? (
                <ArrowUpRight size={14} />
              ) : (
                <ArrowDownRight size={14} />
              )}
              {card.percent}
            </div>
          </div>

          {/* title */}
          <p className="text-[15px] text-[#697586]">{card.title}</p>

          {/* value */}
          <h2 className="text-2xl font-bold text-[#161A21]">
            {card.value.toLocaleString()}
          </h2>
        </div>
      ))}
    </div>
  );
};

export default AllCount;




