import type { ReactNode } from "react"
import { Sidebar } from "./sidebar"
import type { UserRole } from "@/lib/helpers/role-access"

interface DashboardLayoutProps {
  children: ReactNode
  sidebarItems: Array<{ label: string; href: string; icon?: string; role?: UserRole }>
  title: string
}

export function DashboardLayout({ children, sidebarItems, title }: DashboardLayoutProps) {
  return (
    <Sidebar items={sidebarItems} title={title}>
      {children}
    </Sidebar>
  )
}
