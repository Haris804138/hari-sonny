"use client";

type Props = {
  setOpenBulkModal: (v: boolean) => void;
};

export default function BulkUploadProduct({ setOpenBulkModal }: Props) {
  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <div className="bg-white w-200 rounded-xl p-8">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-xl font-semibold text-[#161A21]">Bulk Upload</h2>

          <button className="border-2 border-blue-500 text-blue-600 px-6 py-3 rounded-lg text-sm font-medium hover:bg-blue-50 ">
            Download Sample Template
          </button>
        </div>

        {/* Upload Section */}
        <div className="mb-4">
          <h3 className="text-sm font-semibold mb-1 text-[#161A21]">Upload Files</h3>

          <div className="flex justify-between text-xs text-gray-400 mb-3">
            <span>Supported files (CSV or XLSX ONLY)</span>
            <span>Max 1000 products/upload</span>
          </div>

          {/* Drag Drop Area */}
          <div className="border border-gray-300 rounded-xl h-40 bg-gray-100 flex items-center justify-center">
            <span className="text-gray-400 text-sm">
              Drag & Drop CSV / XLSX File
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-1 bg-gray-200 rounded mb-6">
          <div className="h-1 bg-green-500 w-1/3 rounded"></div>
        </div>

        {/* Footer Buttons */}
        <div className="flex justify-center gap-6">

          <button
            onClick={() => setOpenBulkModal(false)}
            className="border px-8 py-3 rounded-lg text-sm min-w-40  text-gray-700 hover:bg-gray-50"
          >
            Save as Draft
          </button>

          <button className="bg-blue-600 text-white px-10 py-3 min-w-40 rounded-lg text-sm font-medium">
            Add
          </button>

        </div>

      </div>

    </div>
  );
}