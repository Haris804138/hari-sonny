"use client";

import Image from "next/image";

interface Props {
  open: boolean;
  onClose: () => void;
  user: {
    id: number;
    name: string;
    email: string;
    avatar: string;
  } | null;
  onReactivate: (id: number) => void;
}

export default function ReactivateModal({
  open,
  onClose,
  user,
  onReactivate,
}: Props) {
  if (!open || !user) return null;

  const handleReactivate = () => {
    onReactivate(user.id);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40">
      
      {/* modal */}
      <div className="bg-white rounded-xl w-[420px] p-6 shadow-xl">

        {/* title */}
        <h2 className="text-[18px] font-semibold text-gray-900 mb-1">
          Reactivate Admin?
        </h2>
        <p className="text-[13px] text-gray-500 mb-4">
          Are you sure you want to reactivate this admin?
        </p>

        {/* user card */}
        <div className="border border-[#A3CBFF]/60 rounded-lg p-3 flex items-center gap-3 mb-4">
          <Image
            src={user.avatar}
            alt={user.name}
            width={36}
            height={36}
            className="rounded-full object-cover"
          />

          <div>
            <p className="text-sm font-semibold">{user.name}</p>
            <p className="text-xs text-gray-500">{user.email}</p>
          </div>
        </div>

        {/* info text */}
        <div className="flex gap-2 items-start mb-6">
          <svg width="26" height="22" fill="none">
            <circle cx="8" cy="8" r="7" stroke="#3C87E9" strokeWidth="2" />
            <path d="M8 5v3M8 11h.01" stroke="#3C87E9" strokeWidth="2" strokeLinecap="round"/>
          </svg>

          <p className="text-[12px] text-[#3C87E9]">
            An email notification will be sent to the user informing them that
            their account has been reactivated.
          </p>
        </div>

        {/* buttons */}
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded-lg text-sm"
          >
            Back
          </button>

          <button
            onClick={handleReactivate}
            className="bg-[#3C87E9] text-white px-5 py-2 rounded-lg text-sm font-medium"
          >
            Reactivate Admin
          </button>
        </div>
      </div>
    </div>
  );
}
