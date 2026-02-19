"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

type Permissions = {
  active: boolean;
  reports: boolean;
  edit: boolean;
  orders: boolean;
};

export type AdminUser = {
  id: number;
  name: string;
  email: string;
  avatar: string;
  role: string;
  permissions: Permissions;
};

interface Props {
  open: boolean;
  onClose: () => void;
  user: AdminUser | null;
  onSave: (updated: AdminUser) => void;
}

export default function EditModal({ open, onClose, user, onSave }: Props) {
  const [role, setRole] = useState("Editor");
  const [permissions, setPermissions] = useState<Permissions>({
    active: true,
    reports: false,
    edit: false,
    orders: false,
  });

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
  }, [open]);

  useEffect(() => {
    if (user) {
      setRole(user.role);
      setPermissions(user.permissions);
    }
  }, [user]);

  if (!open || !user) return null;

  const toggle = (key: keyof Permissions) => {
    setPermissions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    onSave({ ...user, role, permissions });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">

      <div className="bg-white w-[440px] rounded-xl p-6 shadow-xl">

        <h2 className="text-lg font-semibold mb-1">Edit Admin</h2>
        <p className="text-sm text-gray-500 mb-4">
          Update admin details and permissions.
        </p>

        {/* user card */}
        <div className="border rounded-lg p-3 flex items-center gap-3 mb-4">
          <Image src={user.avatar} alt={user.name} width={40} height={40} className="rounded-full"/>
          <div>
            <p className="font-semibold text-sm">{user.name}</p>
            <p className="text-xs text-gray-500">{user.email}</p>
          </div>
        </div>

        {/* role */}
        <label className="text-sm font-semibold">Role</label>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full border rounded-lg px-3 py-2 mt-1 mb-3"
        >
          <option>Editor</option>
          <option>Manager</option>
          <option>Viewer</option>
        </select>

        {/* permissions */}
        <div className="border rounded-lg p-4 mb-4">
          <div className="flex flex-wrap gap-2">

            <Check label="Active" checked={permissions.active} onClick={() => toggle("active")} />
            <Check label="View Reports" checked={permissions.reports} onClick={() => toggle("reports")} />
            <Check label="Edit Products" checked={permissions.edit} onClick={() => toggle("edit")} />
            <Check label="Process orders" checked={permissions.orders} onClick={() => toggle("orders")} />

          </div>
        </div>

        <div className="flex justify-end gap-3 mt-4">
          <button onClick={onClose} className="px-4 py-2 border rounded-lg text-sm">
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="bg-[#3C87E9] text-white px-5 py-2 rounded-lg text-sm"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}

function Check({
  label,
  checked,
  onClick,
}: {
  label: string;
  checked: boolean;
  onClick: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className="flex items-center gap-2 bg-[#d8e6f7] px-3 py-1 rounded-lg cursor-pointer"
    >
      <span className="text-sm">{label}</span>

      <div className="w-4 h-4 border rounded bg-white flex items-center justify-center">
        {checked && <div className="w-2 h-2 bg-blue-500"></div>}
      </div>
    </div>
  );
}
