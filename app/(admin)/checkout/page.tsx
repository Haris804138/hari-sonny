"use client";

import { ArrowRight, CheckCircle2, CreditCard, Lock, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";

const items = [
  { name: "Premium Bundle", price: "$149" },
  { name: "Shipping Protection", price: "$12" },
  { name: "Express Delivery", price: "$18" },
];

export default function CheckoutPage() {
  return (
    <div className="min-h-screen bg-[linear-gradient(135deg,_#f7fbff_0%,_#eef6ff_100%)] px-4 py-8 sm:px-6 lg:px-8 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl rounded-[28px] border border-[#D9E2EC] bg-white shadow-[0_24px_80px_rgba(22,26,33,0.08)]">
        <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="border-b border-[#D9E2EC] bg-[#0F172A] p-8 text-white lg:border-b-0 lg:border-r lg:p-10">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm text-slate-200">
              <Sparkles className="h-4 w-4 text-[#7EC8FF]" />
              Secure checkout
            </div>
            <h1 className="mt-6 text-3xl font-semibold sm:text-4xl">A premium shopping-style payment experience</h1>
            <p className="mt-4 max-w-lg text-sm leading-6 text-slate-300 sm:text-base">
              This flow mirrors a modern e-commerce checkout with polished payment details, order summary, and trust signals.
            </p>

            <div className="mt-8 space-y-3">
              {[
                "Fast and secure payment processing",
                "Protected card details and encryption",
                "Real-time order confirmation",
              ].map((text) => (
                <div key={text} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/10 p-3">
                  <CheckCircle2 className="h-5 w-5 text-[#7EC8FF]" />
                  <span className="text-sm text-slate-200">{text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-8 lg:p-10 dark:bg-slate-900">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-[#EAF4FF] p-2.5 text-[#3C87E9]">
                <CreditCard className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-[#161A21] dark:text-slate-100">Payment details</p>
                <p className="text-sm text-[#697586] dark:text-slate-400">Choose a method that fits your store flow.</p>
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-[#D9E2EC] bg-[#F7FAFD] p-4 dark:border-slate-700 dark:bg-slate-800">
              <div className="flex items-center justify-between rounded-xl border border-[#D9E2EC] bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-[#EAF4FF] p-2 text-[#3C87E9]">
                    <Lock className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-medium text-[#161A21] dark:text-slate-100">Visa ending in 4242</p>
                    <p className="text-sm text-[#697586] dark:text-slate-400">Expires 09/28</p>
                  </div>
                </div>
                <span className="rounded-full bg-[#EAF4FF] px-2.5 py-1 text-xs font-medium text-[#3C87E9]">Primary</span>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              <label className="block text-sm text-[#697586] dark:text-slate-400">
                <span className="mb-1.5 block font-medium text-[#161A21] dark:text-slate-100">Cardholder name</span>
                <input className="w-full rounded-xl border border-[#D9E2EC] bg-[#F7FAFD] px-3 py-3 text-sm outline-none focus:border-[#3C87E9] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100" defaultValue="Avery Carter" />
              </label>
              <label className="block text-sm text-[#697586]">
                <span className="mb-1.5 block font-medium text-[#161A21] dark:text-slate-100">Card number</span>
                <input className="w-full rounded-xl border border-[#D9E2EC] bg-[#F7FAFD] px-3 py-3 text-sm outline-none focus:border-[#3C87E9] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100" defaultValue="4242 4242 4242 4242" />
              </label>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block text-sm text-[#697586] dark:text-slate-400">
                  <span className="mb-1.5 block font-medium text-[#161A21] dark:text-slate-100">Expiry</span>
                  <input className="w-full rounded-xl border border-[#D9E2EC] bg-[#F7FAFD] px-3 py-3 text-sm outline-none focus:border-[#3C87E9] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100" defaultValue="09/28" />
                </label>
                <label className="block text-sm text-[#697586] dark:text-slate-400">
                  <span className="mb-1.5 block font-medium text-[#161A21] dark:text-slate-100">CVV</span>
                  <input className="w-full rounded-xl border border-[#D9E2EC] bg-[#F7FAFD] px-3 py-3 text-sm outline-none focus:border-[#3C87E9] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100" defaultValue="***" />
                </label>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-[#D9E2EC] bg-[#F7FAFD] p-4 dark:border-slate-700 dark:bg-slate-800">
              <div className="space-y-2 text-sm text-[#697586]">
                {items.map((item) => (
                  <div key={item.name} className="flex items-center justify-between">
                    <span>{item.name}</span>
                    <span className="font-medium text-[#161A21] dark:text-slate-100">{item.price}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-[#D9E2EC] pt-3 text-base font-semibold text-[#161A21]">
                <span>Total</span>
                <span>$179</span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm text-[#697586] dark:text-slate-400">
                <ShieldCheck className="h-4 w-4 text-[#3C87E9]" />
                Your payment is encrypted and protected.
              </div>
              <Link href="/checkout" className="inline-flex items-center gap-2 rounded-xl bg-[#3C87E9] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#2d72c7]">
                Pay now
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
