"use client";

import { useState } from "react";
import { ArrowRight, CreditCard, ShieldCheck, Smartphone, Wallet, Plus, Trash2, Pencil, X } from "lucide-react";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";

type PaymentMethod = {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ElementType;
  badge: string;
  // Raw fields used for editing
  cardNumber?: string;
  expiryDate?: string;
  cvc?: string;
  cardholderName?: string;
};

const initialPaymentMethods: PaymentMethod[] = [
  {
    id: "1",
    title: "Card ending in 4242",
    subtitle: "Primary payment method",
    icon: CreditCard,
    badge: "Active",
    cardNumber: "4242424242424242",
    expiryDate: "12/28",
    cvc: "123",
    cardholderName: "John Doe",
  },
  {
    id: "2",
    title: "Apple Pay",
    subtitle: "Quick checkout enabled",
    icon: Smartphone,
    badge: "Preferred",
  },
  {
    id: "3",
    title: "Wallet balance",
    subtitle: "Available for refunds and credits",
    icon: Wallet,
    badge: "Ready",
  },
];

export default function PaymentPage() {
  const [methods, setMethods] = useState<PaymentMethod[]>(initialPaymentMethods);
  
  // Modal state
  const [showModal, setShowModal] = useState<"add" | "edit" | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  // Form state
  const [cardNumber, setCardNumber] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvc, setCvc] = useState("");
  const [cardholderName, setCardholderName] = useState("");
  const [formBadge, setFormBadge] = useState("Pending");

  const openAddModal = () => {
    setCardNumber("");
    setExpiryDate("");
    setCvc("");
    setCardholderName("");
    setFormBadge("Pending");
    setShowModal("add");
  };

  const openEditModal = (method: PaymentMethod) => {
    setEditingId(method.id);
    setCardNumber(method.cardNumber || "");
    setExpiryDate(method.expiryDate || "");
    setCvc(method.cvc || "");
    setCardholderName(method.cardholderName || "");
    setFormBadge(method.badge);
    setShowModal("edit");
  };

  const closeModal = () => {
    setShowModal(null);
    setEditingId(null);
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return value;
    }
  };

  const formatExpiry = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return `${v.substring(0, 2)}/${v.substring(2, 4)}`;
    }
    return v;
  };

  const handleSaveMethod = (e: React.FormEvent) => {
    e.preventDefault();
    const rawNumber = cardNumber.replace(/\s/g, "");
    const last4 = rawNumber.slice(-4) || "XXXX";
    const title = `Card ending in ${last4}`;
    
    if (showModal === "add") {
      const newMethod: PaymentMethod = {
        id: Date.now().toString(),
        title,
        subtitle: cardholderName ? `Cardholder: ${cardholderName}` : "Added recently",
        icon: CreditCard,
        badge: formBadge,
        cardNumber,
        expiryDate,
        cvc,
        cardholderName,
      };
      setMethods([...methods, newMethod]);
    } else if (showModal === "edit" && editingId) {
      setMethods(
        methods.map((m) =>
          m.id === editingId
            ? { 
                ...m, 
                title, 
                subtitle: cardholderName ? `Cardholder: ${cardholderName}` : "Added recently",
                badge: formBadge,
                cardNumber,
                expiryDate,
                cvc,
                cardholderName
              }
            : m
        )
      );
    }
    closeModal();
  };

  const handleRemoveMethod = (id: string) => {
    setMethods(methods.filter((m) => m.id !== id));
  };

  return (
    <div className="space-y-5 relative">
      <PageHeader
        title="Payment methods"
        description="Manage how your store receives payouts and processes secure checkout payments."
        action={
          <div className="flex gap-3">
            <button
              onClick={openAddModal}
              className="press inline-flex items-center gap-2 rounded-lg bg-white border border-[#D9E2EC] px-4 py-2 text-sm font-semibold text-[#161A21] shadow-sm transition-all hover:bg-gray-50"
            >
              <Plus className="h-4 w-4" />
              Add method
            </button>
            <Link
              href="/settings"
              className="press inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.5)] transition-all hover:shadow-[0_10px_26px_-6px_rgba(37,99,235,0.65)]"
            >
              Review settings
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        }
      />

      <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-2xl border border-[#D9E2EC] bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-[#EAF4FF] p-2.5 text-[#3C87E9]">
              <CreditCard className="h-5 w-5" />
            </div>
            <div>
              <p className="font-semibold text-[#161A21]">Saved payment methods</p>
              <p className="text-sm text-[#697586]">Keep your checkout experience smooth and secure.</p>
            </div>
          </div>

          <div className="mt-4 space-y-3">
            {methods.length === 0 ? (
              <div className="text-center py-6 text-sm text-[#697586]">
                No payment methods added.
              </div>
            ) : (
              methods.map((method) => {
                const Icon = method.icon;
                return (
                  <div key={method.id} className="flex items-center justify-between rounded-xl border border-[#D9E2EC] bg-[#F7FAFD] p-3 transition-colors hover:border-[#3C87E9]/30">
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-white p-2 text-[#3C87E9] shadow-sm">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-medium text-[#161A21]">{method.title}</p>
                        <p className="text-sm text-[#697586]">{method.subtitle}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="rounded-full bg-[#EAF4FF] px-2.5 py-1 text-xs font-medium text-[#3C87E9]">
                        {method.badge}
                      </span>
                      <div className="flex items-center gap-1">
                        {method.icon === CreditCard && (
                          <button
                            onClick={() => openEditModal(method)}
                            className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Edit method"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                        )}
                        <button
                          onClick={() => handleRemoveMethod(method.id)}
                          className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          title="Remove method"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-[#D9E2EC] bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-[#EAF4FF] p-2.5 text-[#3C87E9]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="font-semibold text-[#161A21]">Security overview</p>
              <p className="text-sm text-[#697586]">Payments are protected with the latest fraud safeguards.</p>
            </div>
          </div>

          <div className="mt-4 space-y-3 text-sm text-[#697586]">
            <div className="rounded-xl border border-[#D9E2EC] bg-[#F7FAFD] p-3">
              <p className="font-medium text-[#161A21]">PCI compliant</p>
              <p className="mt-1">All transaction flows are encrypted and monitored for suspicious activity.</p>
            </div>
            <div className="rounded-xl border border-[#D9E2EC] bg-[#F7FAFD] p-3">
              <p className="font-medium text-[#161A21]">Fast settlement</p>
              <p className="mt-1">Funds arrive in your linked account within the standard payout window.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm">
          <div className="animate-scale-in w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h2 className="text-lg font-semibold text-slate-800">
                {showModal === "add" ? "Add Credit Card" : "Edit Credit Card"}
              </h2>
              <button
                onClick={closeModal}
                className="rounded-full p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveMethod} className="mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">Card Number</label>
                <div className="relative">
                  <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                    placeholder="0000 0000 0000 0000"
                    maxLength={19}
                    className="w-full rounded-xl border border-slate-200 pl-10 pr-4 py-2.5 text-sm outline-none transition-all focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 font-mono"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">Expiry Date</label>
                  <input
                    type="text"
                    value={expiryDate}
                    onChange={(e) => setExpiryDate(formatExpiry(e.target.value))}
                    placeholder="MM/YY"
                    maxLength={5}
                    className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition-all focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 font-mono"
                    required
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">CVC</label>
                  <input
                    type="text"
                    value={cvc}
                    onChange={(e) => setCvc(e.target.value.replace(/[^0-9]/g, ''))}
                    placeholder="123"
                    maxLength={4}
                    className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition-all focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 font-mono"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">Name on Card</label>
                <input
                  type="text"
                  value={cardholderName}
                  onChange={(e) => setCardholderName(e.target.value)}
                  placeholder="e.g. John Doe"
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition-all focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  required
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">Status Badge</label>
                <select
                  value={formBadge}
                  onChange={(e) => setFormBadge(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition-all focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 bg-white"
                >
                  <option value="Active">Active</option>
                  <option value="Preferred">Preferred</option>
                  <option value="Pending">Pending</option>
                  <option value="Ready">Ready</option>
                </select>
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={closeModal}
                  className="press rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="press rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-700"
                >
                  Save Card
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
