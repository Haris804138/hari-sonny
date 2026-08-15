"use client";

import { useEffect, useState } from "react";
import HeaderActions from "@/components/Dashboard/HeaderActions";
import { useToast } from "@/components/ui/Toast";
import { type RoleResponse } from "@/lib/api";
import { DUMMY_ROLES } from "@/lib/dummyData";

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
  const toast = useToast();
  const [roleName, setRoleName] = useState("");
  const [description, setDescription] = useState("");
  const [perms, setPerms] = useState<Record<PermissionKey, boolean>>({ ...EMPTY_PERMS });

  const [roles, setRoles] = useState<RoleResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);

  // DEMO MODE: load hardcoded dummy roles instead of calling the backend.
  const loadRoles = async () => {
    setLoading(true);
    setError(null);
    setRoles(DUMMY_ROLES);
    setLoading(false);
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

  // Demo-only: create/update roles in local state, no backend call.
  const handleSave = async () => {
    if (!roleName.trim()) {
      toast.warning("Role name is required");
      return;
    }
    setSaving(true);
    setError(null);
    const body = { name: roleName.trim(), description: description.trim(), ...perms };
    const wasEditing = !!editingId;
    if (editingId) {
      setRoles((prev) =>
        prev.map((r) => (r.id === editingId ? { ...r, ...body } : r))
      );
    } else {
      setRoles((prev) => [
        ...prev,
        {
          id: prev.length > 0 ? Math.max(...prev.map((r) => r.id)) + 1 : 1,
          ...body,
        },
      ]);
    }
    resetForm();
    setSaving(false);
    toast.success(wasEditing ? `Role “${body.name}” updated` : `Role “${body.name}” created`);
  };

  const handleDelete = async (id: number) => {
    // Demo-only: remove from local state, no backend call.
    const role = roles.find((r) => r.id === id);
    setRoles((prev) => prev.filter((r) => r.id !== id));
    if (editingId === id) resetForm();
    toast.success(`Role ${role ? `“${role.name}” ` : ""}deleted`);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <header className="animate-fade-in-down flex items-center justify-between py-2">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Roles</h1>
          <p className="text-sm text-slate-500">Roles Permission and Details</p>
        </div>

        <HeaderActions />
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
              className="press rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.5)] transition-all hover:shadow-[0_10px_26px_-6px_rgba(37,99,235,0.65)] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving ? "Saving…" : editingId ? "Update Role" : "Save Changes"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
