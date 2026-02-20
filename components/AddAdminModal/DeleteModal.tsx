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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">

      <div className="bg-white w-[420px] rounded-xl p-6 shadow-xl">

        {/* title */}
        <h2 className="text-lg font-semibold mb-1">Delete Admin</h2>
        <p className="text-sm text-gray-500 mb-4">
          Are you sure you want to delete this admin?
        </p>

        {/* user card */}
        <div className="border border-[#A3CBFF] rounded-lg p-3 flex items-center gap-3 mb-6">
          <Image
            src={user.avatar}
            alt={user.name}
            width={40}
            height={40}
            className="rounded-full"
          />

          <div>
            <p className="text-sm font-semibold">{user.name}</p>
            <p className="text-xs text-gray-500">{user.email}</p>
          </div>
        </div>

        {/* buttons */}
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-[#B8C4D4] rounded-lg text-sm"
          >
            Cancel
          </button>

          <button
            onClick={() => onDelete(user.id)}
            className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm"
          >
            Delete Admin
          </button>
        </div>
      </div>
    </div>
  );
}
