"use client";

import {
  Wallet,
  CalendarClock,
  CalendarDays,
  CalendarRange,
  ShoppingBag,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useToast } from "@/components/ui/Toast";

type CardType = {
  title: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  percent: string;
  icon: React.ReactNode;
  gradient: string;
  iconBg: string;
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
    icon: <Wallet size={20} strokeWidth={2} />,
    gradient: "from-blue-500 to-indigo-600",
    iconBg: "bg-blue-50 text-blue-600",
    isPositive: true,
  },
  {
    title: "Revenue (Today)",
    value: 45,
    prefix: "$",
    percent: "+12.4%",
    icon: <CalendarClock size={20} strokeWidth={2} />,
    gradient: "from-violet-500 to-purple-600",
    iconBg: "bg-violet-50 text-violet-600",
    isPositive: true,
  },
  {
    title: "Revenue 7 Days",
    value: 127,
    prefix: "$",
    percent: "+12.4%",
    icon: <CalendarDays size={20} strokeWidth={2} />,
    gradient: "from-cyan-500 to-sky-600",
    iconBg: "bg-cyan-50 text-cyan-600",
    isPositive: true,
  },
  {
    title: "Revenue 30 Days",
    value: 236,
    prefix: "$",
    percent: "+12.4%",
    icon: <CalendarRange size={20} strokeWidth={2} />,
    gradient: "from-emerald-500 to-teal-600",
    iconBg: "bg-emerald-50 text-emerald-600",
    isPositive: true,
    button: true,
  },
  {
    title: "Total Orders",
    value: 456,
    percent: "-1.4%",
    icon: <ShoppingBag size={20} strokeWidth={2} />,
    gradient: "from-amber-500 to-orange-600",
    iconBg: "bg-amber-50 text-amber-600",
    isPositive: false,
  },
  {
    title: "Orders waiting\nFulfillment",
    value: 2,
    percent: "+12.4%",
    icon: <Clock size={20} strokeWidth={2} />,
    gradient: "from-rose-500 to-pink-600",
    iconBg: "bg-rose-50 text-rose-600",
    isPositive: true,
  },
];

function useCountUp(target: number, duration = 900) {
  const [value, setValue] = useState(0);
  const raf = useRef<number | null>(null);

  useEffect(() => {
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      // easeOutExpo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setValue(target * eased);
      if (progress < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [target, duration]);

  return value;
}

function Card({ card, index }: { card: CardType; index: number }) {
  const toast = useToast();
  const animated = useCountUp(card.value);
  const display = animated.toLocaleString("en-US", {
    minimumFractionDigits: card.decimals ?? 0,
    maximumFractionDigits: card.decimals ?? 0,
  });

  return (
    <div
      className="hover-lift animate-fade-in-up group relative flex h-37.5 flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm"
      style={{ animationDelay: `${index * 0.06}s` }}
    >
      {/* decorative gradient glow */}
      <div
        className={`pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br ${card.gradient} opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-20`}
      />

      <div className="flex items-center justify-between">
        <div className={`rounded-xl p-2 transition-transform duration-300 group-hover:scale-110 ${card.iconBg}`}>
          {card.icon}
        </div>

        <div
          className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-[12px] font-semibold font-mono-nums ${
            card.isPositive
              ? "bg-emerald-50 text-emerald-600"
              : "bg-rose-50 text-rose-600"
          }`}
        >
          {card.isPositive ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
          {card.percent}
        </div>
      </div>

      <p className="whitespace-pre-line text-[13px] leading-5 text-slate-500">
        {card.title}
      </p>

      <h3 className="font-mono-nums text-[22px] font-bold text-slate-900">
        {card.prefix ?? ""}
        {display}
        {card.suffix ?? ""}
      </h3>

      {card.button && (
        <button
          onClick={() => toast.info("Custom range picker opened")}
          className="press mt-1 h-9 rounded-lg border border-blue-200 bg-blue-50 text-xs font-semibold text-blue-600 transition-colors hover:bg-blue-100"
        >
          Custom Range
        </button>
      )}
    </div>
  );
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
    <section className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
      {cards.map((card, index) => (
        <Card key={index} card={card} index={index} />
      ))}
    </section>
  );
}
