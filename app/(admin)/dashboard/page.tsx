"use client";

import { useEffect, useState } from "react";
import AllCount from "@/components/Dashboard/AllCount";
import Chart from "@/components/Dashboard/Chart";
import Header from "@/components/Dashboard/Header";
import OverView from "@/components/Dashboard/OverView";
import StoreHeader from "@/components/Dashboard/StoreHeader";
import Wallet from "@/components/Dashboard/Wallet";
import { getUser, ordersApi, productsApi, type AdminOrderSummary } from "@/lib/api";

const Page = () => {
  const [totalProducts, setTotalProducts] = useState(0);
  const [activeProducts, setActiveProducts] = useState(0);
  const [reviews, setReviews] = useState(0);
  const [summary, setSummary] = useState<AdminOrderSummary | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const products = await productsApi.search();
        setTotalProducts(products.length);
        setActiveProducts(products.filter((p) => p.inventoryCount > 0).length);
        setReviews(products.reduce((sum, p) => sum + (p.reviewsCount ?? 0), 0));
      } catch (err) {
        console.error("Failed to load products for dashboard", err);
      }

      try {
        setSummary(await ordersApi.summary());
      } catch (err) {
        console.error("Failed to load order summary", err);
      }
    })();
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
