// app/products/[id]/page.tsx
"use client";

import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowLeft, Star } from "lucide-react";
import HeaderActions from "@/components/Dashboard/HeaderActions";
import { productsApi, type ProductDetails } from "@/lib/api";

export default function ProductDetailsPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [product, setProduct] = useState<ProductDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    let active = true;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await productsApi.get(id);
        if (active) setProduct(data);
      } catch (err) {
        if (active) setError(err instanceof Error ? err.message : "Failed to load product");
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [id]);

  const images =
    product?.productImages
      ?.split(",")
      .map((img) => img.trim())
      .filter((img) => img.startsWith("http")) ?? [];
  const mainImage = images[selectedImage] ?? images[0];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className=" px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#161A21]">Product Details</h1>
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

        {loading ? (
          <div className="py-24 text-center text-gray-500">Loading product…</div>
        ) : error ? (
          <div className="py-24 text-center text-red-500">{error}</div>
        ) : !product ? (
          <div className="py-24 text-center text-gray-500">Product not found.</div>
        ) : (
          <div className="flex flex-col gap-14 lg:flex-row">
            {/* Left Column - Main Product Image */}
            <div className="w-full lg:w-114.5">
              <div className="bg-[#F2F2F2] rounded-lg h-173 relative overflow-hidden">
                <Image
                  src={mainImage || "/s.png"}
                  alt={product.productName}
                  width={458}
                  height={692}
                  className="w-full h-full object-cover rounded-lg"
                  unoptimized
                />
              </div>

              {/* Thumbnail Gallery */}
              {images.length > 1 && (
                <div className="flex gap-5 mt-6">
                  {images.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`bg-[#F2F2F2] rounded-lg overflow-hidden w-19 h-25 ${
                        selectedImage === index ? "ring-2 ring-blue-600" : ""
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`${product.productName} thumbnail ${index + 1}`}
                        width={76}
                        height={100}
                        className="w-full h-full object-cover"
                        unoptimized
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right Column - Product Info */}
            <div className="flex-1">
              <div className="flex flex-col gap-7">
                {/* Name */}
                <div className="flex flex-col gap-3">
                  <h2 className="text-[32px] font-bold text-[#292929] leading-tight">
                    {product.productName}
                  </h2>
                </div>

                {/* Price and Rating */}
                <div className="flex items-center gap-4">
                  <span className="text-2xl font-bold text-[#141414]">
                    ${product.productPrice?.toFixed(2)}
                  </span>
                  <div className="flex items-center gap-2 flex-1">
                    <span className="text-[#666666] text-lg font-semibold">
                      {product.totalPurchased} Sold
                    </span>
                    <div className="w-1.5 h-1.5 bg-[#E0E0E0] rounded-full"></div>
                    <div className="flex items-center gap-1">
                      <Star size={24} className="fill-yellow-400 text-yellow-400" />
                      <span className="text-lg font-bold text-[#141414]">
                        {product.averageRating?.toFixed(1) ?? "0.0"}
                      </span>
                      <span className="text-sm text-[#666666]">
                        ({product.reviewsCount} reviews)
                      </span>
                    </div>
                  </div>
                </div>

                {/* Inventory + views */}
                <div className="flex flex-wrap gap-3">
                  <span className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700">
                    Inventory:{" "}
                    <span className="font-semibold text-slate-900">
                      {product.inventoryCount}
                    </span>
                  </span>
                  <span className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700">
                    Views:{" "}
                    <span className="font-semibold text-slate-900">
                      {product.timesViewed}
                    </span>
                  </span>
                </div>

                <hr className="border-t border-gray-200" />

                {/* Description */}
                {product.productDescription && (
                  <div className="flex flex-col gap-2.5">
                    <h3 className="text-lg font-bold text-[#292929]">Description</h3>
                    <p className="text-base text-[#666666] leading-[140%]">
                      {product.productDescription}
                    </p>
                  </div>
                )}

                {/* Key features */}
                {product.productKeyFeatures && (
                  <div className="flex flex-col gap-2.5">
                    <h3 className="text-lg font-bold text-[#292929]">Key Features</h3>
                    <p className="text-base text-[#666666] leading-[140%]">
                      {product.productKeyFeatures}
                    </p>
                  </div>
                )}

                {/* Specifications */}
                {product.productSpecifications && (
                  <div className="flex flex-col gap-2.5">
                    <h3 className="text-lg font-bold text-[#292929]">Specifications</h3>
                    <p className="text-base text-[#666666] leading-[140%]">
                      {product.productSpecifications}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
