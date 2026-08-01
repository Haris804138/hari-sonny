import { ArrowUpRight, ArrowDownRight, Wallet, TrendingUp, TrendingDown, DollarSign } from "lucide-react";
import { getTradingMetricsData } from '@/data/tradingMetrics';

const iconMap = {
  wallet: Wallet,
  'trend-up': TrendingUp,
  'trend-down': TrendingDown,
  dollar: DollarSign,
};

export default function AllCount() {
  const cards = getTradingMetricsData();

  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = iconMap[card.iconName] ?? DollarSign;

        return (
          <div
            key={card.title}
            className="flex min-h-47.5 flex-col justify-between rounded-3xl border border-slate-200 bg-white p-4 shadow-[0_12px_40px_rgba(15,23,42,0.05)] transition duration-200 hover:-translate-y-1.5 hover:shadow-[0_20px_60px_rgba(15,23,42,0.08)]"
          >
            <div className="flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-50 text-sky-600">
                <Icon size={20} strokeWidth={2} />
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
        );
      })}
    </section>
  );
}