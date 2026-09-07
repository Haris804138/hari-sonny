"use client";

import { useRef, useState } from "react";
import { X, UploadCloud, FileText, CheckCircle2, AlertTriangle, Download } from "lucide-react";
import {
  useProductsStore,
  deriveStockStatus,
  type NewProductInput,
  type StockStatus,
} from "@/lib/productsStore";
import { useToast } from "@/components/ui/Toast";
import { getUser, productsApi } from "@/lib/api";

type Props = {
  setOpenBulkModal: (v: boolean) => void;
};

type ParsedRow = {
  input: NewProductInput | null;
  raw: Record<string, string>;
  errors: string[];
};

const SAMPLE_CSV = `productName,price,inventory,category,description,status
Bamboo Cutting Board,29.99,45,Home,Eco-friendly kitchen board,In Stock
Wireless Earbuds,79.5,8,Electronics,True wireless with charging case,Low Stock`;

function pick(row: Record<string, string>, keys: string[]): string {
  for (const k of keys) {
    if (row[k] !== undefined && row[k] !== "") return row[k];
  }
  return "";
}

function normalizeStatus(value: string, inventory: number): StockStatus {
  const v = value.toLowerCase();
  if (v.includes("out")) return "Out of Stock";
  if (v.includes("low")) return "Low Stock";
  if (v.includes("in")) return "In Stock";
  return deriveStockStatus(inventory);
}

function rowToInput(raw: Record<string, string>): ParsedRow {
  const errors: string[] = [];
  const name = pick(raw, ["productname", "name", "product_name", "product name"]);
  const priceStr = pick(raw, ["price", "productprice"]);
  const invStr = pick(raw, ["inventory", "stock", "inventorycount", "quantity"]);
  const category = pick(raw, ["category"]);
  const description = pick(raw, ["description", "productdescription"]);
  const statusStr = pick(raw, ["status", "stockstatus"]);

  if (!name) errors.push("missing name");
  const price = Number(priceStr);
  if (!priceStr || Number.isNaN(price)) errors.push("invalid price");
  else if (price < 0) errors.push("price cannot be negative");
  else if (price === 0) errors.push("price must be greater than 0");
  const inventory = Number(invStr);
  if (invStr === "" || Number.isNaN(inventory)) errors.push("invalid inventory");
  else if (inventory < 0) errors.push("inventory cannot be negative");

  const input: NewProductInput | null =
    errors.length === 0
      ? {
          productName: name,
          productPrice: price,
          inventoryCount: inventory,
          category: category || "Uncategorized",
          productDescription: description,
          stockStatus: normalizeStatus(statusStr, inventory),
          status: "Active",
        }
      : null;

  return { input, raw, errors };
}

function parseCSV(text: string): ParsedRow[] {
  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length < 2) return [];
  const headers = lines[0].split(",").map((h) => h.trim().toLowerCase());
  return lines.slice(1).map((line) => {
    const cells = line.split(",").map((c) => c.trim());
    const raw: Record<string, string> = {};
    headers.forEach((h, i) => (raw[h] = cells[i] ?? ""));
    return rowToInput(raw);
  });
}

function parseJSON(text: string): ParsedRow[] {
  const data = JSON.parse(text);
  const arr = Array.isArray(data) ? data : [data];
  return arr.map((item: Record<string, unknown>) => {
    const raw: Record<string, string> = {};
    Object.entries(item).forEach(([k, v]) => {
      raw[k.toLowerCase()] = v == null ? "" : String(v);
    });
    return rowToInput(raw);
  });
}

export default function BulkUploadProduct({ setOpenBulkModal }: Props) {
  const hydrate = useProductsStore((s) => s.hydrate);
  const toast = useToast();
  const fileRef = useRef<HTMLInputElement>(null);

  const [fileName, setFileName] = useState("");
  const [rows, setRows] = useState<ParsedRow[]>([]);
  const [parseError, setParseError] = useState("");

  const validRows = rows.filter((r) => r.input);
  const invalidRows = rows.filter((r) => !r.input);

  const handleFile = async (file: File | null) => {
    if (!file) return;
    setParseError("");
    setRows([]);
    setFileName(file.name);

    const isJson = file.name.toLowerCase().endsWith(".json") || file.type.includes("json");
    const isCsv = file.name.toLowerCase().endsWith(".csv") || file.type.includes("csv");
    if (!isJson && !isCsv) {
      setParseError("Unsupported file type. Please upload a CSV or JSON file.");
      return;
    }

    try {
      const text = await file.text();
      const parsed = isJson ? parseJSON(text) : parseCSV(text);
      if (parsed.length === 0) {
        setParseError("No rows found in the file.");
        return;
      }
      setRows(parsed);
    } catch {
      setParseError("Could not parse the file. Please check the format.");
    }
  };

  const handleImport = async () => {
    if (validRows.length === 0) {
      toast.error("No valid rows to import");
      return;
    }
    const userName = getUser()?.userName;
    if (!userName) {
      toast.error("Your session has expired. Please sign in again.");
      return;
    }
    try {
      await Promise.all(validRows.map(({ input }) => {
        const product = input as NewProductInput;
        return productsApi.create({
          productName: product.productName,
          inventoryCount: product.inventoryCount,
          productDescription: product.productDescription ?? "",
          productSpecifications: product.productSpecifications ?? "",
          productPrice: product.productPrice,
          productImages: product.productImages ?? "",
          productKeyFeatures: product.productKeyFeatures ?? "",
        }, { categoryName: product.category ?? "Uncategorized", subCategoryName: product.category ?? "Uncategorized", userName });
      }));
      await hydrate();
      const count = validRows.length;
      toast.success(`Bulk upload complete — ${count} product${count === 1 ? "" : "s"} added`);
      setOpenBulkModal(false);
    } catch {
      toast.error("Bulk upload failed. No products were added.");
    }
  };

  const downloadSample = () => {
    const blob = new Blob([SAMPLE_CSV], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sample-products.csv";
    a.click();
    URL.revokeObjectURL(url);
    toast.info("Sample template downloaded");
  };

  return (
    <div className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
      <div className="animate-pop-in w-full max-w-2xl rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Bulk Upload</h2>
            <p className="text-sm text-slate-500">Import products from a CSV or JSON file.</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={downloadSample}
              className="press flex items-center gap-2 rounded-lg border-2 border-blue-500 px-4 py-2 text-sm font-medium text-blue-600 transition-colors hover:bg-blue-50"
            >
              <Download size={16} /> Sample CSV
            </button>
            <button
              onClick={() => setOpenBulkModal(false)}
              className="press flex h-10 w-10 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
              aria-label="Close"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Upload zone */}
        <input
          ref={fileRef}
          type="file"
          accept=".csv,.json,text/csv,application/json"
          className="hidden"
          onChange={(e) => {
            handleFile(e.target.files?.[0] ?? null);
            e.target.value = "";
          }}
        />
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="flex h-36 w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 text-slate-400 transition-colors hover:border-blue-400 hover:bg-blue-50/40 hover:text-blue-500"
        >
          <UploadCloud size={30} />
          <span className="text-sm font-medium">
            {fileName ? "Choose a different file" : "Click to upload CSV or JSON"}
          </span>
          <span className="text-xs">Supported: .csv, .json</span>
        </button>

        {fileName && (
          <div className="mt-3 flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600">
            <FileText size={16} className="text-blue-500" />
            <span className="font-medium">{fileName}</span>
          </div>
        )}

        {parseError && (
          <div className="mt-3 flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-600">
            <AlertTriangle size={16} /> {parseError}
          </div>
        )}

        {/* Parse summary */}
        {rows.length > 0 && (
          <div className="mt-4">
            <div className="mb-2 flex items-center gap-4 text-sm">
              <span className="flex items-center gap-1.5 font-medium text-emerald-600">
                <CheckCircle2 size={15} /> {validRows.length} valid
              </span>
              {invalidRows.length > 0 && (
                <span className="flex items-center gap-1.5 font-medium text-rose-600">
                  <AlertTriangle size={15} /> {invalidRows.length} skipped
                </span>
              )}
            </div>
            <div className="max-h-44 space-y-1.5 overflow-y-auto rounded-lg border border-slate-100 p-2">
              {rows.map((row, i) => (
                <div
                  key={i}
                  className={`flex items-center justify-between rounded-md px-3 py-1.5 text-sm ${
                    row.input ? "bg-emerald-50/60" : "bg-rose-50/60"
                  }`}
                >
                  <span className="truncate font-medium text-slate-700">
                    {pick(row.raw, ["productname", "name", "product_name"]) || "(no name)"}
                  </span>
                  <span className={row.input ? "text-xs text-emerald-600" : "text-xs text-rose-500"}>
                    {row.input ? "Ready" : row.errors.join(", ")}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-6 flex justify-end gap-3 border-t border-slate-100 pt-5">
          <button
            onClick={() => setOpenBulkModal(false)}
            className="press rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            onClick={handleImport}
            disabled={validRows.length === 0}
            className="press rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.5)] transition-all hover:shadow-[0_10px_26px_-6px_rgba(37,99,235,0.65)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Import {validRows.length > 0 ? `${validRows.length} ` : ""}Product{validRows.length === 1 ? "" : "s"}
          </button>
        </div>
      </div>
    </div>
  );
}
