"use client";

import { useEffect, useState } from "react";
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
  const [showReactivateModal, setShowReactivateModal] = useState(false);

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

  const isSuspended = user.status === "Suspended";

  const toggle = (key: keyof Permissions) => {
    if (isSuspended) return;
    setPermissions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    onSave({ ...user, role, permissions });
    onClose();
  };

  const handleReactivateClick = () => {
    setShowReactivateModal(true);
  };

  const handleReactivate = (id: number) => {
    onSave({ 
      ...user, 
      status: "Active", 
      role, 
      permissions 
    });
    setShowReactivateModal(false);
    onClose();
  };

  const handleReactivateModalClose = () => {
    setShowReactivateModal(false);
  };

  const getStatusBadge = () => {
    if (user.status === "Suspended") {
      return (
        <span className="bg-[#fff3de] text-[#cc8b35] px-3 py-1 rounded-full text-xs font-semibold ml-2">
          Suspended
        </span>
      );
    }
    return null;
  };

  return (
    <>
      {/* Edit Modal - z-40 (নিচের লেয়ার) */}
      <div 
        className={`fixed inset-0 z-40 flex items-center justify-center ${
          showReactivateModal ? 'bg-black/20' : 'bg-black/40'
        }`}
      >
        <div 
          className={`bg-white w-[440px] rounded-xl p-6 shadow-xl transition-all duration-200 ${
            showReactivateModal ? 'opacity-30 scale-95' : ''
          }`}
        >
          <h2 className="text-lg font-semibold mb-1">Edit Admin</h2>
          <p className="text-sm text-gray-500 mb-4">
            Update admin details and permissions.
          </p>

          {/* user card */}
          <div className="border rounded-lg p-3 flex items-center gap-3 mb-4">
            <Image
              src={user.avatar}
              alt={user.name}
              width={40}
              height={40}
              className="rounded-full"
            />
            <div>
              <p className="font-semibold text-sm flex items-center">
                {user.name}
                {getStatusBadge()}
              </p>
              <p className="text-xs text-gray-500">{user.email}</p>
            </div>
          </div>

          {/* role section */}
          <div className="mb-4">
            <label className="text-sm font-semibold">Role</label>
            <div className="flex items-center gap-2 mt-1">
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                disabled={isSuspended}
                className={`w-full border rounded-lg px-3 py-2 ${
                  isSuspended ? "bg-gray-100 cursor-not-allowed opacity-50" : ""
                }`}
              >
                <option>Editor</option>
                <option>Super Admin</option>
                <option>Viewer</option>
                <option>Admin</option>
              </select>
            </div>
          </div>

          {/* permissions */}
          <div className="border rounded-lg p-4 mb-4">
            <div className="flex flex-wrap gap-2">
              <Check
                label="Active"
                checked={permissions.active}
                onClick={() => toggle("active")}
                disabled={isSuspended}
              />
              <Check
                label="View Reports"
                checked={permissions.reports}
                onClick={() => toggle("reports")}
                disabled={isSuspended}
              />
              <Check
                label="Edit Products"
                checked={permissions.edit}
                onClick={() => toggle("edit")}
                disabled={isSuspended}
              />
              <Check
                label="Process orders"
                checked={permissions.orders}
                onClick={() => toggle("orders")}
                disabled={isSuspended}
              />
            </div>

            {isSuspended && (
              <p className="text-xs text-gray-500 mt-3">
                This admin is currently suspended. Reactivate to modify permissions.
              </p>
            )}
          </div>

          <div className="flex justify-end gap-3 mt-4">
            <button
              onClick={onClose}
              className="px-4 py-2 border rounded-lg text-sm"
            >
              Cancel
            </button>

            <button
              onClick={isSuspended ? handleReactivateClick : handleSave}
              className={`px-5 py-2 rounded-lg text-sm ${
                isSuspended
                  ? "bg-[#3C87E9] text-white hover:bg-[#1b68ce]"
                  : "bg-[#3C87E9] text-white"
              }`}
            >
              {isSuspended ? "Reactivate Admin" : "Save Changes"}
            </button>
          </div>
        </div>
      </div>

      {/* Reactivate Confirmation Modal - z-50 (উপরের লেয়ার) */}
      <ReactivateModal
        open={showReactivateModal}
        onClose={handleReactivateModalClose}
        user={user}
        onReactivate={handleReactivate}
      />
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
        disabled 
          ? "bg-gray-100 opacity-50 cursor-not-allowed" 
          : "bg-[#d8e6f7]"
      }`}
    >
      <span className="text-sm">{label}</span>

      <div className="w-4 h-4 border rounded bg-white flex items-center justify-center">
        {checked && <div className="w-2 h-2 bg-blue-500"></div>}
      </div>
    </div>
  );
}