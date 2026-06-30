"use client";

import { Bell } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

type Permission = {
  name: string;
  view: boolean;
  approve: boolean;
  create: boolean;
  edit: boolean;
  delete: boolean;
};

export default function RolesPage() {
  const [roleName, setRoleName] = useState("");
  const [description, setDescription] = useState("");

  const [permissions, setPermissions] = useState<Permission[]>([
    { name: "Products", view: true, approve: true, create: true, edit: true, delete: false },
    { name: "Orders", view: true, approve: true, create: true, edit: true, delete: false },
    { name: "Payments", view: true, approve: false, create: false, edit: false, delete: false },
    { name: "Reports", view: true, approve: false, create: false, edit: false, delete: false },
    { name: "Settings", view: true, approve: false, create: false, edit: false, delete: false },
  ]);

  const togglePermission = (index: number, field: keyof Permission) => {
    const updated = [...permissions];
    // @ts-expect-error - Dynamic permission field update
    updated[index][field] = !updated[index][field];
    setPermissions(updated);
  };

  return (
    <div className="p-8  min-h-screen">

       <header className=" px-6 py-4 flex items-center justify-between">
                  <div>
                    <h1 className="text-2xl font-bold">Roles</h1>
                    <p className="text-sm text-gray-500">Roles Permission and Details </p>
                  </div>
            
                  <div className="flex items-center gap-4">
                    {/* Search Box */}
                    
            
                    {/* Notification Bell */}
                    <button className="p-2 hover:bg-gray-100 rounded-lg relative">
                      <Bell className="w-5 h-5" />
                      <span className="absolute top-1 right-1 w-2 h-2 rounded-full"></span>
                    </button>
            
                    {/* User Profile */}
                    <div className="flex items-center gap-3  border border-[#D3DCE3] p-2  cursor-pointer">
                      <div className="w-10 h-10rounded-full flex items-center justify-center font-semibold">
                        <Image
                           src='/pic2.png'
                           alt="Picture of the author"
                           width={50}
                          height={50}
                         />
                      </div>
                      <div>
                        <div className="text-sm font-semibold">John Doe</div>
                        <div className="text-xs text-gray-500">Admin</div>
                      </div>
                    </div>
                  </div>
                </header>


      <div className=" rounded-xl p-6">

        {/* Role Name */}
        <div className="mb-4">
           <h1 className="text-xl font-bold">Role Name</h1>
          <input
            value={roleName}
            onChange={(e) => setRoleName(e.target.value)}
            placeholder="eg Manager"
            className="w-full  border border-[#D3DCE3] rounded-lg px-3 py-2 mt-1"
          />
        </div>

        {/* Description */}
        <div className="mb-6">
           <h1 className="text-xl font-bold">Description</h1>
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter your description here..."
            className="w-full  border border-[#D3DCE3] rounded-lg px-3 py-2 mt-1"
          />
        </div>

        {/* Permission Table */}
        <div className=" border border-[#D3DCE3] rounded-lg overflow-hidden">
          <table className="w-full text-sm">

            <thead className="bg-gray-100 text-gray-600">
              <tr>
                <th className="text-left p-3">PERMISSION CATEGORY</th>
                <th>VIEW</th>
                <th>APPROVE</th>
                <th>CREATE</th>
                <th>EDIT</th>
                <th>DELETE</th>
              </tr>
            </thead>

            <tbody>

              {permissions.map((perm, index) => (
                <tr key={perm.name} className="border-t border-[#D3DCE3]">

                  <td className="p-3">{perm.name}</td>

                  <td className="text-center">
                    <input
                      type="checkbox"
                      checked={perm.view}
                      onChange={() => togglePermission(index, "view")}
                    />
                  </td>

                  <td className="text-center">
                    <input
                      type="checkbox"
                      checked={perm.approve}
                      onChange={() => togglePermission(index, "approve")}
                    />
                  </td>

                  <td className="text-center">
                    <input
                      type="checkbox"
                      checked={perm.create}
                      onChange={() => togglePermission(index, "create")}
                    />
                  </td>

                  <td className="text-center">
                    <input
                      type="checkbox"
                      checked={perm.edit}
                      onChange={() => togglePermission(index, "edit")}
                    />
                  </td>

                  <td className="text-center">
                    <input
                      type="checkbox"
                      checked={perm.delete}
                      onChange={() => togglePermission(index, "delete")}
                    />
                  </td>

                </tr>
              ))}

            </tbody>

          </table>
        </div>

        {/* Buttons */}
        <div className="flex justify-between items-center mt-6">

          <button className="text-red-500 text-sm">
            Delete Changes
          </button>

          <div className="flex gap-3">
            <button className="px-4 py-2  border border-[#D3DCE3] rounded-lg">
              Cancel
            </button>

            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg">
              Save Changes
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}



