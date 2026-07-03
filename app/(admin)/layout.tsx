import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "../globals.css"
import Sidebar from "@/components/Sidebar"
import { RoleProvider } from "@/components/context/RoleContext"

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
    <html lang="en">
      <body className={inter.className}>

        {/* Role Context Provider */}
        <RoleProvider>

          <div className="flex min-h-screen bg-gray-50">

            {/* Sidebar */}
            <div className="p-6">
              <Sidebar />
            </div>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto px-3 py-6 pb-8">
              {children}
            </main>

          </div>

        </RoleProvider>

      </body>
    </html>
  )
}
