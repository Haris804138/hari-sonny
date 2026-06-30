"use client";

import { useEffect, useState, useTransition } from "react";
import Image from "next/image";
import ReactivateModal from "./ReactiveModal";

type Status = "Active" | "Suspended" | "Deactivated";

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
  status?: Status;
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

  const [showReactivate, setShowReactivate] = useState(false);
  const [, startTransition] = useTransition();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
  }, [open]);

  useEffect(() => {
    if (user) {
      startTransition(() => {
        setRole(user.role);
        setPermissions(user.permissions);
      });
    }
  }, [user, startTransition]);

  if (!open || !user) return null;

  const isSuspended = user.status === "Suspended";

  const toggle = (key: keyof Permissions) => {
    if (isSuspended) return;
    setPermissions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    onSave({ ...user, role, permissions });
    onClose();
  };

  const handleReactivate = () => {
    onSave({
      ...user,
      status: "Active",
      role,
      permissions,
    });
    setShowReactivate(false);
    onClose();
  };

  return (
    <>
      {/* ================= EDIT MODAL ================= */}
      {!showReactivate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white w-[440px] rounded-xl p-6 shadow-xl">

            <h2 className="text-lg font-semibold mb-1">Edit Admin</h2>
            <p className="text-sm text-gray-500 mb-4">
              Update admin details and permissions.
            </p>

            {/* user */}
            <div className="border border-[#A3CBFF] rounded-lg p-3 flex items-center gap-3 mb-4">
              <Image src={user.avatar} alt={user.name} width={40} height={40} className="rounded-full"/>
              <div>
                <p className="font-semibold text-sm flex items-center">
                  {user.name}
                  {isSuspended && (
                    <span className="ml-2 bg-[#fff3de] text-[#cc8b35] px-2 py-0.5 rounded-full text-xs">
                      Suspended
                    </span>
                  )}
                </p>
                <p className="text-xs text-gray-500">{user.email}</p>
              </div>
            </div>

            {/* role */}
            <label className="text-sm font-semibold">Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              disabled={isSuspended}
              className="w-full border border-[#A3CBFF] rounded-lg px-3 py-2 mt-1 mb-3"
            >
              <option>Editor</option>
              <option>Admin</option>
              <option>Viewer</option>
              <option>Super Admin</option>
            </select>

            {/* permissions */}
            <div className="border border-[#A3CBFF] rounded-lg p-4 mb-4">
              <div className="flex flex-wrap gap-2">
                <Check label="Active" checked={permissions.active} onClick={() => toggle("active")} disabled={isSuspended}/>
                <Check label="View Reports" checked={permissions.reports} onClick={() => toggle("reports")} disabled={isSuspended}/>
                <Check label="Edit Products" checked={permissions.edit} onClick={() => toggle("edit")} disabled={isSuspended}/>
                <Check label="Process orders" checked={permissions.orders} onClick={() => toggle("orders")} disabled={isSuspended}/>
              </div>

              {isSuspended && (
                <p className="text-xs text-gray-500 mt-3">
                  This admin is suspended. Reactivate to edit permissions.
                </p>
              )}
            </div>

            {/* buttons */}
            <div className="flex justify-end gap-3 mt-4">
              <button
                onClick={onClose}
                className="px-4 py-2 border border-[#B8C4D4] rounded-lg text-sm"
              >
                Cancel
              </button>

              {isSuspended ? (
                <button
                  onClick={() => setShowReactivate(true)}
                  className="bg-[#3C87E9] text-white px-5 py-2 rounded-lg text-sm"
                >
                  Reactivate Admin
                </button>
              ) : (
                <button
                  onClick={handleSave}
                  className="bg-[#3C87E9] text-white px-5 py-2 rounded-lg text-sm"
                >
                  Save Changes
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ================= CONFIRM MODAL ================= */}
      {showReactivate && (
        <ReactivateModal
          open={showReactivate}
          user={user}
          onClose={() => setShowReactivate(false)}
          onReactivate={handleReactivate}
        />
      )}
    </>
  );
}

function Check({
  label,
  checked,
  onClick,
  disabled = false,
}: {
  label: string;
  checked: boolean;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <div
      onClick={disabled ? undefined : onClick}
      className={`flex items-center gap-2 px-3 py-1 rounded-lg cursor-pointer ${
        disabled ? "bg-gray-100 opacity-50" : "bg-[#d8e6f7]"
      }`}
    >
      <span className="text-sm">{label}</span>

      <div className="w-4 h-4 border rounded bg-white flex items-center justify-center">
        {checked && <div className="w-2 h-2 bg-blue-500"></div>}
      </div>
    </div>
  );
}
