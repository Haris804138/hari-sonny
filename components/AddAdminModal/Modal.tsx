"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import ToggleItem from "./ToggleItem";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function Modal({ open, onClose }: Props) {
  const [inviteMethod, setInviteMethod] = useState("invite");

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">

      <div className="bg-white w-[460px] rounded-xl p-6 shadow-lg">

        {/* header */}
        <h2 className="text-[22px] font-semibold mb-1">Add Admin</h2>
        <p className="text-[14px] text-gray-500 mb-5">
          Create a new admin account and assign roles.
        </p>

        {/* name */}
        <label className="text-[14px] font-semibold">Full Name</label>
        <input
          placeholder="e.g. John Doe"
          className="w-full border border-blue-200 rounded-lg px-3 py-2 mt-1 mb-4 text-sm"
        />

        {/* email */}
        <label className="text-[14px] font-semibold">Email Address</label>
        <input
          placeholder="e.g. example@gmail.com"
          className="w-full border border-blue-200 rounded-lg px-3 py-2 mt-1 mb-4 text-sm"
        />

        {/* role */}
        <label className="text-[14px] font-semibold">Role</label>
        <select className="w-full border border-blue-200 rounded-lg px-3 py-2 mt-1 mb-4 text-sm">
          <option>Manager</option>
          <option>Editor</option>
          <option>Viewer</option>
        </select>

        {/* permissions */}
        <div className="border border-blue-200 rounded-lg p-4 mb-5">
          <div className="flex flex-wrap gap-3">

            <ToggleItem label="Active" />
            <ToggleItem label="View Reports" />
            <ToggleItem label="Edit Products" />
            <ToggleItem label="Process orders" />

          </div>
        </div>

        {/* access method */}
        <label className="text-[14px] font-semibold">Access Method</label>

        <div className="grid grid-cols-2 gap-3 mt-2">

          {/* invite */}
          <div
            onClick={() => setInviteMethod("invite")}
            className={`rounded-lg p-4 border cursor-pointer ${
              inviteMethod === "invite"
                ? "border-[#3C87E9] bg-blue-50"
                : "border-gray-300"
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

          {/* password */}
          <div
            onClick={() => setInviteMethod("password")}
            className={`rounded-lg p-4 border cursor-pointer ${
              inviteMethod === "password"
                ? "border-[#3C87E9] bg-blue-50"
                : "border-gray-300"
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
        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded-lg text-sm"
          >
            Cancel
          </button>

          <button className="bg-[#3C87E9] text-white px-5 py-2 rounded-lg flex items-center gap-2 text-sm">
            <Plus size={16} /> Add Admin
          </button>
        </div>
      </div>
    </div>
  );
}
