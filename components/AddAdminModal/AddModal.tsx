"use client";

import { useEffect, useState, useTransition } from "react";
import { Plus } from "lucide-react";

type Status = "Active" | "Suspended" | "Deactivated";

type Permissions = {
  active: boolean;
  reports: boolean;
  edit: boolean;
  orders: boolean;
};

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (payload: {
    name: string;
    email: string;
    role: string;
    status: Status;
    avatar: string;
    permissions: Permissions;
  }) => void;
}

export default function Modal({ open, onClose, onSubmit }: Props) {
  const [inviteMethod, setInviteMethod] = useState("invite");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Manager");
  const [status, setStatus] = useState<Status>("Active");
  const [permissions, setPermissions] = useState<Permissions>({
    active: true,
    reports: false,
    edit: false,
    orders: false,
  });
  const [, startTransition] = useTransition();

  const toggle = (key: keyof typeof permissions) => {
    setPermissions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
  }, [open]);

  useEffect(() => {
    if (open) {
      startTransition(() => {
        setName("");
        setEmail("");
        setRole("Manager");
        setStatus("Active");
        setInviteMethod("invite");
        setPermissions({ active: true, reports: false, edit: false, orders: false });
      });
    }
  }, [open, startTransition]);

  if (!open) return null;

  if (!open) return null;

  const handleSubmit = () => {
    onSubmit({
      name,
      email,
      role,
      status,
      avatar: "/pic4.png",
      permissions,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">

      {/* modal box */}
      <div className="bg-white w-[440px] rounded-xl p-6 shadow-xl">

        {/* header */}
        <h2 className="text-[20px] font-semibold mb-1">Add Admin</h2>
        <p className="text-[13px] text-gray-500 mb-4">
          Create a new admin account and assign roles.
        </p>

        {/* name */}
        <label className="text-sm font-semibold">Full Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. John Doe"
          className="w-full border border-blue-200 rounded-lg px-3 py-2 mt-1 mb-3 text-sm"
        />

        {/* email */}
        <label className="text-sm font-semibold">Email Address</label>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="e.g. example@gmail.com"
          className="w-full border border-blue-200 rounded-lg px-3 py-2 mt-1 mb-3 text-sm"
        />

        {/* role */}
        <label className="text-sm font-semibold">Role</label>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full border border-blue-200 rounded-lg px-3 py-2 mt-1 mb-3 text-sm"
        >
          <option>Manager</option>
          <option>Editor</option>
          <option>Viewer</option>
        </select>

        <label className="text-sm font-semibold">Status</label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as Status)}
          className="w-full border border-blue-200 rounded-lg px-3 py-2 mt-1 mb-3 text-sm"
        >
          <option>Active</option>
          <option>Suspended</option>
          <option>Deactivated</option>
        </select>

        {/* PERMISSIONS CHECKBOX */}
        <div className="border border-blue-200 rounded-lg p-2 mb-2">
          <div className="flex flex-wrap gap-2">

           <div  className="flex gap-1">
             <Check label="Active" checked={permissions.active} onClick={() => toggle("active")} />
            <Check label="View Reports" checked={permissions.reports} onClick={() => toggle("reports")} />
            <Check label="Edit Products" checked={permissions.edit} onClick={() => toggle("edit")} />
           </div>

            <Check label="Process orders" checked={permissions.orders} onClick={() => toggle("orders")} />

          </div>
        </div>

        {/* access method */}
        <label className="text-sm font-semibold">Access Method</label>

        <div className="grid grid-cols-2 gap-3 mt-2">

          <div
            onClick={() => setInviteMethod("invite")}
            className={`rounded-lg p-3 border cursor-pointer ${
              inviteMethod === "invite"
                ? "border-[#3C87E9] bg-blue-50"
                : "border-[#A3CBFF]"
            }`}
          >
            <div className="flex items-center gap-2 mb-1">
              <input type="radio" checked={inviteMethod === "invite"} readOnly />
              <span className="text-sm font-semibold">Send Invite Link</span>
            </div>
            <p className="text-xs text-gray-500">
              Users set their own password.
            </p>
          </div>

          <div
            onClick={() => setInviteMethod("password")}
            className={`rounded-lg p-3 border border-[#A3CBFF] cursor-pointer ${
              inviteMethod === "password"
                ? "border-[#3C87E9] bg-blue-50"
                : "border-[#A3CBFF]"
            }`}
          >
            <div className="flex items-center gap-2 mb-1">
              <input type="radio" checked={inviteMethod === "password"} readOnly />
              <span className="text-sm font-semibold">Set Password</span>
            </div>
            <p className="text-xs text-gray-500">
              Manually create a temporary password.
            </p>
          </div>
        </div>

        {/* buttons */}
        <div className="flex justify-end gap-3 mt-5">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-[#B8C4D4] rounded-lg text-sm"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="bg-[#3C87E9] text-white px-5 py-2 rounded-lg flex items-center gap-2 text-sm"
          >
            <Plus size={16} /> Add Admin
          </button>
        </div>
      </div>
    </div>
  );
}

/* checkbox item */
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
      <span className="text-[13px] font-medium">{label}</span>

      <div className="w-5 h-5 border border-blue-400 rounded flex items-center justify-center bg-white">
        {checked && (
          <div className="w-3 h-3 bg-[#3C87E9] rounded-sm"></div>
        )}
      </div>
    </div>
  );
}
