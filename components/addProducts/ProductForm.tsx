"use client";

import { useRef, useState } from "react";
import { X, Upload, ImagePlus, Trash2, Check } from "lucide-react";
import {
  CATEGORIES,
  SIZE_OPTIONS,
  type NewProductInput,
  type StockStatus,
} from "@/lib/productsStore";

type Props = {
  title: string;
  submitLabel: string;
  onClose: () => void;
  onSubmit: (input: NewProductInput) => void;
};

type Errors = Partial<
  Record<
    "productName" | "category" | "price" | "inventory" | "stockStatus" | "description" | "images",
    string
  >
>;

const STOCK_STATUSES: StockStatus[] = ["In Stock", "Low Stock", "Out of Stock"];

function RequiredMark() {
  return <span className="text-rose-500"> *</span>;
}

export default function ProductForm({ title, submitLabel, onClose, onSubmit }: Props) {
  const fileRef = useRef<HTMLInputElement>(null);

  const [productName, setProductName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [inventory, setInventory] = useState("");
  const [stockStatus, setStockStatus] = useState<StockStatus | "">("");
  const [description, setDescription] = useState("");
  const [keyFeatures, setKeyFeatures] = useState("");
  const [specifications, setSpecifications] = useState("");
  const [sku, setSku] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [sizes, setSizes] = useState<Record<string, number>>({});
  const [errors, setErrors] = useState<Errors>({});

  const clearError = (key: keyof Errors) =>
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    Array.from(files).forEach((file) => {
      if (!file.type.startsWith("image/")) return;
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setImages((prev) => [...prev, reader.result as string]);
          clearError("images");
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const toggleSize = (size: string) => {
    setSizes((prev) => {
      const next = { ...prev };
      if (size in next) delete next[size];
      else next[size] = 0;
      return next;
    });
  };

  const setSizeStock = (size: string, value: number) =>
    setSizes((prev) => ({ ...prev, [size]: Math.max(0, value) }));

  const validate = (): Errors => {
    const next: Errors = {};
    if (!productName.trim()) next.productName = "Product name is required";
    if (!category) next.category = "Please select a category";
    const priceValue = Number(price);
    if (!price.trim() || Number.isNaN(priceValue)) {
      next.price = "Enter a valid price";
    } else if (priceValue < 0) {
      next.price = "Price cannot be negative";
    } else if (priceValue === 0) {
      next.price = "Price must be greater than 0";
    }
    const inventoryValue = Number(inventory);
    if (inventory.trim() === "" || Number.isNaN(inventoryValue)) {
      next.inventory = "Enter a valid stock quantity";
    } else if (inventoryValue < 0) {
      next.inventory = "Stock cannot be negative";
    }
    if (!stockStatus) next.stockStatus = "Select a status";
    if (!description.trim()) next.description = "Description is required";
    if (images.length === 0) next.images = "Upload at least one image";
    return next;
  };

  const handleSubmit = () => {
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const sizeVariants = Object.entries(sizes).map(([size, stock]) => ({ size, stock }));

    onSubmit({
      productName: productName.trim(),
      productPrice: Number(price),
      inventoryCount: Number(inventory),
      productDescription: description.trim(),
      productKeyFeatures: keyFeatures.trim(),
      productSpecifications: [
        specifications.trim(),
        sku.trim() ? `SKU: ${sku.trim()}` : "",
        sizeVariants.length ? `Sizes: ${sizeVariants.map((v) => `${v.size}(${v.stock})`).join(", ")}` : "",
      ]
        .filter(Boolean)
        .join(" • "),
      productImages: images.join(","),
      category,
      stockStatus: stockStatus as StockStatus,
      status: "Active",
      sizes: sizeVariants,
    });
  };

  const inputClass = (hasError?: string) =>
    `w-full rounded-lg border px-3 py-2.5 text-sm outline-none transition-colors placeholder:text-slate-400 focus:ring-2 focus:ring-blue-100 ${
      hasError ? "border-rose-300 focus:border-rose-400" : "border-slate-200 focus:border-blue-400"
    }`;

  const labelClass = "mb-1.5 block text-sm font-semibold text-[#161A21]";

  return (
    <div className="animate-fade-in fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-900/50 py-10 backdrop-blur-sm">
      <div className="animate-pop-in w-full max-w-3xl rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
            <p className="text-sm text-slate-500">
              Fields marked <span className="text-rose-500">*</span> are required.
            </p>
          </div>
          <button
            onClick={onClose}
            className="press flex h-10 w-10 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <div className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            {/* Product Name */}
            <div>
              <label className={labelClass}>
                Product Name<RequiredMark />
              </label>
              <input
                value={productName}
                onChange={(e) => {
                  setProductName(e.target.value);
                  clearError("productName");
                }}
                placeholder="Enter product name"
                className={inputClass(errors.productName)}
              />
              {errors.productName && <p className="mt-1 text-xs text-rose-500">{errors.productName}</p>}
            </div>

            {/* Category */}
            <div>
              <label className={labelClass}>
                Category<RequiredMark />
              </label>
              <select
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value);
                  clearError("category");
                }}
                className={`${inputClass(errors.category)} bg-white`}
              >
                <option value="">Select a category</option>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              {errors.category && <p className="mt-1 text-xs text-rose-500">{errors.category}</p>}
            </div>

            {/* Price */}
            <div>
              <label className={labelClass}>
                Price ($)<RequiredMark />
              </label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={price}
                onChange={(e) => {
                  setPrice(e.target.value);
                  clearError("price");
                }}
                placeholder="0.00"
                className={inputClass(errors.price)}
              />
              {errors.price && <p className="mt-1 text-xs text-rose-500">{errors.price}</p>}
            </div>

            {/* Inventory */}
            <div>
              <label className={labelClass}>
                Inventory / Stock<RequiredMark />
              </label>
              <input
                type="number"
                min="0"
                value={inventory}
                onChange={(e) => {
                  setInventory(e.target.value);
                  clearError("inventory");
                }}
                placeholder="Number of pieces"
                className={inputClass(errors.inventory)}
              />
              {errors.inventory && <p className="mt-1 text-xs text-rose-500">{errors.inventory}</p>}
            </div>

            {/* Status */}
            <div>
              <label className={labelClass}>
                Status<RequiredMark />
              </label>
              <select
                value={stockStatus}
                onChange={(e) => {
                  setStockStatus(e.target.value as StockStatus);
                  clearError("stockStatus");
                }}
                className={`${inputClass(errors.stockStatus)} bg-white`}
              >
                <option value="">Select status</option>
                {STOCK_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              {errors.stockStatus && <p className="mt-1 text-xs text-rose-500">{errors.stockStatus}</p>}
            </div>

            {/* SKU (optional) */}
            <div>
              <label className={labelClass}>SKU</label>
              <input
                value={sku}
                onChange={(e) => setSku(e.target.value)}
                placeholder="Optional SKU"
                className={inputClass()}
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className={labelClass}>
              Description<RequiredMark />
            </label>
            <textarea
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                clearError("description");
              }}
              rows={3}
              placeholder="Describe the product"
              className={inputClass(errors.description)}
            />
            {errors.description && <p className="mt-1 text-xs text-rose-500">{errors.description}</p>}
          </div>

          {/* Key features (optional) */}
          <div>
            <label className={labelClass}>Key Features</label>
            <input
              value={keyFeatures}
              onChange={(e) => setKeyFeatures(e.target.value)}
              placeholder="Comma-separated highlights (optional)"
              className={inputClass()}
            />
          </div>

          {/* Size variants */}
          <div>
            <label className={labelClass}>Size Variants (optional)</label>
            <div className="flex flex-wrap gap-2">
              {SIZE_OPTIONS.map((size) => {
                const active = size in sizes;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => toggleSize(size)}
                    className={`press flex h-10 w-12 items-center justify-center rounded-lg border text-sm font-semibold transition-all ${
                      active
                        ? "border-blue-500 bg-blue-50 text-blue-600"
                        : "border-slate-200 bg-slate-50 text-slate-500 hover:border-blue-300"
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
            {Object.keys(sizes).length > 0 && (
              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                {Object.entries(sizes).map(([size, stock]) => (
                  <div
                    key={size}
                    className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2"
                  >
                    <span className="text-sm font-semibold text-slate-700">{size}</span>
                    <input
                      type="number"
                      min="0"
                      value={stock}
                      onChange={(e) => setSizeStock(size, Number(e.target.value))}
                      className="w-full rounded-md border border-slate-200 bg-white px-2 py-1 text-sm outline-none focus:border-blue-400"
                      placeholder="Stock"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Images */}
          <div>
            <label className={labelClass}>
              Product Images<RequiredMark />
            </label>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => {
                handleFiles(e.target.files);
                e.target.value = "";
              }}
            />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className={`flex h-32 w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed transition-colors ${
                errors.images
                  ? "border-rose-300 bg-rose-50/40 text-rose-500"
                  : "border-slate-300 bg-slate-50 text-slate-400 hover:border-blue-400 hover:bg-blue-50/40 hover:text-blue-500"
              }`}
            >
              <Upload size={26} />
              <span className="text-sm font-medium">Click to upload images</span>
              <span className="text-xs">PNG, JPG up to a few MB each</span>
            </button>
            {errors.images && <p className="mt-1 text-xs text-rose-500">{errors.images}</p>}

            {images.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-3">
                {images.map((src, i) => (
                  <div key={i} className="group relative h-20 w-20 overflow-hidden rounded-lg border border-slate-200">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src} alt={`preview ${i + 1}`} className="h-full w-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setImages((prev) => prev.filter((_, idx) => idx !== i))}
                      className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-md bg-white/90 text-rose-500 opacity-0 shadow transition-opacity group-hover:opacity-100"
                      aria-label="Remove image"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="flex h-20 w-20 flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed border-slate-300 text-slate-400 transition-colors hover:border-blue-400 hover:text-blue-500"
                >
                  <ImagePlus size={18} />
                  <span className="text-[10px]">Add</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 flex justify-end gap-3 border-t border-slate-100 pt-5">
          <button
            onClick={onClose}
            className="press rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-[#161A21] transition-colors hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="press flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.5)] transition-all hover:shadow-[0_10px_26px_-6px_rgba(37,99,235,0.65)]"
          >
            <Check size={16} />
            {submitLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
