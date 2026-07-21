"use client";

import { Bell, ChevronDown } from "lucide-react";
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
    <div className="p-8  min-h-screen dark:bg-slate-950 dark:text-slate-100">

       <header className=" px-6 py-4 flex items-center justify-between">
                  <div>
                    <h1 className="text-2xl font-bold text-[#161A21] dark:text-slate-100">Roles</h1>
                    <p className="text-sm text-[#697586] dark:text-slate-400">Roles Permission and Details </p>
                  </div>
            
                  <div className="flex items-center gap-4">
                    {/* Search Box */}
                    
            
                    {/* Notification */}
                          <button className="relative flex h-11.5 w-11.5 items-center justify-center rounded-full border border-gray-300 bg-white hover:bg-gray-100 transition dark:border-slate-700 dark:bg-slate-800">
                            <Bell className="w-5 h-5 text-gray-700 dark:text-slate-300" />
                    
                            <span className="absolute top-3 right-3 h-2 w-2 rounded-full bg-red-500" />
                          </button>
                    
                          {/* Profile */}
                          <button className="flex items-center gap-3 rounded-xl border border-gray-300 bg-white px-4 py-2 hover:bg-gray-50 transition dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700">
                            <Image
                              src="/pic1.png"
                              alt="Profile"
                              width={42}
                              height={42}
                              className="rounded-full object-cover"
                            />
                    
                            <div className="text-left leading-tight">
                              <h3 className="text-[15px] font-semibold text-[#161A21] dark:text-slate-100">
                                John Doe
                              </h3>
                    
                              <p className="text-[13px] text-gray-500 dark:text-slate-400">
                                Admin
                              </p>
                            </div>
                    
                            <ChevronDown className="w-4 h-4 text-gray-500" />
                          </button>
                  </div>
                </header>


      <div className=" rounded-xl p-6">

        {/* Role Name */}
        <div className="mb-4">
           <h1 className="text-xl font-bold text-[#161A21] dark:text-slate-100">Role Name</h1>
          <input
            value={roleName}
            onChange={(e) => setRoleName(e.target.value)}
            placeholder="eg Manager"
            className="w-full  border border-[#D3DCE3] rounded-lg px-3 py-2 mt-1 placeholder:text-[#697586] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-400"
          />
        </div>

        {/* Description */}
        <div className="mb-6">
           <h1 className="text-xl font-bold text-[#161A21] dark:text-slate-100">Description</h1>
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter your description here..."
            className="w-full  border border-[#D3DCE3] rounded-lg px-3 py-2 mt-1 placeholder:text-[#697586] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-400"
          />
        </div>

        {/* Permission Table */}
        <div className=" border border-[#D3DCE3] rounded-lg overflow-hidden dark:border-slate-700">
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

            <tbody className="text-[#161A21] dark:text-slate-100">

              {permissions.map((perm, index) => (
                <tr key={perm.name} className="border-t border-[#D3DCE3] dark:border-slate-700">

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
            <button className="px-4 py-2  border border-[#D3DCE3] rounded-lg dark:border-slate-700 dark:text-slate-100">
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



