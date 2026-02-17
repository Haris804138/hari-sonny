"use client";

import { useState } from "react";
import {
  Search,
  Filter,
  Pencil,
  Trash2,
  LayoutGrid,
  List,
  Plus,
  ChevronLeft,
  ChevronRight,
  Bell,
} from "lucide-react";
import Image from "next/image";

type Status = "Active" | "Suspended" | "Deactivated";

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: Status;
  avatar: string;
}

const usersData: User[] = [
  { id: 1, name: "John Doe", email: "johndoe@gmail.com", role: "Super Admin", status: "Active", avatar: "JD" },
  { id: 2, name: "Andrew Chen", email: "andrewchen@gmail.com", role: "Editor", status: "Active", avatar: "AC" },
  { id: 3, name: "Aaliyah Johnson", email: "aliyah@gmail.com", role: "Viewer", status: "Suspended", avatar: "AJ" },
  { id: 4, name: "Kevin Harris", email: "kevin@gmail.com", role: "Admin", status: "Deactivated", avatar: "KH" },
  { id: 5, name: "Ashley Brown", email: "ashley@gmail.com", role: "Editor", status: "Active", avatar: "AB" },
  { id: 6, name: "John Doe", email: "johndoe@gmail.com", role: "Super Admin", status: "Active", avatar: "JD" },
  { id: 7, name: "Andrew Chen", email: "andrewchen@gmail.com", role: "Editor", status: "Active", avatar: "AC" },
  { id: 8, name: "Aaliyah Johnson", email: "aliyah@gmail.com", role: "Viewer", status: "Suspended", avatar: "AJ" },
];

export default function ManageUser() {
  const [view, setView] = useState<"grid" | "list">("list");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const filtered = usersData.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  const getStatusColor = (status: Status) => {
    if (status === "Active") return "bg-[#dfffde] text-[#0b8406]";
    if (status === "Suspended") return "bg-[#fff3de] text-[#cc8b35]";
    if (status === "Deactivated") return "bg-[#ffdede] text-[#db1f35]";
  };

  const avatarColor = (name: string) => {
    const colors = [
      "bg-blue-500",
      "bg-purple-500",
      "bg-pink-500",
      "bg-orange-500",
      "bg-teal-500",
    ];
    return colors[name.charCodeAt(0) % colors.length];
  };

  return (
    <div className="p-6 bg-[#f7f9fc] min-h-screen">

      {/* HEADER */}
       <header className=" px-6 py-4 flex items-center justify-between">
    
        <h1 className="text-2xl font-bold">Admin Management</h1>
   

      <div className="flex items-center gap-4">
        

        {/* Notification Bell */}
        <button className="p-2 hover:bg-gray-100 rounded-lg relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-3 cursor-pointer">
          <div className="w-10 h-10rounded-full flex items-center justify-center font-semibold">
            <Image
               src='/pic.png'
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


     
        <div className="flex justify-between items-center gap-3 m-6">
          {/* search */}
          <button>
            Select
          </button>
          <div className="relative">
            <Search size={18} className="absolute left-3 top-2.5 text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or email"
              className="pl-9 pr-3 h-10 border rounded-lg text-sm w-[260px]"
            />
          </div>

          <div className="flex gap-3">
            <button className="border h-10 px-4 rounded-lg flex items-center gap-2">
            <Filter size={16} /> Filters
          </button>

          {/* toggle */}
          <div className="flex border rounded-lg p-1">
            <button
              onClick={() => setView("grid")}
              className={`px-4 py-1 rounded ${
                view === "grid" ? "bg-[#3C87E9] text-white" : ""
              }`}
            >
              <LayoutGrid size={16} />
            </button>

            <button
              onClick={() => setView("list")}
              className={`px-4 py-1 rounded ${
                view === "list" ? "bg-[#3C87E9] text-white" : ""
              }`}
            >
              <List size={16} />
            </button>
          </div>

          <button className="bg-[#3C87E9] text-white px-4 h-10 rounded-lg flex items-center gap-2">
            <Plus size={16} /> Add Admin
          </button>
          </div>
        </div>
     


      {/* ================= GRID VIEW ================= */}
      {view === "grid" && (
        <div className="grid grid-cols-4 gap-6">
          {filtered.map((user) => (
            <div
              key={user.id}
              className="bg-white border border-[#b1bbc9] rounded-2xl p-6 flex flex-col gap-6"
            >
              {/* top */}
              <div className="flex gap-2">
                <div
                  className={`w-8 h-8 rounded-full ${avatarColor(
                    user.name
                  )} flex items-center justify-center text-white font-semibold`}
                >
                  {user.avatar}
                </div>

                <div>
                  <p className="font-semibold">{user.name}</p>
                  <p className="text-sm text-gray-500">{user.email}</p>
                </div>
              </div>

              {/* role */}
              <div className="border-b pb-6 flex justify-between items-center">
                <span className="font-semibold">{user.role}</span>

                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(
                    user.status
                  )}`}
                >
                  {user.status}
                </span>
              </div>

              {/* actions */}
              <div className="flex justify-end gap-3">
                <button className="bg-[#fafbfd] p-2 rounded-lg">
                  <Pencil size={18} />
                </button>

                <button className="bg-[#fafbfd] p-2 rounded-lg">
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ================= LIST VIEW ================= */}
      {view === "list" && (
        <div className="bg-white rounded-xl border overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr className="text-left">
                <th className="p-4">Name</th>
                <th>Role</th>
                <th>Email</th>
                <th>Status</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((u) => (
                <tr key={u.id} className="border-t">
                  <td className="p-4 flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-full ${avatarColor(
                        u.name
                      )} flex items-center justify-center text-white text-xs`}
                    >
                      {u.avatar}
                    </div>
                    {u.name}
                  </td>

                  <td>{u.role}</td>
                  <td>{u.email}</td>

                  <td>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                        u.status
                      )}`}
                    >
                      {u.status}
                    </span>
                  </td>

                  <td className="text-center">
                    <div className="flex justify-center gap-3">
                      <Pencil size={16} />
                      <Trash2 size={16} className="text-red-500" />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* PAGINATION */}
      <div className="flex justify-center gap-2 mt-8">
        <button className="w-9 h-9 border rounded-lg flex items-center justify-center">
          <ChevronLeft size={16} />
        </button>

        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            onClick={() => setPage(n)}
            className={`w-9 h-9 rounded-lg ${
              page === n ? "bg-[#3C87E9] text-white" : "border"
            }`}
          >
            {n}
          </button>
        ))}

        <button className="w-9 h-9 border rounded-lg flex items-center justify-center">
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}