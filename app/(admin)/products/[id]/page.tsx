// app/products/[id]/page.tsx
"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, Star } from "lucide-react";
import HeaderActions from "@/components/Dashboard/HeaderActions";

export default function ProductDetailsPage() {
  const router = useRouter();
  const [selectedSize, setSelectedSize] = useState<number | null>(8);
  const [selectedColor, setSelectedColor] = useState<string>("royal-brown");
  const [selectedImage, setSelectedImage] = useState(0);

  const colors = [
    { name: "Royal Brown", class: "bg-[#534029]" },
    { name: "Light Gray", class: "bg-[#EBEBEB]" },
    { name: "Blue", class: "bg-[#3A6A90]" },
    { name: "Black", class: "bg-[#11171D]" },
  ];

  const sizes = [6, 8, 10, 14, 18, 20];
  const productImages = [
    "/s1.png",
    "/s2.png",
    "/s3.png",
    "/s4.png",
    "/s5.png",
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 dark:text-slate-100">
      {/* Header */}
      <header className=" px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#161A21] dark:text-slate-100">Product Details</h1>
        </div>

        <HeaderActions />
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft size={20} />
        </button>

        <div className="flex gap-14">
          {/* Left Column - Main Product Image */}
          <div className="w-114.5">
            <div className="bg-[#F2F2F2] rounded-lg h-173 relative dark:bg-slate-800">
              <Image
                src='/s.png'
                alt="Product"
                width={458}
                height={692}
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
            {/* Delivery T&C */}
            <div className="mt-9">
              <p className="text-base text-[#7A7A7A] font-urbanist dark:text-slate-400">
                Delivery T&amp;C
              </p>
            </div>
          </div>

          {/* Right Column - Product Info */}
          <div className="flex-1">
            <div className="flex flex-col gap-7">
              {/* Product Title and Price Section */}
              <div className="flex flex-col gap-7">
                {/* Brand and Name */}
                <div className="flex flex-col gap-3">
                  <span className="text-[#8F8F8F] text-base font-urbanist dark:text-slate-400">
                    John Lewis ANYDAY
                  </span>
                  <h2 className="text-[32px] font-bold text-[#292929] font-urbanist leading-13 dark:text-slate-100">
                    Long Sleeve Overshirt
                  </h2>
                </div>

                {/* Price and Rating */}
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-4">
                    <span className="text-[#666666] text-lg line-through font-semibold dark:text-slate-400">
                      $40.00
                    </span>
                    <span className="text-2xl font-bold text-[#141414] dark:text-slate-100">
                      $28.00
                    </span>
                  </div>
                  <div className="flex items-center gap-2 flex-1">
                    <span className="text-[#666666] text-lg font-semibold dark:text-slate-400">
                      1,238 Sold
                    </span>
                    <div className="w-1.5 h-1.5 bg-[#E0E0E0] rounded-full"></div>
                    <div className="flex items-center gap-1">
                      <Star
                        size={24}
                        className="fill-yellow-400 text-yellow-400"
                      />
                      <span className="text-lg font-bold text-[#141414] dark:text-slate-100">
                        4.5
                      </span>
                    </div>
                  </div>
                </div>

                <hr className="border-t border-gray-200 dark:border-slate-700" />
              </div>

              {/* Description */}
              <div className="flex flex-col gap-2.5">
                <h3 className="text-lg font-bold text-[#292929] dark:text-slate-100">
                  Description:
                </h3>
                <p className="text-base text-[#666666] font-urbanist leading-[140%] dark:text-slate-400">
                  Boba etiam ut bulla tea est potus dilectus singulari
                  compositione saporum et textuum, quae in Taiwan annis 1980
                  orta sunt. Boba refert ad pilas masticas tapiocas in fundo
                  potus inventas, quae typice lacte tea nigro sapiuntur. Boba
                  phaenomenon.
                  <span className="text-black font-medium ml-1 dark:text-slate-100">
                    See More....
                  </span>
                </p>
              </div>

              {/* Color Selection */}
              <div className="flex flex-col gap-4.5">
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold font-urbanist">
                    <span className="text-[#8F8F8F] dark:text-slate-400">Color:</span>{" "}
                    <span className="text-[#292929] dark:text-slate-100">Royal Brown</span>
                  </span>
                </div>
                <div className="flex gap-3">
                  {colors.map((color, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedColor(color.name)}
                      className={`w-29.25 h-10 rounded-lg border ${selectedColor === color.name
                          ? "border-black dark:border-slate-200"
                          : "border-transparent"
                        } ${color.class}`}
                    />
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div className="flex flex-col gap-4.5">
                <div className="flex items-center justify-between w-130">
                  <span className="text-xl font-bold font-urbanist">
                    <span className="text-[#8F8F8F] dark:text-slate-400">Size:</span>{" "}
                    <span className="text-[#292929] dark:text-slate-100">8</span>
                  </span>
                  <button className="text-xl font-bold text-[#525252] font-urbanist">
                    View Size Chart
                  </button>
                </div>
                <div className="flex gap-3 w-130">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-18.75 h-10 rounded-lg border text-lg font-bold ${selectedSize === size
                            ? "bg-[#EBEBEB] border-black text-[#141414] dark:bg-slate-800 dark:border-slate-200 dark:text-slate-100"
                            : "border-[#E6E6E6] text-[#525252] dark:border-slate-700 dark:text-slate-300"
                          }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Thumbnail Gallery */}
              <div className="flex gap-5 mt-4">
                {productImages.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`bg-[#F2F2F2] rounded-lg overflow-hidden ${index === 0 ? "w-19 h-25" : "w-19 h-25.25"
                      } ${selectedImage === index
                        ? "ring-2 ring-blue-600"
                        : ""
                      } dark:bg-slate-800`}
                  >
                    <Image
                      src={img}
                      alt={`Product thumbnail ${index + 1}`}
                      width={76}
                      height={index === 0 ? 100 : 101}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>


            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
