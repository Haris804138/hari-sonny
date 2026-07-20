"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Copy, ExternalLink } from "lucide-react";
import HeaderActions from "@/components/Dashboard/HeaderActions";

type Order = {
  id: string;
  customer: string;
  item: string;
  date: string;
  status: "Processed" | "Delivered" | "Shipped";
  type: "Shipping" | "Pickup";
};

export default function OrderDetails() {
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<Order["status"]>("Processed");
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const statusStyle: Record<string, string> = {
    Processed: "bg-[#FDDCAC]",
    Shipped: "bg-[#D8E6F4]",
    Delivered: "bg-[#DCFCE7]",
  };

  const statusText: Record<string, string> = {
    Processed: "Processed",
    Shipped: "Shipped",
    Delivered: "Delivered",
  };

  const trackingNumber = "IXDRT-3RTGYU";
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(trackingNumber);
    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  const params = useParams();
  const id = params.id as string | undefined;

  useEffect(() => {
    const fetchOrder = async () => {
      if (!id) {
        setError("Order ID is missing.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const response = await fetch(`/api/orders/${id}`);

        if (!response.ok) {
          throw new Error("Failed to load order details");
        }

        const data = (await response.json()) as Order;
        setOrder(data);
        setSelectedStatus(data.status);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load order details");
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id]);

  const handleStatusChange = async (status: Order["status"]) => {
    if (!order) {
      return;
    }

    try {
      setUpdatingStatus(true);
      const response = await fetch("/api/orders", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: order.id, status }),
      });

      if (!response.ok) {
        throw new Error("Failed to update order status");
      }

      const updatedOrder = (await response.json()) as Order;
      setOrder(updatedOrder);
      setSelectedStatus(updatedOrder.status);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update order status");
    } finally {
      setUpdatingStatus(false);
    }
  };

  const currentStatus = order?.status ?? selectedStatus;

  return (
    <div className="p-4 bg-gray-50 dark:bg-slate-950 dark:text-slate-100 min-h-screen">

      {/* HEADER */}
      <header className=" px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#161A21] dark:text-slate-100">Orders</h1>
          <p className="text-sm text-gray-500 dark:text-slate-400">Business performance overview</p>
        </div>
        {/* Header Actions */}
        <HeaderActions />
      </header>

      {/* export btn */}
      <div className="flex my-5">
        <div className="ml-auto bg-[#3C87E9] rounded-lg px-5 py-3 flex items-center gap-2 h-12 cursor-pointer">
          <Image
            src='/export.png'
            alt="export icon"
            width={20}
            height={20}
          />

          <span className="text-[#FEFBF6] text-[20px] font-bold"> Export</span>
        </div>
      </div>

      {loading && <div className="mb-4 text-sm text-gray-500 dark:text-slate-400">Loading order...</div>}
      {error && <div className="mb-4 text-sm text-red-500">{error}</div>}

      <div className="grid grid-cols-3 gap-6">

        {/* LEFT SECTION */}

        <div className="col-span-2 space-y-6">

          {/* ORDER HEADER */}

          <div className="bg-white p-6 rounded-xl border border-[#D3DCE3] dark:bg-slate-900 dark:border-slate-700">

            <div className="flex justify-between items-center">

              <div>

                <div className="flex items-center gap-3">

                  <h2 className="font-semibold text-lg text-[#161A21] dark:text-slate-100">
                    Order #{order?.id ?? id}
                  </h2>

                  {/* STATUS BADGE */}
                  <span
                    className={`px-3 py-1 text-xs rounded-full text-[#161A21] ${statusStyle[currentStatus]}`}
                  >
                    {statusText[currentStatus]}
                  </span>

                  {/* PAID BADGE */}
                  <span className="px-3 py-1 text-xs rounded-full bg-[#DCFCE7] text-[#161A21]">
                    Paid
                  </span>

                </div>

                <p className="text-sm text-gray-500 mt-1 dark:text-slate-400">
                  Placed on {order?.date ?? "Unknown"}
                </p>

              </div>

              {/* STATUS SELECT */}
              <select
                value={selectedStatus}
                onChange={(event) => handleStatusChange(event.target.value as Order["status"])}
                disabled={updatingStatus}
                className="border border-[#536680] text-gray-600 px-4 py-2 rounded-lg text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              >
                <option value="Processed">Processed</option>
                <option value="Shipped">Shipped</option>
                <option value="Delivered">Delivered</option>
              </select>

            </div>

            {/* ORDER STEPS */}

            <div className="relative w-full flex mt-4 flex-col">

              {/* Blue Background Line */}
              <div className="w-full h-[7px] bg-[#D8E6F4] dark:bg-slate-700"></div>

              {/* Orange Progress */}
              <div className="absolute top-0 left-0 h-[7px] w-[220px] bg-[#FFB85C]"></div>

              {/* Steps */}
              <div className="flex items-center justify-between w-full">

                <div className="flex-1 py-[10px] pr-[10px] text-center text-[#536680] font-semibold text-[16px] dark:text-slate-300">
                  Order Placed
                </div>

                <div className="flex-1 p-[10px] text-center text-[#536680] font-semibold text-[16px]">
                  Processing
                </div>

                <div className="flex-1 p-[10px] text-center text-[#536680] font-semibold text-[16px]">
                  Shipped
                </div>

                <div className="flex-1 py-[10px] pl-[10px] text-center text-[#536680] font-semibold text-[16px]">
                  Delivered
                </div>

              </div>
            </div>
          </div>

          {/* ORDER ITEMS */}
            <div className="">

            <h3 className="font-semibold  py-[15px] bg-white border border-[#D3DCE3] p-4 text-[#161A21]  rounded-t-lg dark:bg-slate-900 dark:border-slate-700 dark:text-slate-100">Order Items</h3>
            <div className="flex items-center bg-white border border-[#D3DCE3] p-4 gap-4 dark:bg-slate-900 dark:border-slate-700">
              <Image
                src='/apple.png'
                alt="export icon"
                width={60}
                height={60}
              />
              <div>
                <p className="font-medium text-[#161A21] dark:text-slate-100">{order?.item ?? "Apple Watch"}</p>
                <p className="text-gray-500 text-sm dark:text-slate-400"> {order?.type ?? "Shipping"} </p>
              </div>

              <div className="ml-auto text-sm mr-10 text-[#161A21]"> x1 </div>
              <div className="text-sm text-[#161A21]">  $176.99</div>
            </div>
          </div>

          {/* TOTAL */}
              <div className="mt-6 text-sm space-y-2 text-right text-[#161A21] dark:text-slate-100">

            <p>Subtotal $176.99</p>
            <p>Tax $17.70</p>
            <p>Shipping $8.00</p>

              <div className="inline-block border-t border-gray-400 pt-2 mt-2 dark:border-slate-700">
              <p className="font-semibold text-lg">
                Total $202.69
              </p>
            </div>

          </div>

        </div>

        {/* RIGHT SIDE */}

          <div className="space-y-6">

          {/* CUSTOMER */}
          <div className="bg-white rounded-xl border border-[#D3DCE3] overflow-hidden dark:bg-slate-900 dark:border-slate-700">
            <div className="px-6 py-4 border-b border-[#D3DCE3] text-left font-semibold dark:border-slate-700">Customer Details </div>
            <div className="p-6 text-center">
              <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto"></div>
              <h3 className="mt-4 text-lg font-semibold text-[#161A21] dark:text-slate-100"> {order?.customer ?? "Jane Doe"}</h3>

              <div className="border-t border-[#D3DCE3] my-6 dark:border-slate-700"></div>

              <div className="space-y-6 text-left">
                <div className="flex gap-3 items-start">
                  <Image
                    src="/email.png"
                    alt="email icon"
                    width={20}
                    height={20}
                  />
                  <div>
                    <p className="text-sm text-[#536680] dark:text-slate-400">Email</p>
                    <p className="text-sm text-black dark:text-slate-100">jane.doe111@gmail.com</p>
                  </div>
                </div>
                <div className="flex gap-3 items-start">
                  <Image
                    src="/phone.png"
                    alt="phone icon"
                    width={20}
                    height={20}
                  />
                  <div>
                    <p className="text-sm text-[#536680]">Phone Number</p>
                    <p className="text-sm text-black">+1 (786)-998-1010</p>
                  </div>
                </div>
                <div className="flex gap-3 items-start">
                  <Image
                    src="/shipping.png"
                    alt="shipping icon"
                    width={20}
                    height={20}
                  />
                  <div>
                    <p className="text-sm text-[#536680]">Shipping Address</p>
                    <p className="text-sm text-black leading-5">
                      17890 Folsom Dr, San Francisco,
                      CA 94107 United States
                    </p>
                  </div>
                </div>
              </div>

            </div>

          </div>

          {/* DELIVERY */}

            <div className="bg-white rounded-xl border border-[#D3DCE3] overflow-hidden relative dark:bg-slate-900 dark:border-slate-700">

            {/* Header */}
            <div className="px-6 py-4 border-b border-[#D3DCE3] font-semibold text-[#161A21] dark:border-slate-700 dark:text-slate-100">
              Delivery
            </div>

            <div className="p-6 space-y-4">

              {/* Carrier */}
              <div>
                <p className="text-sm text-[#536680] mb-2 dark:text-slate-400">Carrier Service</p>

                <select className="w-full border border-[#536680] rounded-lg px-4 py-3 text-gray-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
                  <option>FedEx Express</option>
                  <option>DHL</option>
                  <option>UPS</option>
                </select>
              </div>

              {/* Tracking */}
              <div>
                <p className="text-sm text-[#536680] mb-2">Tracking Number</p>

                <div className="flex gap-1 items-center">

                  <input
                    value={trackingNumber}
                    readOnly
                    className="border border-[#536680] rounded-lg pl-2 py-3 text-gray-400"
                  />

                  <button
                    onClick={handleCopy}
                    className="w-16 h-8 flex items-center justify-center bg-[#536680] rounded-lg text-white"
                  >
                    <Copy size={12} />
                  </button>

                </div>

              </div>

              {/* Track Order Button */}
              <button className="w-full bg-[#3B4556] text-white py-3 rounded-lg flex items-center justify-center gap-2">
                Track Order
                <ExternalLink size={18} />
              </button>

            </div>

            {/* COPY TOAST MODAL */}
            {copied && (
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black text-white text-xs px-4 py-2 rounded-md shadow-lg">
                Tracking number copied
              </div>
            )}

          </div>

          {/* PAYMENT */}

          <div className="bg-white rounded-xl border border-[#D3DCE3] overflow-hidden">

            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#D3DCE3]">

              <h3 className="font-semibold text-[#161A21]">
                Payment
              </h3>

              <span className="bg-[#DCFCE7] text-[#1F9254] text-xs px-4 py-1 rounded-full">
                Paid
              </span>

            </div>

            <div className="p-6">

              <p className="text-sm text-[#536680] mb-4">
                Transaction ID : <span className="text-black">1#45_tx</span>
              </p>

              {/* Refund Button */}
              <button className="w-full bg-[#F2CF66] border border-[#536680] py-3 rounded-lg flex items-center justify-center gap-2 font-medium">
                Issue Refund
                <Image
                  src="/refund.png"
                  alt="refund icon"
                  width={18}
                  height={18}
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}