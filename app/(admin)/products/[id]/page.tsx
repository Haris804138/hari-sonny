// app/products/[id]/page.tsx
"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowLeft, Star, Pencil, Check, X, Package2 } from "lucide-react";
import HeaderActions from "@/components/Dashboard/HeaderActions";
import { useToast } from "@/components/ui/Toast";
import { ApiError, productsApi } from "@/lib/api";
import {
  useProductsStore,
  getStockStatus,
  stockStatusClasses,
  firstProductImage,
  type StockStatus,
  type ProductStatus,
} from "@/lib/productsStore";

const STOCK_STATUSES: StockStatus[] = ["In Stock", "Low Stock", "Out of Stock"];
const PRODUCT_STATUSES: ProductStatus[] = ["Active", "Inactive"];

export default function ProductDetailsPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const toast = useToast();

  const product = useProductsStore((s) =>
    s.products.find((p) => p.productId === Number(id))
  );
  const updateProduct = useProductsStore((s) => s.updateProduct);
  const hydrate = useProductsStore((s) => s.hydrate);

  const [selectedImage, setSelectedImage] = useState(0);
  const [editing, setEditing] = useState(false);

  // Editable field buffers
  const [price, setPrice] = useState("");
  const [inventory, setInventory] = useState("");
  const [description, setDescription] = useState("");
  const [stockStatus, setStockStatus] = useState<StockStatus>("In Stock");
  const [status, setStatus] = useState<ProductStatus>("Active");
  const [errors, setErrors] = useState<{ price?: string; inventory?: string }>({});

  // Seed the edit buffers whenever we open edit mode.
  const startEdit = () => {
    if (!product) return;
    setPrice(String(product.productPrice));
    setInventory(String(product.inventoryCount));
    setDescription(product.productDescription);
    setStockStatus(getStockStatus(product));
    setStatus(product.status ?? "Active");
    setErrors({});
    setEditing(true);
  };

  useEffect(() => {
    setSelectedImage(0);
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-screen bg-slate-50">
        <header className="flex items-center justify-between px-6 py-4">
          <h1 className="text-2xl font-bold text-slate-900">Product Details</h1>
          <HeaderActions />
        </header>
        <div className="py-24 text-center text-slate-500">
          Product not found.
          <button onClick={() => router.push("/products")} className="ml-2 text-blue-600 underline">
            Back to products
          </button>
        </div>
      </div>
    );
  }

  const images =
    product.productImages
      ?.split(",")
      .map((img) => img.trim())
      .filter((img) => img.startsWith("http") || img.startsWith("data:")) ?? [];
  const mainImage = images[selectedImage] ?? firstProductImage(product.productImages) ?? "/s.png";
  const currentStatus = getStockStatus(product);

  const handleSave = async () => {
    const nextErrors: { price?: string; inventory?: string } = {};
    if (!price.trim() || Number.isNaN(Number(price)) || Number(price) <= 0)
      nextErrors.price = "Enter a valid price";
    if (inventory.trim() === "" || Number.isNaN(Number(inventory)) || Number(inventory) < 0)
      nextErrors.inventory = "Enter a valid stock quantity";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      toast.error("Please fix the highlighted fields");
      return;
    }

    try {
      await productsApi.update(product.productId, {
        productPrice: Number(price),
        inventoryCount: Number(inventory),
        productDescription: description.trim(),
      });
      updateProduct(product.productId, { productPrice: Number(price), inventoryCount: Number(inventory), productDescription: description.trim(), stockStatus, status });
      await hydrate();
      setEditing(false);
      toast.success("Product updated successfully");
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Unable to update product");
    }
  };

  const fieldLabel = "mb-1.5 block text-sm font-semibold text-slate-700";
  const fieldInput =
    "w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none transition-colors focus:border-blue-400 focus:ring-2 focus:ring-blue-100";

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4">
        <h1 className="text-2xl font-bold text-slate-900">Product Details</h1>
        <HeaderActions />
      </header>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Top bar: back + edit */}
        <div className="mb-6 flex items-center justify-between">
          <button
            onClick={() => router.push("/products")}
            className="press flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:border-blue-300 hover:text-blue-600"
          >
            <ArrowLeft size={18} /> Back
          </button>

          {!editing ? (
            <button
              onClick={startEdit}
              className="press flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.5)] transition-all hover:shadow-[0_10px_26px_-6px_rgba(37,99,235,0.65)]"
            >
              <Pencil size={16} /> Edit Product
            </button>
          ) : (
            <div className="flex gap-2">
              <button
                onClick={() => setEditing(false)}
                className="press flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50"
              >
                <X size={16} /> Cancel
              </button>
              <button
                onClick={handleSave}
                className="press flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.5)] transition-all hover:shadow-[0_10px_26px_-6px_rgba(37,99,235,0.65)]"
              >
                <Check size={16} /> Save Changes
              </button>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-10 lg:flex-row">
          {/* Left Column - Product Image */}
          <div className="w-full lg:w-[440px]">
            <div className="relative h-[520px] overflow-hidden rounded-2xl border border-slate-200 bg-white">
              {mainImage.startsWith("data:") ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={mainImage} alt={product.productName} className="h-full w-full object-cover" />
              ) : mainImage === "/s.png" ? (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-50 to-slate-100 text-slate-300">
                  <Package2 size={64} />
                  <span className="text-sm font-medium">No image available</span>
                </div>
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={mainImage} alt={product.productName} className="h-full w-full object-cover" />
              )}
            </div>

            {/* Thumbnail Gallery */}
            {images.length > 1 && (
              <div className="mt-4 flex gap-3">
                {images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`h-20 w-20 overflow-hidden rounded-lg border transition-all ${
                      selectedImage === index ? "border-blue-500 ring-2 ring-blue-200" : "border-slate-200"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img} alt={`thumbnail ${index + 1}`} className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column - Product Info */}
          <div className="flex-1">
            <div className="flex flex-col gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              {/* Name + status */}
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h2 className="text-3xl font-bold leading-tight text-slate-900">
                  {product.productName}
                </h2>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${stockStatusClasses(currentStatus)}`}>
                  {currentStatus}
                </span>
              </div>

              {/* Price + rating */}
              <div className="flex items-center gap-4">
                <span className="text-2xl font-bold text-slate-900">
                  ${product.productPrice?.toFixed(2)}
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-slate-500">
                    {product.totalPurchased} Sold
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                  <div className="flex items-center gap-1">
                    <Star size={18} className="fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-bold text-slate-900">
                      {product.averageRating?.toFixed(1) ?? "0.0"}
                    </span>
                    <span className="text-xs text-slate-500">({product.reviewsCount} reviews)</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <span className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-700">
                  Inventory: <span className="font-semibold text-slate-900">{product.inventoryCount}</span>
                </span>
                <span className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-700">
                  Visibility: <span className="font-semibold text-slate-900">{product.status ?? "Active"}</span>
                </span>
                {product.category && (
                  <span className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-700">
                    Category: <span className="font-semibold text-slate-900">{product.category}</span>
                  </span>
                )}
              </div>

              {/* ===== VIEW vs EDIT ===== */}
              {!editing ? (
                <>
                  <hr className="border-slate-100" />
                  {product.productDescription && (
                    <div className="flex flex-col gap-2">
                      <h3 className="text-lg font-bold text-slate-800">Description</h3>
                      <p className="text-base leading-relaxed text-slate-600">
                        {product.productDescription}
                      </p>
                    </div>
                  )}
                  {product.productKeyFeatures && (
                    <div className="flex flex-col gap-2">
                      <h3 className="text-lg font-bold text-slate-800">Key Features</h3>
                      <p className="text-base leading-relaxed text-slate-600">
                        {product.productKeyFeatures}
                      </p>
                    </div>
                  )}
                  {product.productSpecifications && (
                    <div className="flex flex-col gap-2">
                      <h3 className="text-lg font-bold text-slate-800">Specifications</h3>
                      <p className="text-base leading-relaxed text-slate-600">
                        {product.productSpecifications}
                      </p>
                    </div>
                  )}
                  {product.sizes && product.sizes.length > 0 && (
                    <div className="flex flex-col gap-2">
                      <h3 className="text-lg font-bold text-slate-800">Size Variants</h3>
                      <div className="flex flex-wrap gap-2">
                        {product.sizes.map((v) => (
                          <span
                            key={v.size}
                            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700"
                          >
                            {v.size} · {v.stock} in stock
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <>
                  <hr className="border-slate-100" />
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className={fieldLabel}>Price ($)</label>
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        className={`${fieldInput} ${errors.price ? "border-rose-300" : ""}`}
                      />
                      {errors.price && <p className="mt-1 text-xs text-rose-500">{errors.price}</p>}
                    </div>
                    <div>
                      <label className={fieldLabel}>Inventory / Stock</label>
                      <input
                        type="number"
                        min="0"
                        value={inventory}
                        onChange={(e) => setInventory(e.target.value)}
                        className={`${fieldInput} ${errors.inventory ? "border-rose-300" : ""}`}
                      />
                      {errors.inventory && <p className="mt-1 text-xs text-rose-500">{errors.inventory}</p>}
                    </div>
                    <div>
                      <label className={fieldLabel}>Stock Status</label>
                      <select
                        value={stockStatus}
                        onChange={(e) => setStockStatus(e.target.value as StockStatus)}
                        className={`${fieldInput} bg-white`}
                      >
                        {STOCK_STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className={fieldLabel}>Status</label>
                      <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value as ProductStatus)}
                        className={`${fieldInput} bg-white`}
                      >
                        {PRODUCT_STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className={fieldLabel}>Description</label>
                    <textarea
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      rows={4}
                      className={fieldInput}
                    />
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
