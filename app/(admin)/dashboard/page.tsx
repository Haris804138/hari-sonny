"use client";

import { useEffect, useState } from "react";
import AllCount from "@/components/Dashboard/AllCount";
import Chart from "@/components/Dashboard/Chart";
import Header from "@/components/Dashboard/Header";
import LowStockAlert from "@/components/Dashboard/LowStockAlert";
import OverView from "@/components/Dashboard/OverView";
import StoreHeader from "@/components/Dashboard/StoreHeader";
import Wallet from "@/components/Dashboard/Wallet";
import { ordersApi, type AdminOrderSummary } from "@/lib/api";

const Page = () => {
  const [summary, setSummary] = useState<AdminOrderSummary | null>(null);

  // Order counters come from GET /api/admin/orders/summary. If the call fails
  // the summary stays null and AllCount falls back to its own placeholder
  // values, so a backend hiccup never blanks out the whole dashboard.
  useEffect(() => {
    let active = true;

    ordersApi
      .summary()
      .then((data) => {
        if (active) setSummary(data);
      })
      .catch(() => {
        if (active) setSummary(null);
      });

    return () => {
      active = false;
    };

  useEffect(() => {
    void ordersApi.summary().then(setSummary).catch(() => setSummary(null));

  }, []);

  return (
    // Clean light admin shell — scoped to the dashboard only
    <div className="-mx-3 -my-6 min-h-screen bg-slate-50 px-6 py-6 text-slate-800">
      <Header />

      <div className="px-6">
        <StoreHeader />

        <AllCount totalOrders={summary?.totalOrders} ordersWaiting={summary?.pending} />
        <LowStockAlert />
        <Chart />
        <OverView />
        <Wallet />
      </div>
    </div>
  );
};

export default Page;
