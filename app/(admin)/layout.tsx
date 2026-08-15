import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "../globals.css"
import Sidebar from "@/components/Sidebar"
import { RoleProvider } from "@/components/context/RoleContext"
import AuthGuard from "@/components/AuthGuard"
import PageTransition from "@/components/ui/PageTransition"
import { ToastProvider } from "@/components/ui/Toast"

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
      <AuthGuard>
        <ToastProvider>
          <div className={`${inter.className} flex min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50`}>

            {/* Sidebar — sticky so it stays in view while content scrolls */}
            <div className="sticky top-0 h-screen shrink-0 p-4">
              <Sidebar />
            </div>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto px-3 py-6 pb-8">
              <PageTransition>{children}</PageTransition>
            </main>

          </div>
        </ToastProvider>
      </AuthGuard>
    </RoleProvider>
  )
}
