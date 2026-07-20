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
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
      {cards.map((card) => (
        <div
          key={card.title}
          className="flex min-h-[190px] flex-col justify-between rounded-[24px] border border-slate-200 bg-white p-4 shadow-[0_12px_40px_rgba(15,23,42,0.05)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_18px_48px_rgba(37,99,235,0.12)]"
        >
          <div className="flex items-center justify-between">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-50 text-sky-600">
              {card.icon}
            </div>

            <div
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[12px] font-semibold ${
                card.isPositive
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-rose-100 text-rose-700"
              }`}
            >
              {card.isPositive ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
              {card.percent}
            </div>
          </div>

          <div>
            <p className="whitespace-pre-line text-[15px] leading-5 text-slate-500">{card.title}</p>
            <h3 className="mt-3 text-[24px] font-bold tracking-tight text-slate-900">{card.value}</h3>
          </div>

          {card.button && (
            <button className="mt-1 h-9 rounded-xl bg-sky-600 text-xs font-semibold text-white transition hover:bg-sky-700">
              Custom Range
            </button>
          )}
        </div>
      ))}
    </section>
  );
}