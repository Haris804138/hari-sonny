"use client";

import { useState, useEffect } from "react";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function FilterPanel({ open, onClose }: Props) {
  const [roles, setRoles] = useState<string[]>([]);
  const [status, setStatus] = useState<string[]>([]);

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

  const active = roles.length > 0 || status.length > 0;

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
  }, [open]);

  if (!open) return null;

  return (
    <>
      {/* overlay */}
      <div onClick={onClose} className="fixed inset-0 bg-black/20 z-40" />

      {/* panel */}
      <div className="fixed right-6 top-20 z-50">

        <div className="bg-white w-[302px] rounded-2xl p-6 shadow-[0px_2px_6px_2px_rgba(0,0,0,0.25)] flex flex-col gap-6">

          {/* ROLE */}
          <div className="flex flex-col gap-4 w-full">
            <p className="text-[16px] font-semibold text-[#697586]">Role</p>

            <div className="flex flex-col gap-3">
              {["Super Admin", "Admin", "Editor", "Viewer"].map((r) => (
                <div
                  key={r}
                  onClick={() => toggleRole(r)}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <div className="w-6 h-6 border border-[#9ba4b1] rounded flex items-center justify-center">
                    {roles.includes(r) && (
                      <div className="w-3 h-3 bg-[#3C87E9]" />
                    )}
                  </div>

                  <span className="text-[14px] text-[#000c14]">{r}</span>
                </div>
              ))}
            </div>
          </div>

          {/* STATUS */}
          <div className="flex flex-col gap-4 w-full border-b pb-6">
            <p className="text-[16px] font-semibold text-[#697586]">Status</p>

            <div className="flex flex-col gap-3">
              {["Active", "Suspended", "Deactivated"].map((s) => (
                <div
                  key={s}
                  onClick={() => toggleStatus(s)}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <div className="w-6 h-6 border border-[#9ba4b1] rounded flex items-center justify-center">
                    {status.includes(s) && (
                      <div className="w-3 h-3 bg-[#3C87E9]" />
                    )}
                  </div>

                  <span className="text-[14px] text-[#000c14]">{s}</span>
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
              }}
              className="text-[14px] text-[#33373b]"
            >
              Reset
            </button>

            <button
              disabled={!active}
              className={`px-5 h-[48px] rounded-lg text-white text-[16px] transition
                ${
                  active
                    ? "bg-[#3C87E9] opacity-100"
                    : "bg-[#3C87E9] opacity-20 cursor-not-allowed"
                }`}
            >
              Apply Filters
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
