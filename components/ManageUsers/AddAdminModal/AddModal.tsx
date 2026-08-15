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
    phone: string;
    password: string;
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
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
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
        setPhone("");
        setPassword("");
        setRole("Manager");
        setStatus("Active");
        setInviteMethod("invite");
        setPermissions({ active: true, reports: false, edit: false, orders: false });
      });
    }
  }, [open, startTransition]);

  if (!open) return null;

  const handleSubmit = () => {
    onSubmit({
      name,
      email,
      phone,
      password,
      role,
      status,
      avatar: "/pic4.png",
      permissions,
    });
  };

  return (
    <div className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
      {/* modal box */}
      <div className="animate-pop-in relative w-110 max-w-full rounded-2xl bg-white p-6 shadow-2xl">
        {/* header */}
        <h2 className="text-[20px] font-bold text-[#161A21] mb-1">Add Admin</h2>
        <p className="text-[13px] text-gray-500 mb-5">
          Create a new admin account and assign roles.
        </p>

        {/* username */}
        <div className="mb-4">
          <label className="text-sm font-semibold text-[#161A21] block mb-1.5">Username</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. johndoe"
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#3C87E9] focus:ring-1 focus:ring-[#3C87E9] transition-colors"
          />
        </div>

        {/* email */}
        <div className="mb-4">
          <label className="text-sm font-semibold text-[#161A21] block mb-1.5">Email Address</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="e.g. example@gmail.com"
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#3C87E9] focus:ring-1 focus:ring-[#3C87E9] transition-colors"
          />
        </div>

        {/* phone */}
        <div className="mb-4">
          <label className="text-sm font-semibold text-[#161A21] block mb-1.5">Phone Number</label>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g. +1 555 000 0000"
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#3C87E9] focus:ring-1 focus:ring-[#3C87E9] transition-colors"
          />
        </div>

        {/* password */}
        <div className="mb-4">
          <label className="text-sm font-semibold text-[#161A21] block mb-1.5">Temporary Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Set an initial password"
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#3C87E9] focus:ring-1 focus:ring-[#3C87E9] transition-colors"
          />
        </div>

        {/* role */}
        <div className="mb-5">
          <label className="text-sm font-semibold text-[#161A21] block mb-1.5">Role</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#3C87E9] transition-colors bg-white cursor-pointer"
          >
            <option>Manager</option>
            <option>Editor</option>
            <option>Viewer</option>
            <option>Admin</option>
            <option>Super Admin</option>
          </select>
        </div>

        {/* PERMISSIONS SWITCHES */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-2">
            <PermissionSwitch label="Active" checked={permissions.active} onChange={() => toggle("active")} />
            <PermissionSwitch label="View Reports" checked={permissions.reports} onChange={() => toggle("reports")} />
            <PermissionSwitch label="Edit Products" checked={permissions.edit} onChange={() => toggle("edit")} />
            <PermissionSwitch label="Process orders" checked={permissions.orders} onChange={() => toggle("orders")} />
          </div>
        </div>

        {/* buttons */}
        <div className="flex justify-end gap-3 mt-6 border-t border-gray-100 pt-4">
          <button
            onClick={onClose}
            className="press rounded-lg border border-slate-200 px-4 py-2 text-sm text-[#161A21] transition hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="press flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.5)] transition-all hover:shadow-[0_10px_26px_-6px_rgba(37,99,235,0.65)]"
          >
            <Plus size={16} /> Add Admin
          </button>
        </div>
      </div>
    </div>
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
          ? "bg-[#F8FAFC] border-gray-150 text-gray-400 opacity-65 cursor-not-allowed"
          : checked
          ? "bg-[#EAF3FF] border-[#B8D7FF] text-[#1E293B] cursor-pointer"
          : "bg-[#F8FAFC] border-[#E2E8F0] text-[#64748B] cursor-pointer hover:border-gray-300"
      }`}
    >
      <span className="font-semibold text-[13px]">{label}</span>
      <div
        className={`w-9 h-5 rounded-full p-0.5 transition-colors duration-200 ease-in-out flex items-center ${
          checked ? "bg-[#3C87E9]" : "bg-gray-300"
        }`}
      >
        <div
          className={`w-4 h-4 rounded-full bg-white shadow-sm transform transition-transform duration-200 ease-in-out ${
            checked ? "translate-x-4" : "translate-x-0"
          }`}
        />
      </div>
    </div>
  );
}
