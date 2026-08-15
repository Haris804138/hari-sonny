"use client";

import { X } from "lucide-react";
import { useToast } from "@/components/ui/Toast";

type Props = {
  setOpenBulkModal: (v: boolean) => void;
};

export default function BulkUploadProduct({ setOpenBulkModal }: Props) {
  const toast = useToast();

  const handleAdd = () => {
    toast.success("Bulk upload started — products are being imported");
    setOpenBulkModal(false);
  };

  const handleDraft = () => {
    toast.info("Bulk upload saved as draft");
    setOpenBulkModal(false);
  };

  return (
    <div className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">

      <div className="animate-pop-in w-200 max-w-[95vw] rounded-2xl bg-white p-8 shadow-2xl">

        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-[#161A21]">Bulk Upload</h2>

          <div className="flex items-center gap-3">
            <button
              onClick={() => toast.info("Sample template downloaded")}
              className="press rounded-lg border-2 border-blue-500 px-6 py-3 text-sm font-medium text-blue-600 transition-colors hover:bg-blue-50"
            >
              Download Sample Template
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

        {/* Upload Section */}
        <div className="mb-4">
          <h3 className="mb-1 text-sm font-semibold text-[#161A21]">Upload Files</h3>

          <div className="mb-3 flex justify-between text-xs text-gray-400">
            <span>Supported files (CSV or XLSX ONLY)</span>
            <span>Max 1000 products/upload</span>
          </div>

          {/* Drag Drop Area */}
          <button
            onClick={() => toast.info("File picker opened")}
            className="flex h-40 w-full items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 text-sm text-slate-400 transition-colors hover:border-blue-400 hover:bg-blue-50/40 hover:text-blue-500"
          >
            Drag &amp; Drop CSV / XLSX File — or click to browse
          </button>
        </div>

        {/* Progress Bar */}
        <div className="mb-6 h-1.5 w-full rounded bg-slate-200">
          <div className="h-1.5 w-1/3 rounded bg-emerald-500 transition-all" />
        </div>

        {/* Footer Buttons */}
        <div className="flex justify-center gap-6">

          <button
            onClick={handleDraft}
            className="press min-w-40 rounded-lg border border-slate-300 px-8 py-3 text-sm text-gray-700 transition-colors hover:bg-slate-50"
          >
            Save as Draft
          </button>

          <button
            onClick={handleAdd}
            className="press min-w-40 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-10 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.5)] transition-all hover:shadow-[0_10px_26px_-6px_rgba(37,99,235,0.65)]"
          >
            Add
          </button>

        </div>

      </div>

    </div>
  );
}
