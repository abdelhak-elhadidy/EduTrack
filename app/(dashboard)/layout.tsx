"use client"

import { usePathname } from "next/navigation"
import { Sidebar } from "@/components/layout/sidebar"
import { adminSidebarItems, teacherSidebarItems, studentSidebarItems, parentSidebarItems } from "@/lib/constants/sidebar-items"

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const pathname = usePathname()

    // Determine which sidebar items to show based on current route
    const getSidebarConfig = () => {
        if (pathname.startsWith("/admin")) {
            return { items: adminSidebarItems, title: "Admin Panel" }
        } else if (pathname.startsWith("/teacher")) {
            return { items: teacherSidebarItems, title: "Teacher Portal" }
        } else if (pathname.startsWith("/student")) {
            return { items: studentSidebarItems, title: "Student Portal" }
        } else if (pathname.startsWith("/parent")) {
            return { items: parentSidebarItems, title: "Parent Portal" }
        }
        // Default fallback
        return { items: adminSidebarItems, title: "Dashboard" }
    }

    const { items, title } = getSidebarConfig()

    return (
        <Sidebar items={items} title={title}>
            {children}
        </Sidebar>
    )
}
