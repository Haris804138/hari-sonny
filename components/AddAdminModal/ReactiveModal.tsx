"use client";

import Image from "next/image";
import type { AdminUser } from "./EditModal";

interface Props {
  open: boolean;
  onClose: () => void;
  user: AdminUser | null;
  onReactivate: () => void;
}

export default function ReactivateModal({ open, onClose, user, onReactivate }: Props) {
  if (!open || !user) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-xl w-[420px] p-6 shadow-xl">

        <h2 className="text-[18px] font-semibold mb-1">
          Reactivate Admin?
        </h2>

        <p className="text-sm text-gray-500 mb-4">
          Are you sure you want to reactivate this admin?
        </p>

        {/* user */}
        <div className="border border-blue-200 rounded-lg p-3 flex items-center gap-3 mb-4">
          <Image src={user.avatar} alt={user.name} width={36} height={36} className="rounded-full"/>
          <div>
            <p className="text-sm font-semibold">{user.name}</p>
            <p className="text-xs text-gray-500">{user.email}</p>
          </div>
        </div>

        {/* info */}
        <p className="text-xs text-[#3C87E9] mb-6">
          An email notification will be sent informing the user that their account has been reactivated.
        </p>

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded-lg text-sm"
          >
            Back
          </button>

          <button
            onClick={() => onReactivate()}
            className="bg-[#3C87E9] text-white px-5 py-2 rounded-lg text-sm"
          >
            Reactivate Admin
          </button>
        </div>
      </div>
    </div>
  );
}
