"use client";

import Image from "next/image";

export interface DeleteUser {
  id: number;
  name: string;
  email: string;
  avatar: string;
}

interface Props {
  open: boolean;
  user: DeleteUser | null;
  onClose: () => void;
  onDelete: (id: number) => void;
}

export default function DeleteModal({ open, user, onClose, onDelete }: Props) {
  if (!open || !user) return null;

  return (
    <div className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
      <div className="animate-pop-in relative w-110 max-w-full rounded-2xl bg-white p-6 shadow-2xl">
        {/* title */}
        <h2 className="text-[20px] font-bold text-[#161A21] mb-1">Delete Admin</h2>
        <p className="text-[13px] text-gray-500 mb-5">
          Are you sure you want to delete this admin?
        </p>

        {/* user card */}
        <div className="border border-gray-200 rounded-lg p-3 flex items-center gap-3 mb-6">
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

        {/* buttons */}
        <div className="flex justify-end gap-3 mt-6 border-t border-gray-100 pt-4">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-[#B8C4D4] rounded-lg text-sm text-[#161A21] hover:bg-gray-50 transition"
          >
            Cancel
          </button>

          <button
            onClick={() => onDelete(user.id)}
            className="bg-[#D92D20] text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-red-700 transition"
          >
            Delete Admin
          </button>
        </div>
      </div>
    </div>
  );
}
