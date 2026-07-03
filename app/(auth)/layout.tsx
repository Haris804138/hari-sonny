import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "../globals.css"
import { RoleProvider } from "@/components/context/RoleContext"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Sonny Admin Dashboard",
  description: "Admin dashboard for business management",
}

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <RoleProvider>
          {children}
        </RoleProvider>
      </body>
    </html>
  )
}
