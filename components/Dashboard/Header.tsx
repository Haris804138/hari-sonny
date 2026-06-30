"use client"

import { Search, Bell } from "lucide-react"
import Image from "next/image"


export default function Header() {
  return (
    <header className=" px-6 py-4 flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-sm text-gray-500">Business performance overview</p>
      </div>

      <div className="flex items-center gap-4">
        {/* Search Box */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search" 
            className="pl-10 pr-4 py-2 border border-gray-400 rounded-lg w-82 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Notification Bell */}
        <button className="p-2 hover:bg-gray-100 rounded-lg relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-3 cursor-pointer">
          <div className="w-10 h-10rounded-full flex items-center justify-center font-semibold">
            <Image
               src='/pic1.png'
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
  )
}