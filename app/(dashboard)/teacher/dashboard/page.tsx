"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { StatCard, ActionListItem, PageHeader } from "@/components/core/common-components"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import Link from "next/link"

const classPerformanceData = [
  { name: "Class A", average: 82, target: 85 },
  { name: "Class B", average: 78, target: 85 },
  { name: "Class C", average: 88, target: 85 },
  { name: "Class D", average: 75, target: 85 },
]

const studentEngagementData = [
  { name: "High", value: 45, color: "#10b981" },
  { name: "Medium", value: 35, color: "#f59e0b" },
  { name: "Low", value: 20, color: "#ef4444" },
]

const performanceTrendData = [
  { week: "Week 1", avg: 75 },
  { week: "Week 2", avg: 77 },
  { week: "Week 3", avg: 79 },
  { week: "Week 4", avg: 81 },
  { week: "Week 5", avg: 82 },
]

const atRiskStudents = [
  { id: 1, name: "Alex Johnson", grade: "65%", reason: "Low attendance", status: "critical" },
  { id: 2, name: "Jordan Smith", grade: "72%", reason: "Declining grades", status: "high" },
  { id: 3, name: "Casey Brown", grade: "68%", reason: "Missing assignments", status: "high" },
]

export default function TeacherDashboard() {
  return (
    <div className="space-y-8">
        {/* Header */}
        <PageHeader
          title="Teacher Dashboard"
          description="Manage your classes and track student performance"
        />

        <div className="grid md:grid-cols-4 gap-6">
          <StatCard label="Classes" value="4" icon="📚" />
          <StatCard label="Total Students" value="120" icon="👨‍🎓" />
          <StatCard label="Avg Attendance" value="94%" icon="✓" trend={{ value: "2.3%", isPositive: true }} />
          <StatCard label="At Risk" value="12" icon="⚠️" trend={{ value: "3", isPositive: false }} />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Class Performance */}
          <Card className="transition-smooth hover:shadow-md">
            <CardHeader>
              <CardTitle>Class Performance Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={classPerformanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="name" stroke="var(--muted-foreground)" />
                  <YAxis stroke="var(--muted-foreground)" />
                  <Tooltip
                    contentStyle={{ backgroundColor: "var(--card)", border: "1px solid var(--border)", borderRadius: "12px" }}
                    labelStyle={{ color: "var(--foreground)" }}
                  />
                  <Bar dataKey="average" fill="var(--color-primary)" name="Current Average" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="target" fill="var(--color-accent)" name="Target" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Student Engagement Distribution */}
          <Card className="transition-smooth hover:shadow-md">
            <CardHeader>
              <CardTitle>Student Engagement Levels</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={studentEngagementData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={90}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {studentEngagementData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: "var(--card)", border: "1px solid var(--border)", borderRadius: "12px" }}
                    labelStyle={{ color: "var(--foreground)" }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Performance Trend */}
        <Card className="transition-smooth hover:shadow-md">
          <CardHeader>
            <CardTitle>Performance Trend (Last 5 Weeks)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={performanceTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="week" stroke="var(--muted-foreground)" />
                <YAxis stroke="var(--muted-foreground)" domain={[0, 100]} />
                <Tooltip
                  contentStyle={{ backgroundColor: "var(--card)", border: "1px solid var(--border)", borderRadius: "12px" }}
                  labelStyle={{ color: "var(--foreground)" }}
                />
                <Line
                  type="monotone"
                  dataKey="avg"
                  stroke="var(--color-primary)"
                  strokeWidth={3}
                  dot={{ fill: "var(--color-primary)", r: 5 }}
                  activeDot={{ r: 7 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-8">
          {/* At Risk Students */}
          <Card className="transition-smooth hover:shadow-md">
            <CardHeader>
              <CardTitle>Students Needing Attention</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {atRiskStudents.map((student) => (
                <div key={student.id} className="p-4 rounded-xl bg-muted/50 border border-border transition-smooth hover:bg-muted">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-semibold text-foreground">{student.name}</p>
                      <p className="text-sm text-muted-foreground mt-0.5">{student.reason}</p>
                    </div>
                    <span
                      className={`text-xs font-medium px-2.5 py-1 rounded-lg ${
                        student.status === "critical"
                          ? "bg-destructive/20 text-destructive"
                          : "bg-yellow-500/20 text-yellow-700 dark:text-yellow-500"
                      }`}
                    >
                      {student.status.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-sm text-foreground/80">Current Grade: <span className="font-medium">{student.grade}</span></p>
                </div>
              ))}
              <Link href="/teacher/students">
                <button className="w-full mt-2 px-4 py-3 rounded-xl bg-accent/10 hover:bg-accent/20 text-accent transition-smooth text-sm font-medium">
                  View All Students
                </button>
              </Link>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="transition-smooth hover:shadow-md">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link href="/teacher/lessons">
                <ActionListItem icon="📚">Upload Lesson</ActionListItem>
              </Link>
              <Link href="/teacher/assignments">
                <ActionListItem icon="📝">Create Assignment</ActionListItem>
              </Link>
              <Link href="/teacher/attendance">
                <ActionListItem icon="✓">Mark Attendance</ActionListItem>
              </Link>
              <Link href="/teacher/grades">
                <ActionListItem icon="📊">Update Grades</ActionListItem>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>  )
}
