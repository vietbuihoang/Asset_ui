"use client"

import { AppSidebar } from "@/components/app-sidebar"
import { AppHeader } from "@/components/app-header"
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { usePathname } from "next/navigation"
import type { CSSProperties, ReactNode } from "react"

export default function DashboardLayout({
  children,
}: {
  children: ReactNode
}) {
  const pathname = usePathname()
  const isModuleHub = pathname === "/dashboard"

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "22rem",
        } as CSSProperties
      }
    >
      {!isModuleHub ? <AppSidebar /> : null}
      <SidebarInset className="min-w-0 flex-1 overflow-hidden">
        {!isModuleHub ? <AppHeader /> : null}
        <main className={isModuleHub ? "min-w-0 flex-1 overflow-auto" : "min-w-0 flex-1 overflow-auto bg-[#F5F7FA] p-4 md:p-5"}>
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
