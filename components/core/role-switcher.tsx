"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { ChevronDown } from "lucide-react"

const ROLES = [
  { id: "admin", label: "Admin Dashboard", path: "/admin/dashboard" },
  { id: "teacher", label: "Teacher Dashboard", path: "/teacher/dashboard" },
  { id: "parent", label: "Parent Portal", path: "/parent/dashboard" },
  { id: "student", label: "Student Dashboard", path: "/student/dashboard" },
]

export function RoleSwitcher() {
  const router = useRouter()
  const currentRole = localStorage.getItem("role") || "admin"
  const currentLabel = ROLES.find((r) => r.id === currentRole)?.label || "Dashboard"

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="gap-2 bg-transparent">
          {currentLabel}
          <ChevronDown size={16} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {ROLES.map((role) => (
          <DropdownMenuItem
            key={role.id}
            onClick={() => {
              localStorage.setItem("role", role.id)
              router.push(role.path)
            }}
          >
            {role.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
