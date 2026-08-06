import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "../globals.css"
import Sidebar from "@/components/Sidebar"
import { RoleProvider } from "@/components/context/RoleContext"
import { ThemeProvider } from "@/components/context/ThemeContext"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Sonny Admin Dashboard",
  description: "Admin dashboard for business management",
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <RoleProvider>
      <ThemeProvider>
        <div className="flex h-screen bg-gray-50 dark:bg-slate-950 dark:text-slate-100">

          {/* Sidebar */}
          <Sidebar />

          {/* Main Content */}
          <main className="flex-1 h-screen overflow-y-auto px-6 py-6 pb-8">
            {children}
          </main>

        </div>
      </ThemeProvider>
    </RoleProvider>
  )
}
