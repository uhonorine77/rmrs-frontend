"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { Sidebar } from "@/components/dashboard/sidebar"
import { useRouter } from "next/navigation"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const [userRole, setUserRole] = useState<"JOBSEEKER" | "JOBPROVIDER" | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem("auth_token")
    const role = localStorage.getItem("user_role") as "JOBSEEKER" | "JOBPROVIDER"

    if (!token) {
      router.push("/auth/login")
      return
    }

    setUserRole(role || "JOBSEEKER")
    setIsLoading(false)
  }, [router])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  if (!userRole) {
    return null
  }

  // --- START OF UPDATED STRUCTURE ---
  return (
    <div className="min-h-screen w-full bg-background flex">
      {/* Sidebar is now a direct child of the flex container */}
      <Sidebar userRole={userRole} />

      {/* 
        Main content area that grows to fill remaining space.
        We add a left margin on large screens to account for the sidebar's width.
        This is a common pattern with fixed-width sidebars in flex layouts.
      */}
      <div className="flex-1 lg:ml-56">
        <main className="p-6 lg:p-8">{children}</main>
      </div>
    </div>
  )
  // --- END OF UPDATED STRUCTURE ---
}