"use client";

import { useEffect, useState } from "react";
import AllCount from "@/components/Dashboard/AllCount";
import Chart from "@/components/Dashboard/Chart";
import Header from "@/components/Dashboard/Header";
import OverView from "@/components/Dashboard/OverView";
import StoreHeader from "@/components/Dashboard/StoreHeader";
import Wallet from "@/components/Dashboard/Wallet";
import { getUser, type AdminOrderSummary } from "@/lib/api";
import { DUMMY_PRODUCTS, DUMMY_ORDER_SUMMARY } from "@/lib/dummyData";

const Page = () => {
  const [totalProducts, setTotalProducts] = useState(0);
  const [activeProducts, setActiveProducts] = useState(0);
  const [reviews, setReviews] = useState(0);
  const [summary, setSummary] = useState<AdminOrderSummary | null>(null);

  // DEMO MODE: populate from hardcoded dummy data instead of the backend.
  useEffect(() => {
    const products = DUMMY_PRODUCTS;
    setTotalProducts(products.length);
    setActiveProducts(products.filter((p) => p.inventoryCount > 0).length);
    setReviews(products.reduce((sum, p) => sum + (p.reviewsCount ?? 0), 0));
    setSummary(DUMMY_ORDER_SUMMARY);
  }, []);

  const storeName = getUser()?.userName ? `${getUser()!.userName}'s Store` : "Store Name";

  return (
    // Clean light admin shell — scoped to the dashboard only
    <div className="-mx-3 -my-6 min-h-screen bg-slate-50 px-6 py-6 text-slate-800">
      <Header />

      <div className="px-6">
        <StoreHeader
          storeName={storeName}
          totalProducts={totalProducts}
          activeProducts={activeProducts}
          merchantId={getUser()?.id ?? "—"}
          reviews={reviews}
          since={getUser()?.createdAt ? new Date(getUser()!.createdAt!).toLocaleDateString() : "—"}
          location="—"
          status="Active"
          plan="Standard"
        />

        <AllCount totalOrders={summary?.totalOrders} ordersWaiting={summary?.pending} />
        <Chart />
        <OverView />
        <Wallet />
      </div>
    </div>
  );
};

export default Page;
