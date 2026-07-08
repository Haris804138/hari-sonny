"use client";

import { useState, useEffect } from "react";

interface Props {
  open: boolean;
  onClose: () => void;
  selectedRoles: string[];
  selectedStatus: string[];
  onApplyFilters: (roles: string[], status: string[]) => void;
}

export default function FilterPanel({
  open,
  onClose,
  selectedRoles,
  selectedStatus,
  onApplyFilters,
}: Props) {
  const [roles, setRoles] = useState<string[]>(selectedRoles);
  const [status, setStatus] = useState<string[]>(selectedStatus);

  const toggleRole = (r: string) => {
    setRoles((prev) =>
      prev.includes(r) ? prev.filter((x) => x !== r) : [...prev, r]
    );
  };

  const toggleStatus = (s: string) => {
    setStatus((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    );
  };

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
  }, [open]);

  useEffect(() => {
    if (open) {
      setRoles(selectedRoles);
      setStatus(selectedStatus);
    }
  }, [open, selectedRoles, selectedStatus]);

  if (!open) return null;

  return (
    <>
      {/* overlay */}
      <div onClick={onClose} className="fixed inset-0 bg-black/20 z-40" />

      {/* panel */}
      <div className="fixed top-36.5 right-23 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
        <div className="bg-white w-75.5 rounded-2xl p-6 shadow-[0px_8px_32px_rgba(15,23,42,0.12)] flex flex-col gap-6">
          {/* ROLE */}
          <div className="flex flex-col gap-3 w-full">
            <p className="text-[12px] font-bold uppercase tracking-[0.5px] text-[#697586]">
              Role
            </p>

            <div className="flex flex-col gap-3">
              {["Super Admin", "Admin", "Editor", "Viewer"].map((r) => (
                <div
                  key={r}
                  onClick={() => toggleRole(r)}
                  className="flex items-center gap-3 cursor-pointer select-none group"
                >
                  <div
                    className={`w-5 h-5 rounded border flex items-center justify-center transition-all bg-white ${
                      roles.includes(r)
                        ? "bg-[#3C87E9] border-[#3C87E9]"
                        : "border-[#D0D5DD] group-hover:border-gray-400"
                    }`}
                  >
                    {roles.includes(r) && (
                      <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                        <path
                          d="M10 3L4.5 8.5L2 6"
                          stroke="white"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </div>

                  <span className="text-[14px] text-[#161A21] font-medium">{r}</span>
                </div>
              ))}
            </div>
          </div>

          {/* STATUS */}
          <div className="flex flex-col gap-3 w-full border-b pb-6 border-gray-100">
            <p className="text-[12px] font-bold uppercase tracking-[0.5px] text-[#697586]">
              Status
            </p>

            <div className="flex flex-col gap-3">
              {["Active", "Suspended", "Deactivated"].map((s) => (
                <div
                  key={s}
                  onClick={() => toggleStatus(s)}
                  className="flex items-center gap-3 cursor-pointer select-none group"
                >
                  <div
                    className={`w-5 h-5 rounded border flex items-center justify-center transition-all bg-white ${
                      status.includes(s)
                        ? "bg-[#3C87E9] border-[#3C87E9]"
                        : "border-[#D0D5DD] group-hover:border-gray-400"
                    }`}
                  >
                    {status.includes(s) && (
                      <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                        <path
                          d="M10 3L4.5 8.5L2 6"
                          stroke="white"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </div>

                  <span className="text-[14px] text-[#161A21] font-medium">{s}</span>
                </div>
              ))}
            </div>
          </div>

          {/* buttons */}
          <div className="flex items-center justify-between w-full">
            <button
              onClick={() => {
                setRoles([]);
                setStatus([]);
                onApplyFilters([], []);
                onClose();
              }}
              className="text-[14px] text-[#697586] hover:text-[#161A21] font-semibold transition"
            >
              Reset
            </button>

            <button
              onClick={() => {
                onApplyFilters(roles, status);
                onClose();
              }}
              className="px-5 h-10 rounded-lg bg-[#3C87E9] text-white text-sm font-semibold hover:bg-blue-600 transition"
            >
              Apply Filters
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
