"use client";

import { ArrowRight, CreditCard, ShieldCheck, Smartphone, Wallet } from "lucide-react";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";

const paymentMethods = [
  {
    title: "Card ending in 4242",
    subtitle: "Primary payment method",
    icon: CreditCard,
    badge: "Active",
  },
  {
    title: "Apple Pay",
    subtitle: "Quick checkout enabled",
    icon: Smartphone,
    badge: "Preferred",
  },
  {
    title: "Wallet balance",
    subtitle: "Available for refunds and credits",
    icon: Wallet,
    badge: "Ready",
  },
];

export default function PaymentPage() {
  return (
    <div className="space-y-5 dark:bg-slate-950 dark:text-slate-100">
      <PageHeader
        title="Payment methods"
        description="Manage how your store receives payouts and processes secure checkout payments."
        action={
            <Link
            href="/settings"
            className="inline-flex items-center gap-2 rounded-lg bg-[#3C87E9] px-3 py-2 text-sm font-medium text-white transition hover:bg-[#2d72c7]"
          >
            Review settings
            <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-2xl border border-[#D9E2EC] bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-[#EAF4FF] p-2.5 text-[#3C87E9]">
              <CreditCard className="h-5 w-5" />
            </div>
            <div>
              <p className="font-semibold text-[#161A21] dark:text-slate-100">Saved payment methods</p>
              <p className="text-sm text-[#697586] dark:text-slate-400">Keep your checkout experience smooth and secure.</p>
            </div>
          </div>

          <div className="mt-4 space-y-3">
            {paymentMethods.map((method) => {
              const Icon = method.icon;
              return (
                <div key={method.title} className="flex items-center justify-between rounded-xl border border-[#D9E2EC] bg-[#F7FAFD] p-3 dark:border-slate-700 dark:bg-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-white p-2 text-[#3C87E9] shadow-sm dark:bg-slate-900">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-medium text-[#161A21] dark:text-slate-100">{method.title}</p>
                      <p className="text-sm text-[#697586] dark:text-slate-400">{method.subtitle}</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#EAF4FF] px-2.5 py-1 text-xs font-medium text-[#3C87E9]">
                    {method.badge}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-[#D9E2EC] bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-[#EAF4FF] p-2.5 text-[#3C87E9]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="font-semibold text-[#161A21] dark:text-slate-100">Security overview</p>
              <p className="text-sm text-[#697586] dark:text-slate-400">Payments are protected with the latest fraud safeguards.</p>
            </div>
          </div>

          <div className="mt-4 space-y-3 text-sm text-[#697586] dark:text-slate-400">
            <div className="rounded-xl border border-[#D9E2EC] bg-[#F7FAFD] p-3 dark:border-slate-700 dark:bg-slate-800">
              <p className="font-medium text-[#161A21] dark:text-slate-100">PCI compliant</p>
              <p className="mt-1">All transaction flows are encrypted and monitored for suspicious activity.</p>
            </div>
            <div className="rounded-xl border border-[#D9E2EC] bg-[#F7FAFD] p-3 dark:border-slate-700 dark:bg-slate-800">
              <p className="font-medium text-[#161A21] dark:text-slate-100">Fast settlement</p>
              <p className="mt-1">Funds arrive in your linked account within the standard payout window.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
