"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Bell, Search, MapPin, Package } from "lucide-react";
import TrackingStepper from "@/components/ui/TrackingStepper";

interface TrackingRecord {
  trackingNumber: string;
  orderId: string;
  currentStep: number;
  agentName: string;
  agentContact: string;
  estimatedTime: string;
  lastUpdated: string;
}

const mockTrackingData: TrackingRecord[] = [
  {
    trackingNumber: "TRK-1001",
    orderId: "ORD-1001",
    currentStep: 1,
    agentName: "Ava Brooks",
    agentContact: "+1 555 0101",
    estimatedTime: "Today, 5:30 PM",
    lastUpdated: "2 mins ago",
  },
  {
    trackingNumber: "TRK-1002",
    orderId: "ORD-1002",
    currentStep: 2,
    agentName: "Noah Kim",
    agentContact: "+1 555 0102",
    estimatedTime: "Tomorrow, 10:00 AM",
    lastUpdated: "12 mins ago",
  },
  {
    trackingNumber: "TRK-1003",
    orderId: "ORD-1003",
    currentStep: 3,
    agentName: "Mia Chen",
    agentContact: "+1 555 0103",
    estimatedTime: "Delivered",
    lastUpdated: "1 hour ago",
  },
];

export default function TrackingPage() {
  const [trackingNumber, setTrackingNumber] = useState("");
  const [submittedTracking, setSubmittedTracking] = useState<string | null>(null);

  const activeTracking = useMemo(() => {
    return mockTrackingData.find((entry) => entry.trackingNumber === submittedTracking) ?? null;
  }, [submittedTracking]);

  const handleTrack = () => {
    if (!trackingNumber.trim()) {
      return;
    }

    setSubmittedTracking(trackingNumber.trim().toUpperCase());
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 dark:text-slate-100 p-4 sm:p-6">
      <header className="flex flex-col gap-4 rounded-2xl border border-[#D3DCE3] bg-white/90 px-4 py-4 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:px-5 dark:border-slate-700 dark:bg-slate-900/90">
        <div>
          <h1 className="text-xl font-semibold text-[#161A21]">Order Tracking</h1>
          <p className="text-sm text-[#697586]">Track your order progress and delivery updates in real time.</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 dark:text-slate-400" />
            <input
              placeholder="Search"
              className="w-full rounded-lg border border-[#D3DCE3] bg-white py-2 pl-10 pr-4 text-sm outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>

          <button className="rounded-lg border border-[#D3DCE3] bg-white p-2 dark:border-slate-700 dark:bg-slate-800">
            <Bell className="h-5 w-5 text-gray-500 dark:text-slate-400" />
          </button>

          <div className="flex items-center gap-3 rounded-lg border border-[#D3DCE3] bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-800">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-300">
              <Image src="/pic1.png" alt="avatar" width={32} height={32} className="rounded-full" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#161A21]">John Doe</p>
              <p className="text-xs text-gray-500">Admin</p>
            </div>
          </div>
        </div>
      </header>

      <div className="mt-6 rounded-2xl border border-[#D3DCE3] bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-[#161A21]">Track an order</h2>
            <p className="text-sm text-[#697586]">Enter an order ID or tracking number to view its progress.</p>
          </div>

            <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
            <input
              value={trackingNumber}
              onChange={(event) => setTrackingNumber(event.target.value)}
              placeholder="Enter Order ID / Tracking Number"
              className="w-full rounded-lg border border-[#D3DCE3] bg-white px-3 py-2 text-sm outline-none sm:w-80 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
            <button
              onClick={handleTrack}
              className="w-full rounded-lg bg-[#3C87E9] px-4 py-2 text-sm font-medium text-white sm:w-auto"
            >
              Track
            </button>
          </div>
        </div>

        {activeTracking ? (
          <div className="mt-6 space-y-6">
            <div className="rounded-2xl border border-[#D3DCE3] bg-[#F9FBFD] p-4 dark:border-slate-700 dark:bg-slate-800">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm text-[#697586] dark:text-slate-400">Tracking Number</p>
                  <p className="text-lg font-semibold text-[#161A21] dark:text-slate-100">{activeTracking.trackingNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-[#697586]">Order ID</p>
                  <p className="text-lg font-semibold text-[#161A21]">{activeTracking.orderId}</p>
                </div>
                <div>
                  <p className="text-sm text-[#697586]">Last Updated</p>
                  <p className="text-lg font-semibold text-[#161A21]">{activeTracking.lastUpdated}</p>
                </div>
              </div>
            </div>

            <TrackingStepper currentStep={activeTracking.currentStep} />

            <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="rounded-2xl border border-[#D3DCE3] bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
                <div className="flex items-center gap-2">
                  <Package className="h-5 w-5 text-[#3C87E9]" />
                  <h3 className="text-lg font-semibold text-[#161A21]">Delivery Agent</h3>
                </div>

                <div className="mt-4 space-y-3 text-sm text-[#536680] dark:text-slate-400">
                  <div className="flex items-center justify-between rounded-lg border border-[#D3DCE3] bg-[#F9FBFD] px-3 py-2">
                    <span>Name</span>
                    <span className="font-medium text-[#161A21]">{activeTracking.agentName}</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-[#D3DCE3] bg-[#F9FBFD] px-3 py-2 dark:border-slate-700 dark:bg-slate-800">
                    <span>Contact</span>
                    <span className="font-medium text-[#161A21] dark:text-slate-100">{activeTracking.agentContact}</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-[#D3DCE3] bg-[#F9FBFD] px-3 py-2 dark:border-slate-700 dark:bg-slate-800">
                    <span>Estimated Delivery</span>
                    <span className="font-medium text-[#161A21] dark:text-slate-100">{activeTracking.estimatedTime}</span>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-[#D3DCE3] bg-white p-5">
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-[#FFB85C]" />
                  <h3 className="text-lg font-semibold text-[#161A21]">Live Location</h3>
                </div>

                <div className="mt-4 flex min-h-48 flex-col items-center justify-center rounded-2xl border border-dashed border-[#D3DCE3] bg-[#F9FBFD] p-4 text-center text-[#536680]">
                  <MapPin className="mb-3 h-8 w-8 text-[#FFB85C]" />
                  <p className="font-medium text-[#161A21]">Live tracking unavailable</p>
                  <p className="mt-1 text-sm">Map preview will appear here once location data is available.</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-dashed border-[#D3DCE3] bg-[#F9FBFD] p-8 text-center text-[#536680]">
            <p className="text-lg font-medium text-[#161A21]">No tracking request yet</p>
            <p className="mt-2 text-sm">Enter an order ID or tracking number to view the shipment progress.</p>
          </div>
        )}
      </div>
    </div>
  );
}
