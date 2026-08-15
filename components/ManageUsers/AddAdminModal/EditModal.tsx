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
  userName: string;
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

  const isInactive = user.status === "Suspended" || user.status === "Deactivated";

  const toggle = (key: keyof Permissions) => {
    if (isInactive) return;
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
        <div className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
          <div className="animate-pop-in relative w-110 max-w-full rounded-2xl bg-white p-6 shadow-2xl">
            <h2 className="text-[20px] font-bold text-[#161A21] mb-1">Edit Admin</h2>
            <p className="text-[13px] text-gray-500 mb-5">
              Update admin details and permissions.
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
                <p className="font-bold text-sm text-[#161A21]">{user.name}</p>
                <p className="text-xs text-gray-500">{user.email}</p>
              </div>
            </div>

            {/* role label & status badge */}
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-1.5">
                <label className="text-sm font-semibold text-[#161A21]">Role</label>
                {isInactive && (
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                    user.status === "Suspended" ? "bg-[#fff3de] text-[#cc8b35]" : "bg-[#ffdede] text-[#db1f35]"
                  }`}>
                    {user.status}
                  </span>
                )}
              </div>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                disabled={isInactive}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#3C87E9] focus:ring-1 focus:ring-[#3C87E9] transition-colors bg-white disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-not-allowed cursor-pointer"
              >
                <option>Manager</option>
                <option>Editor</option>
                <option>Viewer</option>
                <option>Admin</option>
                <option>Super Admin</option>
              </select>
            </div>

            {/* permissions */}
            <div className="mb-6">
              <div className="flex flex-wrap gap-2">
                <PermissionSwitch
                  label="Active"
                  checked={permissions.active}
                  onChange={() => toggle("active")}
                  disabled={isInactive}
                />
                <PermissionSwitch
                  label="View Reports"
                  checked={permissions.reports}
                  onChange={() => toggle("reports")}
                  disabled={isInactive}
                />
                <PermissionSwitch
                  label="Edit Products"
                  checked={permissions.edit}
                  onChange={() => toggle("edit")}
                  disabled={isInactive}
                />
                <PermissionSwitch
                  label="Process orders"
                  checked={permissions.orders}
                  onChange={() => toggle("orders")}
                  disabled={isInactive}
                />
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

              {isInactive ? (
                <button
                  onClick={() => setShowReactivate(true)}
                  className="bg-[#3C87E9] text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-blue-600 transition"
                >
                  Reactivate Admin
                </button>
              ) : (
                <button
                  onClick={handleSave}
                  className="bg-[#3C87E9] text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-blue-600 transition"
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

/* toggle switch component */
function PermissionSwitch({
  label,
  checked,
  onChange,
  disabled = false,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
  disabled?: boolean;
}) {
  return (
    <div
      onClick={disabled ? undefined : onChange}
      className={`flex items-center justify-between gap-3 px-3 py-1.5 rounded-lg border text-sm transition-all select-none ${
        disabled
          ? "bg-[#F8FAFC] border-[#E2E8F0] text-gray-400 opacity-60 cursor-not-allowed"
          : checked
          ? "bg-[#EAF3FF] border-[#B8D7FF] text-[#1E293B] cursor-pointer"
          : "bg-[#F8FAFC] border-[#E2E8F0] text-[#64748B] cursor-pointer hover:border-gray-300"
      }`}
    >
      <span className="font-semibold text-[13px]">{label}</span>
      <div
        className={`w-9 h-5 rounded-full p-0.5 transition-colors duration-200 ease-in-out flex items-center ${
          checked && !disabled ? "bg-[#3C87E9]" : "bg-gray-300"
        }`}
      >
        <div
          className={`w-4 h-4 rounded-full bg-white shadow-sm transform transition-transform duration-200 ease-in-out ${
            checked && !disabled ? "translate-x-4" : "translate-x-0"
          }`}
        />
      </div>
    </div>
  );
}
