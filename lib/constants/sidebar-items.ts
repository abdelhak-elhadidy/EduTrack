// Shared sidebar navigation items for different user roles

import type { UserRole } from "@/lib/helpers/role-access"
import type { LucideIcon } from "lucide-react"
import {
  LayoutDashboard,
  School,
  Users,
  GraduationCap,
  FileText,
  Settings,
  ClipboardList,
  CheckSquare,
  TrendingUp,
  BookOpen,
  Bus,
  Bell,
  Inbox,
} from "lucide-react"

interface SidebarItem {
  label: string
  href: string
  icon: LucideIcon
  role: UserRole
}

export const adminSidebarItems: SidebarItem[] = [
    { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard, role: "admin" },
    { label: "Schools", href: "/admin/schools", icon: School, role: "admin" },
    { label: "School Requests", href: "/admin/school-requests", icon: Inbox, role: "admin" },
    { label: "Teachers", href: "/admin/teachers", icon: Users, role: "admin" },
    { label: "Students", href: "/admin/students", icon: GraduationCap, role: "admin" },
    { label: "Reports", href: "/admin/reports", icon: FileText, role: "admin" },
    { label: "Settings", href: "/admin/settings", icon: Settings, role: "admin" },
]

export const teacherSidebarItems: SidebarItem[] = [
    { label: "Dashboard", href: "/teacher/dashboard", icon: LayoutDashboard, role: "teacher" },
    { label: "Students", href: "/teacher/students", icon: GraduationCap, role: "teacher" },
    { label: "Lessons", href: "/teacher/lessons", icon: BookOpen, role: "teacher" },
    { label: "Assignments", href: "/teacher/assignments", icon: FileText, role: "teacher" },
    { label: "Grades", href: "/teacher/grades", icon: ClipboardList, role: "teacher" },
    { label: "Attendance", href: "/teacher/attendance", icon: CheckSquare, role: "teacher" },
    { label: "Reports", href: "/teacher/reports", icon: TrendingUp, role: "teacher" },
]

export const studentSidebarItems: SidebarItem[] = [
    { label: "Dashboard", href: "/student/dashboard", icon: LayoutDashboard, role: "student" },
    { label: "Grades", href: "/student/grades", icon: ClipboardList, role: "student" },
    { label: "Attendance", href: "/student/attendance", icon: CheckSquare, role: "student" },
    { label: "Performance", href: "/student/performance", icon: TrendingUp, role: "student" },
    { label: "Resources", href: "/student/resources", icon: BookOpen, role: "student" },
]

export const parentSidebarItems: SidebarItem[] = [
    { label: "Dashboard", href: "/parent/dashboard", icon: LayoutDashboard, role: "parent" },
    { label: "Child Progress", href: "/parent/progress", icon: TrendingUp, role: "parent" },
    { label: "Attendance", href: "/parent/attendance", icon: CheckSquare, role: "parent" },
    { label: "Bus Tracking", href: "/parent/bus-tracking", icon: Bus, role: "parent" },
    { label: "Notifications", href: "/parent/notifications", icon: Bell, role: "parent" },
]
