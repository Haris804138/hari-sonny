import Image from "next/image";
import type { AdminUser } from "./EditModal";
import { Info } from "lucide-react";

interface Props {
  open: boolean;
  onClose: () => void;
  user: AdminUser | null;
  onReactivate: () => void;
}

export default function ReactivateModal({ open, onClose, user, onReactivate }: Props) {
  if (!open || !user) return null;

  return (
    <div className="animate-fade-in fixed inset-0 z-60 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
      <div className="animate-pop-in relative w-110 max-w-full rounded-2xl bg-white p-6 shadow-2xl">
        <h2 className="text-[20px] font-bold text-[#161A21] mb-1">
          Reactivate Admin?
        </h2>

        <p className="text-[13px] text-gray-500 mb-5">
          Are you sure you want to reactivate this admin?
        </p>

        {/* user card */}
        <div className="border border-gray-200 rounded-lg p-3 flex items-center gap-3 mb-4">
          <Image
            src={user.avatar}
            alt={user.name}
            width={40}
            height={40}
            className="rounded-full object-cover"
          />
          <div>
            <p className="text-sm font-bold text-[#161A21]">{user.name}</p>
            <p className="text-xs text-gray-500">{user.email}</p>
          </div>
        </div>

        {/* info alert */}
        <div className="flex gap-2.5 bg-[#EAF3FF] border-l-4 border-[#3C87E9] rounded-r-lg p-3.5 mb-6">
          <Info className="w-5 h-5 text-[#3C87E9] shrink-0 mt-0.5" />
          <p className="text-[12px] leading-relaxed text-[#3C87E9] font-medium">
            An email notification will be sent to the user informing them that their account has been reactivated.
          </p>
        </div>

        {/* buttons */}
        <div className="flex justify-end gap-3 mt-6 border-t border-gray-100 pt-4">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-[#B8C4D4] rounded-lg text-sm text-[#161A21] hover:bg-gray-50 transition"
          >
            Back
          </button>

          <button
            onClick={() => onReactivate()}
            className="bg-[#3C87E9] text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-blue-600 transition"
          >
            Reactivate Admin
          </button>
        </div>
      </div>
    </div>
  );
}
