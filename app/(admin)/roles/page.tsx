"use client";

import { Bell, ChevronDown } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { rolesApi, type RoleResponse } from "@/lib/api";

type PermissionKey = "view" | "approve" | "create" | "edit" | "delete" | "export";

const PERMISSION_FIELDS: { key: PermissionKey; label: string }[] = [
  { key: "view", label: "VIEW" },
  { key: "approve", label: "APPROVE" },
  { key: "create", label: "CREATE" },
  { key: "edit", label: "EDIT" },
  { key: "delete", label: "DELETE" },
  { key: "export", label: "EXPORT" },
];

const EMPTY_PERMS: Record<PermissionKey, boolean> = {
  view: true,
  approve: false,
  create: false,
  edit: false,
  delete: false,
  export: false,
};

export default function RolesPage() {
  const [roleName, setRoleName] = useState("");
  const [description, setDescription] = useState("");
  const [perms, setPerms] = useState<Record<PermissionKey, boolean>>({ ...EMPTY_PERMS });

  const [roles, setRoles] = useState<RoleResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);

  const loadRoles = async () => {
    setLoading(true);
    setError(null);
    try {
      setRoles((await rolesApi.list()) || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load roles");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadRoles();
  }, []);

  const togglePermission = (key: PermissionKey) => {
    setPerms((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const resetForm = () => {
    setRoleName("");
    setDescription("");
    setPerms({ ...EMPTY_PERMS });
    setEditingId(null);
  };

  const startEdit = (role: RoleResponse) => {
    setEditingId(role.id);
    setRoleName(role.name);
    setDescription(role.description);
    setPerms({
      view: role.view,
      approve: role.approve,
      create: role.create,
      edit: role.edit,
      delete: role.delete,
      export: role.export,
    });
  };

  const handleSave = async () => {
    if (!roleName.trim()) return;
    setSaving(true);
    setError(null);
    try {
      const body = { name: roleName.trim(), description: description.trim(), ...perms };
      if (editingId) {
        await rolesApi.update(editingId, body);
      } else {
        await rolesApi.create(body);
      }
      resetForm();
      await loadRoles();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save role");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await rolesApi.remove(id);
      setRoles((prev) => prev.filter((r) => r.id !== id));
      if (editingId === id) resetForm();
    } catch (err) {
      console.error("Failed to delete role", err);
    }
  };

  return (
    <div className="p-8 min-h-screen">
      <header className=" px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#161A21]">Roles</h1>
          <p className="text-sm text-[#697586]">Roles Permission and Details</p>
        </div>

        <div className="flex items-center gap-4">
          <button className="relative flex h-11.5 w-11.5 items-center justify-center rounded-full border border-gray-300 bg-white hover:bg-gray-100 transition">
            <Bell className="w-5 h-5 text-gray-700" />
            <span className="absolute top-3 right-3 h-2 w-2 rounded-full bg-red-500" />
          </button>

          <button className="flex items-center gap-3 rounded-xl border border-gray-300 bg-white px-4 py-2 hover:bg-gray-50 transition">
            <Image src="/pic1.png" alt="Profile" width={42} height={42} className="rounded-full object-cover" />
            <div className="text-left leading-tight">
              <h3 className="text-[15px] font-semibold text-[#161A21]">John Doe</h3>
              <p className="text-[13px] text-gray-500">Admin</p>
            </div>
            <ChevronDown className="w-4 h-4 text-gray-500" />
          </button>
        </div>
      </header>

      {/* EXISTING ROLES */}
      <div className="rounded-xl p-6">
        <h2 className="text-xl font-bold text-[#161A21] mb-3">Existing Roles</h2>
        <div className="border border-[#D3DCE3] rounded-lg overflow-hidden mb-8">
          <table className="w-full text-sm">
            <thead className="bg-gray-100 text-gray-600">
              <tr>
                <th className="text-left p-3">NAME</th>
                <th className="text-left">DESCRIPTION</th>
                {PERMISSION_FIELDS.map((f) => (
                  <th key={f.key}>{f.label}</th>
                ))}
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody className="text-[#161A21]">
              {loading ? (
                <tr>
                  <td colSpan={9} className="py-10 text-center text-gray-500">Loading roles…</td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan={9} className="py-10 text-center text-red-500">{error}</td>
                </tr>
              ) : roles.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-10 text-center text-gray-500">No roles yet.</td>
                </tr>
              ) : (
                roles.map((role) => (
                  <tr key={role.id} className="border-t border-[#D3DCE3]">
                    <td className="p-3 font-medium">{role.name}</td>
                    <td className="text-[#697586]">{role.description}</td>
                    {PERMISSION_FIELDS.map((f) => (
                      <td key={f.key} className="text-center">
                        {role[f.key] ? "✓" : "—"}
                      </td>
                    ))}
                    <td className="text-center">
                      <div className="flex justify-center gap-3">
                        <button onClick={() => startEdit(role)} className="text-blue-600 text-xs">
                          Edit
                        </button>
                        <button onClick={() => void handleDelete(role.id)} className="text-red-500 text-xs">
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* CREATE / EDIT ROLE */}
        <h2 className="text-xl font-bold text-[#161A21] mb-3">
          {editingId ? "Edit Role" : "Create Role"}
        </h2>

        <div className="mb-4">
          <h3 className="text-sm font-bold text-[#161A21]">Role Name</h3>
          <input
            value={roleName}
            onChange={(e) => setRoleName(e.target.value)}
            placeholder="eg Manager"
            className="w-full border border-[#D3DCE3] rounded-lg px-3 py-2 mt-1 placeholder:text-[#697586]"
          />
        </div>

        <div className="mb-6">
          <h3 className="text-sm font-bold text-[#161A21]">Description</h3>
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter your description here..."
            className="w-full border border-[#D3DCE3] rounded-lg px-3 py-2 mt-1 placeholder:text-[#697586]"
          />
        </div>

        <div className="border border-[#D3DCE3] rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-100 text-gray-600">
              <tr>
                {PERMISSION_FIELDS.map((f) => (
                  <th key={f.key} className="p-3">{f.label}</th>
                ))}
              </tr>
            </thead>
            <tbody className="text-[#161A21]">
              <tr className="border-t border-[#D3DCE3]">
                {PERMISSION_FIELDS.map((f) => (
                  <td key={f.key} className="text-center p-3">
                    <input
                      type="checkbox"
                      checked={perms[f.key]}
                      onChange={() => togglePermission(f.key)}
                    />
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        {error && <p className="mt-4 text-sm text-red-500">{error}</p>}

        <div className="flex justify-between items-center mt-6">
          <button onClick={resetForm} className="text-red-500 text-sm">
            {editingId ? "Cancel Edit" : "Reset"}
          </button>

          <div className="flex gap-3">
            <button
              onClick={handleSave}
              disabled={saving || !roleName.trim()}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg disabled:opacity-50"
            >
              {saving ? "Saving…" : editingId ? "Update Role" : "Save Changes"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
