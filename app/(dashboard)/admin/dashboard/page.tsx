"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { StatCard } from "@/components/ui/stat-card-modern"
import { ActionCard } from "@/components/ui/action-card"
import { SectionHeader } from "@/components/ui/section-header"
import { StatusBadge } from "@/components/ui/status-badge"
import { InfoRow } from "@/components/ui/info-row"
import { Button } from "@/components/ui/button"
import {
  School,
  Users,
  GraduationCap,
  AlertTriangle,
  Settings,
  FileText,
  TrendingUp,
  Plus
} from "lucide-react"

export default function AdminDashboard() {
  const stats = [
    {
      label: "Total Schools",
      value: "12",
      icon: School,
      trend: { value: 8.2, isPositive: true }
    },
    {
      label: "Total Teachers",
      value: "156",
      icon: Users,
      trend: { value: 3.4, isPositive: true }
    },
    {
      label: "Total Students",
      value: "2,340",
      icon: GraduationCap,
      trend: { value: 12.5, isPositive: true }
    },
    {
      label: "At Risk Students",
      value: "87",
      icon: AlertTriangle,
      trend: { value: -5.2, isPositive: false }
    },
  ]

  const quickActions = [
    { title: "Manage Schools", description: "View and edit school information", href: "/admin/schools", icon: School },
    { title: "Manage Teachers", description: "Teacher profiles and assignments", href: "/admin/teachers", icon: Users },
    { title: "Manage Students", description: "Student records and enrollment", href: "/admin/students", icon: GraduationCap },
    { title: "AI Risk Analysis", description: "Student risk assessment dashboard", href: "/admin/risk-analysis", icon: TrendingUp },
  ]

  const systemStatus = [
    { name: "Database", status: "Online", variant: "success" as const },
    { name: "API Server", status: "Online", variant: "success" as const },
    { name: "Authentication", status: "Online", variant: "success" as const },
    { name: "Notifications", status: "Online", variant: "success" as const },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <SectionHeader
        title="Admin Dashboard"
        description="Welcome to the administration panel. Manage schools, teachers, and students from here."
        action={
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            New Entry
          </Button>
        }
      />

      {/* Stats Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      {/* Quick Actions & System Status */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Quick Actions */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold tracking-tight">Quick Actions</h3>
          <div className="grid gap-3">
            {quickActions.map((action) => (
              <ActionCard key={action.href} {...action} />
            ))}
          </div>
        </div>

        {/* System Status */}
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5 text-primary" />
              System Status
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-1">
            {systemStatus.map((item) => (
              <InfoRow
                key={item.name}
                label={item.name}
                value={<StatusBadge status={item.status} variant={item.variant} />}
              />
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-primary" />
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-1">
            <InfoRow label="New student enrolled" value="2 hours ago" />
            <InfoRow label="Teacher profile updated" value="5 hours ago" />
            <InfoRow label="School added to system" value="1 day ago" />
            <InfoRow label="Risk analysis completed" value="2 days ago" />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
