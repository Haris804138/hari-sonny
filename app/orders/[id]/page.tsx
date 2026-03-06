"use client";

import { useParams } from "next/navigation";
import Image from "next/image";

export default function OrderDetails() {



const status = "processing"; // example dynamic status

const statusStyle: Record<string, string> = {
  processing: "bg-[#FDDCAC]",
  shipped: "bg-[#D8E6F4]",
  delivered: "bg-[#DCFCE7]"
};

const statusText: Record<string, string> = {
  processing: "Processing",
  shipped: "Shipped",
  delivered: "Delivered"
};





  const params = useParams();

  const id = params.id;

  return (

    <div className="p-4 bg-gray-50 min-h-screen">

      <div className="grid grid-cols-3 gap-6">

        {/* LEFT SECTION */}

        <div className="col-span-2 space-y-6">

          {/* ORDER HEADER */}

          <div className="bg-white p-6 rounded-xl border border-[#D3DCE3]">



            <div className="flex justify-between items-center">

  <div>

    <div className="flex items-center gap-3">

      <h2 className="font-semibold text-lg">
        Order #{id}
      </h2>

      {/* STATUS BADGE */}
      <span
        className={`px-3 py-1 text-xs rounded-full text-[#161A21] ${statusStyle[status]}`}
      >
        {statusText[status]}
      </span>

      {/* PAID BADGE */}
      <span className="px-3 py-1 text-xs rounded-full bg-[#DCFCE7] text-[#161A21]">
        Paid
      </span>

    </div>

    <p className="text-sm text-gray-500 mt-1">
      Placed on November 30, 2025 at 15:32
    </p>

  </div>

  {/* STATUS SELECT */}
  <select
    defaultValue={status}
    className="border border-[#536680] px-4 py-2 rounded-lg text-sm"
  >
    <option value="processing">Processing</option>
    <option value="shipped">Shipped</option>
    <option value="delivered">Delivered</option>
  </select>

</div>





            {/* ORDER STEPS */}

            <div className="relative w-full flex mt-4 flex-col">

  {/* Blue Background Line */}
  <div className="w-full h-[7px] bg-[#D8E6F4]"></div>

  {/* Orange Progress */}
  <div className="absolute top-0 left-0 h-[7px] w-[220px] bg-[#FFB85C]"></div>

  {/* Steps */}
  <div className="flex items-center justify-between w-full">

    <div className="flex-1 py-[10px] pr-[10px] text-center text-[#536680] font-semibold text-[16px]">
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


            {/* ========== */}


          {/* ORDER ITEMS */}
          <div className="">

            <h3 className="font-semibold  py-[15px] bg-white border border-[#D3DCE3] p-4  rounded-t-lg ">Order Items</h3>
            <div className="flex items-center bg-white border border-[#D3DCE3] p-4 gap-4">
             <Image
                src='/apple.png'
                alt="export icon"
                width={60}
                height={60}
             /> 
              <div>
                <p className="font-medium">Apple Watch</p>
                <p className="text-gray-500 text-sm"> Apple </p>
              </div>

              <div className="ml-auto text-sm mr-10"> x1 </div>
              <div className="text-sm">  $176.99</div>
            </div>
        </div>

            {/* TOTAL */}
            <div className="mt-6 text-sm space-y-2 text-right">

  <p>Subtotal $176.99</p>
  <p>Tax $17.70</p>
  <p>Shipping $8.00</p>

  <div className="inline-block border-t border-gray-400 pt-2 mt-2">
    <p className="font-semibold text-lg">
      Total $202.69
    </p>
  </div>

</div>

          </div>

       

        {/* RIGHT SIDE */}

        <div className="space-y-6">

          {/* CUSTOMER */}
           <div className="bg-white rounded-xl border border-[#D3DCE3] overflow-hidden">
  <div className="px-6 py-4 border-b border-[#D3DCE3] text-left font-semibold">Customer Details </div>
  <div className="p-6 text-center">
    <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto"></div>
    <h3 className="mt-4 text-lg font-semibold text-[#161A21]"> Jane Doe</h3>
  
    <div className="border-t border-[#D3DCE3] my-6"></div>
  
    <div className="space-y-6 text-left">
      <div className="flex gap-3 items-start">
        <Image
          src="/email.png"
          alt="email icon"
          width={20}
          height={20}
        />
        <div>
          <p className="text-sm text-[#536680]">Email</p>
          <p className="text-sm text-black">jane.doe111@gmail.com</p>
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

          <div className="bg-white p-6 rounded-xl border space-y-4">

            <h3 className="font-semibold">
              Delivery
            </h3>

            <select className="w-full border p-2 rounded">
              <option>FedEx Express</option>
            </select>

            <input
              className="w-full border p-2 rounded"
              placeholder="Tracking Number"
            />

            <button className="w-full bg-gray-800 text-white py-2 rounded">
              Track Order
            </button>

          </div>

          {/* PAYMENT */}

          <div className="bg-white p-6 rounded-xl border">

            <div className=" flex-1 flex justify-between border">
                <h3 className="font-semibold mb-2 ">
              Payment
            </h3>
            <h1>paid</h1>
            </div>

            <p className="text-sm text-gray-500">
              Transaction ID : 1445_bc
            </p>

            <button className="mt-4 w-full bg-yellow-400 py-2 rounded font-medium">
              Issue Refund
            </button>

          </div>

        </div>

      </div>

    </div>

  );
}