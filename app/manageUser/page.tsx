"use client";

import { useEffect, useState } from "react";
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
import Skeleton from "@/components/Skeleton/Skeleton";
import Modal from "@/components/AddAdminModal/AddModal";
import EditModal, { AdminUser } from "@/components/AddAdminModal/EditModal";
import DeleteModal, { DeleteUser } from "@/components/AddAdminModal/DeleteModal";
import FilterPanel from "@/components/ManageUsers/Filters/FilterPanel";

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
  { id: 1, name: "John Doe", email: "johndoe@gmail.com", role: "Super Admin", status: "Active", avatar: "/pic4.png" },
  { id: 2, name: "Andrew Chen", email: "andrewchen@gmail.com", role: "Editor", status: "Active", avatar: "/pic1.png" },
  { id: 3, name: "Aaliyah Johnson", email: "aliyah@gmail.com", role: "Viewer", status: "Suspended", avatar: "/pic3.png" },
  { id: 4, name: "Kevin Harris", email: "kevin@gmail.com", role: "Admin", status: "Deactivated", avatar: "/pic4.png" },
  { id: 5, name: "Ashley Brown", email: "ashley@gmail.com", role: "Editor", status: "Active", avatar: "/pic2.png" },
  { id: 6, name: "John Doe", email: "johndoe@gmail.com", role: "Super Admin", status: "Active", avatar: "/pic4.png" },
  { id: 7, name: "Andrew Chen", email: "andrewchen@gmail.com", role: "Editor", status: "Active", avatar: "/pic1.png" },
  { id: 8, name: "Aaliyah Johnson", email: "aliyah@gmail.com", role: "Viewer", status: "Suspended", avatar: "/pic3.png" },
  { id:9, name: "Andrew Chen", email: "andrewchen@gmail.com", role: "Editor", status: "Active", avatar: "/pic1.png" },
  { id: 10, name: "Ashley Brown", email: "ashley@gmail.com", role: "Editor", status: "Active", avatar: "/pic2.png" },
 { id: 11, name: "Aaliyah Johnson", email: "aliyah@gmail.com", role: "Viewer", status: "Suspended", avatar: "/pic3.png" },
  { id: 12, name: "Ashley Brown", email: "ashley@gmail.com", role: "Editor", status: "Active", avatar: "/pic2.png" },
  { id: 13, name: "John Doe", email: "johndoe@gmail.com", role: "Super Admin", status: "Active", avatar: "/pic4.png" },
  { id: 14, name: "Andrew Chen", email: "andrewchen@gmail.com", role: "Editor", status: "Active", avatar: "/pic1.png" },
  { id: 15, name: "Aaliyah Johnson", email: "aliyah@gmail.com", role: "Viewer", status: "Suspended", avatar: "/pic3.png" },
  { id: 16, name: "Kevin Harris", email: "kevin@gmail.com", role: "Admin", status: "Deactivated", avatar: "/pic4.png" },
];

export default function ManageUser() {
  const [view, setView] = useState<"grid" | "list">("list");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [openModal, setOpenModal] = useState(false);
  const [users, setUsers] = useState<User[]>(usersData);
  const [isSelectMode, setIsSelectMode] = useState(false); // সিলেক্ট মোড অন/অফ
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  // edit modal
  const [openEdit, setOpenEdit] = useState(false);
  const [selectedUser, setSelectedUser] = useState<AdminUser | null>(null);
  // delete modal
  const [openDelete, setOpenDelete] = useState(false);
  const [deleteUser, setDeleteUser] = useState<DeleteUser | null>(null);
  // filter
  const [openFilter, setOpenFilter] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1500);
  }, []);

  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  const getStatusColor = (status: Status) => {
    if (status === "Active") return "bg-[#dfffde] text-[#0b8406]";
    if (status === "Suspended") return "bg-[#fff3de] text-[#cc8b35]";
    if (status === "Deactivated") return "bg-[#ffdede] text-[#db1f35]";
  };

  // সিলেক্ট ফাংশন
  const enableSelectMode = () => {
    setIsSelectMode(true);
    setSelectedIds([]);
  };

  const cancelSelectMode = () => {
    setIsSelectMode(false);
    setSelectedIds([]);
  };

  const toggleSelect = (id: number) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === filtered.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filtered.map(u => u.id));
    }
  };

  const isSelected = (id: number) => selectedIds.includes(id);

  return (
    <div className="p-6 bg-[#f7f9fc] min-h-screen">
      {/* HEADER */}
      <header className="px-6 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Admin Management</h1>

        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-gray-100 rounded-lg relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          <div className="flex items-center gap-3 cursor-pointer">
            <Image
              src="/pic.png"
              alt="profile"
              width={40}
              height={40}
              className="rounded-full"
            />
            <div>
              <div className="text-sm font-semibold">John Doe</div>
              <div className="text-sm font-semibold">Admin</div>
            </div>
          </div>
        </div>
      </header>

      {/* top bar */}
      <div className="flex justify-between items-center gap-3 m-6">
        {isSelectMode ? (
          // সিলেক্ট মোডে থাকলে
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div 
                className={`w-5 h-5 rounded border flex items-center justify-center cursor-pointer ${
                  selectedIds.length === filtered.length && filtered.length > 0
                    ? 'bg-[#3C87E9] border-[#3C87E9]' 
                    : 'border-gray-300'
                }`}
                onClick={toggleSelectAll}
              >
                {selectedIds.length === filtered.length && filtered.length > 0 && (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M10 3L4.5 8.5L2 6" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                )}
              </div>
              <span className="text-sm font-medium">{selectedIds.length} selected</span>
            </div>
            <button 
              onClick={cancelSelectMode}
              className="text-sm text-red-600 hover:text-red-600"
            >
              Cancel
            </button>
          </div>
        ) : (
          // সাধারণ মোডে
          <button 
            onClick={enableSelectMode}
            className="border h-10 px-4 rounded-lg flex items-center"
          >
            Select
          </button>
        )}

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
          <button
            onClick={() => setOpenFilter(true)}
            className="border h-10 px-4 rounded-lg flex items-center gap-2"
          >
            <Filter size={16} /> Filters
          </button>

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

          <button
            onClick={() => setOpenModal(true)}
            className="bg-[#3C87E9] text-white px-4 h-10 rounded-lg flex items-center gap-2"
          >
            <Plus size={16} /> Add Admin
          </button>
        </div>
      </div>

      {loading ? ( 
        <Skeleton />
      ) : filtered.length === 0 ? (
        /* ===== NO ADMIN FOUND UI ===== */
        <div className="bg-white rounded-xl py-32 flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
            <svg width="24" height="24" fill="none" stroke="#3C87E9" strokeWidth="2">
              <circle cx="12" cy="8" r="4"/>
              <path d="M4 20c2-4 14-4 16 0"/>
            </svg>
          </div>

          <h2 className="text-lg font-semibold mb-2">No admins found</h2>
          <p className="text-gray-500 text-sm max-w-md mb-5">
            There are currently no admins listed in the system. Add a new admin to get
            started with team management.
          </p>

          <button className="bg-[#3C87E9] text-white px-4 py-2 rounded-lg flex items-center gap-2">
            <Plus size={16} /> Add Admin
          </button>
        </div>
      ) : (
        <>
          {/* GRID */}
          {view === "grid" && (
            <div className="grid grid-cols-4 gap-6">
              {filtered.map((user) => (
                <div 
                  key={user.id} 
                  className={`bg-white border rounded-2xl p-6 flex flex-col gap-6 ${
                    isSelectMode ? 'cursor-pointer' : ''
                  } transition-all ${
                    isSelected(user.id) 
                      ? 'border-[#3C87E9] border-2 shadow-lg' 
                      : 'border-gray-300'
                  }`}
                  onClick={isSelectMode ? () => toggleSelect(user.id) : undefined}
                >
                  {/* চেকবক্স - শুধু সিলেক্ট মোডে দেখাবে */}
                  {isSelectMode && (
                    <div className="flex justify-end">
                      <div className={`w-5 h-5 rounded border flex items-center justify-center ${
                        isSelected(user.id) 
                          ? 'bg-[#3C87E9] border-[#3C87E9]' 
                          : 'border-gray-300'
                      }`}>
                        {isSelected(user.id) && (
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                            <path d="M10 3L4.5 8.5L2 6" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                          </svg>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="flex gap-3 items-center">
                    <Image
                      src={user.avatar}
                      alt={user.name}
                      width={40}
                      height={40}
                      className="rounded-full object-cover"
                    />
                    <div>
                      <p className="font-semibold text-[14px]">{user.name}</p>
                      <p className="text-[12px] text-gray-500">{user.email}</p>
                    </div>
                  </div>

                  <div className="border-b border-b-gray-300 pb-6 flex justify-between items-center">
                    <span className="font-semibold">{user.role}</span>
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(user.status)}`}>
                      {user.status}
                    </span>
                  </div>

                  <div className="flex justify-end gap-3">
                    <button 
                      className="bg-[#fafbfd] p-2 rounded-lg"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedUser({
                          id: user.id,
                          name: user.name,
                          email: user.email,
                          avatar: user.avatar,
                          role: user.role,
                          status: user.status,
                          permissions: {
                            active: true,
                            reports: false,
                            edit: false,
                            orders: false,
                          },
                        });
                        setOpenEdit(true);
                      }}
                    >
                      <Pencil size={16} className="cursor-pointer" />
                    </button>

                    <button 
                      className="bg-[#fafbfd] p-2 rounded-lg"
                      onClick={(e) => {
                        e.stopPropagation();
                        setDeleteUser({
                          id: user.id,
                          name: user.name,
                          email: user.email,
                          avatar: user.avatar,
                        });
                        setOpenDelete(true);
                      }}
                    >
                      <Trash2 size={18} className="text-red-500 cursor-pointer" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* LIST */}
          {view === "list" && (
            <div className="bg-white rounded-xl border overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr className="text-left">
                    {/* হেডারে চেকবক্স - শুধু সিলেক্ট মোডে দেখাবে */}
                    {isSelectMode && <th className="p-4 w-10"></th>}
                    <th className={isSelectMode ? "" : "p-4"}>Name</th>
                    <th>Role</th>
                    <th>Email</th>
                    <th>Status</th>
                    <th className="text-center">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filtered.map((u) => (
                    <tr 
                      key={u.id} 
                      className={`border-t ${
                        isSelectMode ? 'cursor-pointer hover:bg-gray-50' : ''
                      } ${
                        isSelected(u.id) ? 'bg-blue-50' : ''
                      }`}
                      onClick={isSelectMode ? () => toggleSelect(u.id) : undefined}
                    >
                      {/* চেকবক্স কলাম - শুধু সিলেক্ট মোডে দেখাবে */}
                      {isSelectMode && (
                        <td className="p-4">
                          <div className={`w-5 h-5 rounded border flex items-center justify-center ${
                            isSelected(u.id) 
                              ? 'bg-[#3C87E9] border-[#3C87E9]' 
                              : 'border-gray-300'
                          }`}>
                            {isSelected(u.id) && (
                              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                                <path d="M10 3L4.5 8.5L2 6" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                              </svg>
                            )}
                          </div>
                        </td>
                      )}
                      <td className={`flex items-center gap-3 py-4 ${!isSelectMode && 'pl-4'}`}>
                        <Image
                          src={u.avatar}
                          alt={u.name}
                          width={32}
                          height={32}
                          className="rounded-full object-cover"
                        />
                        {u.name}
                      </td>
                      <td>{u.role}</td>
                      <td>{u.email}</td>
                      <td>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(u.status)}`}>
                          {u.status}
                        </span>
                      </td>
                      <td className="text-center">
                        <div className="flex justify-center gap-3">
                          <Pencil
                            size={16}
                            className="cursor-pointer"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedUser({
                                id: u.id,
                                name: u.name,
                                email: u.email,
                                avatar: u.avatar,
                                role: u.role,
                                status: u.status,
                                permissions: {
                                  active: true,
                                  reports: false,
                                  edit: false,
                                  orders: false,
                                },
                              });
                              setOpenEdit(true);
                            }}
                          />

                          <Trash2
                            size={16}
                            className="text-red-500 cursor-pointer"
                            onClick={(e) => {
                              e.stopPropagation();
                              setDeleteUser({
                                id: u.id,
                                name: u.name,
                                email: u.email,
                                avatar: u.avatar,
                              });
                              setOpenDelete(true);
                            }}
                          />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}

      {/* PAGINATION */}
      {filtered.length > 0 && (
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
      )}

      {/* modals */}
      <Modal open={openModal} onClose={() => setOpenModal(false)} />

      <EditModal
        open={openEdit}
        user={selectedUser}
        onClose={() => setOpenEdit(false)}
        onSave={(updated) => {
          setUsers((prev) =>
            prev.map((u) =>
              u.id === updated.id
                ? { 
                    ...u, 
                    role: updated.role,
                    status: updated.status || u.status
                  }
                : u
            )
          );
        }}
      />

      <DeleteModal
        open={openDelete}
        user={deleteUser}
        onClose={() => setOpenDelete(false)}
        onDelete={(id) => {
          setUsers((prev) => prev.filter((u) => u.id !== id));
          setOpenDelete(false);
        }}
      />

      <FilterPanel 
        open={openFilter}
        onClose={() => setOpenFilter(false)}
      />
    </div>
  );
}







// "use client";

// import { useEffect, useState } from "react";
// import {
//   Search,
//   Filter,
//   Pencil,
//   Trash2,
//   LayoutGrid,
//   List,
//   Plus,
//   ChevronLeft,
//   ChevronRight,
//   Bell,
// } from "lucide-react";
// import Image from "next/image";
// import Skeleton from "@/components/Skeleton/Skeleton";
// import Modal from "@/components/AddAdminModal/AddModal";
// import EditModal, { AdminUser } from "@/components/AddAdminModal/EditModal";
// import DeleteModal, { DeleteUser } from "@/components/AddAdminModal/DeleteModal";
// import FilterPanel from "@/components/ManageUsers/Filters/FilterPanel";



// type Status = "Active" | "Suspended" | "Deactivated";

// interface User {
//   id: number;
//   name: string;
//   email: string;
//   role: string;
//   status: Status;
//   avatar: string; 
// }

// const usersData: User[] = [
//   { id: 1, name: "John Doe", email: "johndoe@gmail.com", role: "Super Admin", status: "Active", avatar: "/pic4.png" },
//   { id: 2, name: "Andrew Chen", email: "andrewchen@gmail.com", role: "Editor", status: "Active", avatar: "/pic1.png" },
//   { id: 3, name: "Aaliyah Johnson", email: "aliyah@gmail.com", role: "Viewer", status: "Suspended", avatar: "/pic3.png" },
//   { id: 4, name: "Kevin Harris", email: "kevin@gmail.com", role: "Admin", status: "Deactivated", avatar: "/pic4.png" },
//   { id: 5, name: "Ashley Brown", email: "ashley@gmail.com", role: "Editor", status: "Active", avatar: "/pic2.png" },
//   { id: 6, name: "John Doe", email: "johndoe@gmail.com", role: "Super Admin", status: "Active", avatar: "/pic4.png" },
//   { id: 7, name: "Andrew Chen", email: "andrewchen@gmail.com", role: "Editor", status: "Active", avatar: "/pic1.png" },
//   { id: 8, name: "Aaliyah Johnson", email: "aliyah@gmail.com", role: "Viewer", status: "Suspended", avatar: "/pic3.png" },
//   { id:9, name: "Andrew Chen", email: "andrewchen@gmail.com", role: "Editor", status: "Active", avatar: "/pic1.png" },
//   { id: 10, name: "Ashley Brown", email: "ashley@gmail.com", role: "Editor", status: "Active", avatar: "/pic2.png" },
//  { id: 11, name: "Aaliyah Johnson", email: "aliyah@gmail.com", role: "Viewer", status: "Suspended", avatar: "/pic3.png" },
//   { id: 12, name: "Ashley Brown", email: "ashley@gmail.com", role: "Editor", status: "Active", avatar: "/pic2.png" },
//   { id: 13, name: "John Doe", email: "johndoe@gmail.com", role: "Super Admin", status: "Active", avatar: "/pic4.png" },
//   { id: 14, name: "Andrew Chen", email: "andrewchen@gmail.com", role: "Editor", status: "Active", avatar: "/pic1.png" },
//   { id: 15, name: "Aaliyah Johnson", email: "aliyah@gmail.com", role: "Viewer", status: "Suspended", avatar: "/pic3.png" },
//   { id: 16, name: "Kevin Harris", email: "kevin@gmail.com", role: "Admin", status: "Deactivated", avatar: "/pic4.png" },

// ];


// // const usersData: User[] = [];


// export default function ManageUser() {
//   const [view, setView] = useState<"grid" | "list">("list");
//   const [search, setSearch] = useState("");
//   const [page, setPage] = useState(1);
//   const [loading, setLoading] = useState(true);
//   const [openModal, setOpenModal] = useState(false);
//   const [users, setUsers] = useState<User[]>(usersData);

// //   edit modal
// const [openEdit, setOpenEdit] = useState(false);
// const [selectedUser, setSelectedUser] = useState<AdminUser | null>(null);
// // delete modal
// const [openDelete, setOpenDelete] = useState(false);
// const [deleteUser, setDeleteUser] = useState<DeleteUser | null>(null);
// // filter
// const [openFilter, setOpenFilter] = useState(false);


//   useEffect(() => {
//   setTimeout(() => {
//     setLoading(false);
//   }, 1500);
// }, []);


//   const filtered = users.filter(
//     (u) =>
//       u.name.toLowerCase().includes(search.toLowerCase()) ||
//       u.email.toLowerCase().includes(search.toLowerCase())
//   );

//   const getStatusColor = (status: Status) => {
//     if (status === "Active") return "bg-[#dfffde] text-[#0b8406]";
//     if (status === "Suspended") return "bg-[#fff3de] text-[#cc8b35]";
//     if (status === "Deactivated") return "bg-[#ffdede] text-[#db1f35]";
//   };

//   return (
//     <div className="p-6 bg-[#f7f9fc] min-h-screen">

//       {/* HEADER */}
//       <header className="px-6 py-4 flex items-center justify-between">
//         <h1 className="text-2xl font-bold">Admin Management</h1>

//         <div className="flex items-center gap-4">
//           <button className="p-2 hover:bg-gray-100 rounded-lg relative">
//             <Bell className="w-5 h-5" />
//             <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
//           </button>

//           <div className="flex items-center gap-3 cursor-pointer">
//             <Image
//               src="/pic.png"
//               alt="profile"
//               width={40}
//               height={40}
//               className="rounded-full"
//             />
//             <div>
//               <div className="text-sm font-semibold">John Doe</div>
//               <div className="text-sm font-semibold">Admin</div>
              
//             </div>
//           </div>
//         </div>
//       </header>

//       {/* top bar */}
//       <div className="flex justify-between items-center gap-3 m-6">
//         <button className="border h-10 px-4 rounded-lg flex items-center">Select</button>

//         <div className="relative">
//           <Search size={18} className="absolute left-3 top-2.5 text-gray-400" />
//           <input
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             placeholder="Search by name or email"
//             className="pl-9 pr-3 h-10 border rounded-lg text-sm w-[260px]"
//           />
//         </div>

//         <div className="flex gap-3">
//           <button
//   onClick={() => setOpenFilter(true)}
//   className="border h-10 px-4 rounded-lg flex items-center gap-2"
// >
//   <Filter size={16} /> Filters
// </button>


//           <div className="flex border rounded-lg p-1">
//             <button
//               onClick={() => setView("grid")}
//               className={`px-4 py-1 rounded ${
//                 view === "grid" ? "bg-[#3C87E9] text-white" : ""
//               }`}
//             >
//               <LayoutGrid size={16} />
//             </button>

//             <button
//               onClick={() => setView("list")}
//               className={`px-4 py-1 rounded ${
//                 view === "list" ? "bg-[#3C87E9] text-white" : ""
//               }`}
//             >
//               <List size={16} />
//             </button>
//           </div>

//           <button
//   onClick={() => setOpenModal(true)}
//   className="bg-[#3C87E9] text-white px-4 h-10 rounded-lg flex items-center gap-2"
// >
//   <Plus size={16} /> Add Admin
// </button>

//         </div>
//       </div>



//   { loading ? ( <Skeleton></Skeleton>) :
//   filtered.length === 0 ? (

//   /* ===== NO ADMIN FOUND UI ===== */
//   <div className="bg-white rounded-xl py-32 flex flex-col items-center justify-center text-center">
    
//     <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
//       <svg width="24" height="24" fill="none" stroke="#3C87E9" strokeWidth="2">
//         <circle cx="12" cy="8" r="4"/>
//         <path d="M4 20c2-4 14-4 16 0"/>
//       </svg>
//     </div>

//     <h2 className="text-lg font-semibold mb-2">No admins found</h2>

//     <p className="text-gray-500 text-sm max-w-md mb-5">
//       There are currently no admins listed in the system. Add a new admin to get
//       started with team management.
//     </p>

//     <button className="bg-[#3C87E9] text-white px-4 py-2 rounded-lg flex items-center gap-2">
//       <Plus size={16} /> Add Admin
//     </button>
//   </div>

// ) :

//   ( 
//     <>
//   {/* GRID */}
//       {view === "grid" && (
//         <div className="grid grid-cols-4 gap-6">
//           {filtered.map((user) => (
//             <div key={user.id} className="bg-white border border-gray-300 rounded-2xl p-6 flex flex-col gap-6">

//               <div className="flex gap-3 items-center">
//                 <Image
//                   src={user.avatar}
//                   alt={user.name}
//                   width={40}
//                   height={40}
//                   className="rounded-full object-cover"
//                 />
//                 <div>
//                   <p className="font-semibold text-[14px]">{user.name}</p>
//                   <p className="text-[12px] text-gray-500">{user.email}</p>
//                 </div>
//               </div>

//               <div className="border-b border-b-gray-300 pb-6 flex justify-between items-center">
//                 <span className="font-semibold">{user.role}</span>

//                 <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(user.status)}`}>
//                   {user.status}
//                 </span>
//               </div>

//               <div className="flex justify-end gap-3">
//                 <button className="bg-[#fafbfd] p-2 rounded-lg">
//                   <Pencil
//   size={16}
//   className="cursor-pointer"
//   onClick={() => {
//     setSelectedUser({
//       id: user.id,
//       name: user.name,
//       email: user.email,
//       avatar: user.avatar,
//       role: user.role,
//       status: user.status,  
//       permissions: {
//         active: true,
//         reports: false,
//         edit: false,
//         orders: false,
//       },
//     });
//     setOpenEdit(true);
//   }}
// />
//                 </button>

//                 <button className="bg-[#fafbfd] p-2 rounded-lg">
//                   <Trash2
//   size={18}
//   className="text-red-500 cursor-pointer"
//   onClick={() => {
//     setDeleteUser({
//       id: user.id,
//       name: user.name,
//       email: user.email,
//       avatar: user.avatar,
//     });
//     setOpenDelete(true);
//   }}
// />

//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}

//       {/* LIST */}
//       {view === "list" && (
//         <div className="bg-white rounded-xl border overflow-hidden">
//           <table className="w-full text-sm">
//             <thead className="bg-gray-50">
//               <tr className="text-left">
//                 <th className="p-4">Name</th>
//                 <th>Role</th>
//                 <th>Email</th>
//                 <th>Status</th>
//                 <th className="text-center">Actions</th>
//               </tr>
//             </thead>

//             <tbody>
//               {filtered.map((u) => (
//                 <tr key={u.id} className="border-t">
//                   <td className="p-4 flex items-center gap-3">
//                     <Image
//                       src={u.avatar}
//                       alt={u.name}
//                       width={32}
//                       height={32}
//                       className="rounded-full object-cover"
//                     />
//                     {u.name}
//                   </td>

//                   <td>{u.role}</td>
//                   <td>{u.email}</td>

//                   <td>
//                     <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(u.status)}`}>
//                       {u.status}
//                     </span>
//                   </td>

//                   <td className="text-center">
//                     <div className="flex justify-center gap-3">
//                         {/* edit icon */}
//                       <Pencil
//   size={16}
//   className="cursor-pointer"
//   onClick={() => {
//     setSelectedUser({
//       id: u.id,
//       name: u.name,
//       email: u.email,
//       avatar: u.avatar,
//       role: u.role,
//       status: u.status,  
//       permissions: {
//         active: true,
//         reports: false,
//         edit: false,
//         orders: false,
//       },
//     });
//     setOpenEdit(true);
//   }}
// />

// {/* delete icon */}
// <Trash2
//   size={16}
//   className="text-red-500 cursor-pointer"
//   onClick={() => {
//     setDeleteUser({
//       id: u.id,
//       name: u.name,
//       email: u.email,
//       avatar: u.avatar,
//     });
//     setOpenDelete(true);
//   }}
// />

//       </div>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}


//     </>

// )}




// {/* PAGINATION */}
// {filtered.length > 0 && (
//   <div className="flex justify-center gap-2 mt-8">
//     <button className="w-9 h-9 border rounded-lg flex items-center justify-center">
//       <ChevronLeft size={16} />
//     </button>

//     {[1, 2, 3, 4, 5].map((n) => (
//       <button
//         key={n}
//         onClick={() => setPage(n)}
//         className={`w-9 h-9 rounded-lg ${
//           page === n ? "bg-[#3C87E9] text-white" : "border"
//         }`}
//       >
//         {n}
//       </button>
//     ))}

//     <button className="w-9 h-9 border rounded-lg flex items-center justify-center">
//       <ChevronRight size={16} />
//     </button>
//   </div>
// )}




// {/* modals*/}

// {/* add admin modal */}
// <Modal open={openModal} onClose={() => setOpenModal(false)} />

//     {/* edit modal */}
// <EditModal
//   open={openEdit}
//   user={selectedUser}
//   onClose={() => setOpenEdit(false)}
//   onSave={(updated) => {
//     setUsers((prev) =>
//       prev.map((u) =>
//         u.id === updated.id
//           ? { 
//               ...u, 
//               role: updated.role,
//               status: updated.status || u.status
//             }
//           : u
//       )
//     );
//   }}
// />

// {/* delete modal */}
// <DeleteModal
//   open={openDelete}
//   user={deleteUser}
//   onClose={() => setOpenDelete(false)}
//   onDelete={(id) => {
//     setUsers((prev) => prev.filter((u) => u.id !== id));
//     setOpenDelete(false);
//   }}
// />

// <FilterPanel 
//  open={openFilter}
//   onClose={() => setOpenFilter(false)}
//   />

//     </div>
//   );
// }
