"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const monthlyAttendance = [
  { month: "Jan", present: 18, absent: 2, late: 0 },
  { month: "Feb", present: 17, absent: 1, late: 2 },
  { month: "Mar", present: 19, absent: 0, late: 1 },
  { month: "Apr", present: 18, absent: 1, late: 1 },
  { month: "May", present: 20, absent: 0, late: 0 },
  { month: "Jun", present: 19, absent: 0, late: 1 },
]

export default function AttendancePage() {
  const totalDays = 111
  const presentDays = 111
  const absentDays = 4
  const lateDays = 5
  const attendancePercentage = ((presentDays / totalDays) * 100).toFixed(1)

  return (
    <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Attendance Overview</h1>
          <p className="text-muted-foreground">Monitor your child's school attendance</p>
        </div>

        <div className="grid md:grid-cols-4 gap-4">
          {[
            { label: "Total Days", value: totalDays, color: "text-primary" },
            { label: "Present", value: presentDays, color: "text-green-600" },
            { label: "Absent", value: absentDays, color: "text-red-600" },
            { label: "Late", value: lateDays, color: "text-yellow-600" },
          ].map((stat) => (
            <Card key={stat.label} className="border-border">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.label}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Attendance Percentage</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <div className="bg-muted rounded-full h-4">
                  <div
                    className="bg-primary h-4 rounded-full transition-all"
                    style={{ width: `${attendancePercentage}%` }}
                  ></div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-primary">{attendancePercentage}%</p>
                <p className="text-sm text-muted-foreground">Excellent</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Monthly Attendance</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyAttendance}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <Tooltip />
                <Bar dataKey="present" fill="var(--color-primary)" name="Present" />
                <Bar dataKey="absent" fill="var(--color-destructive)" name="Absent" />
                <Bar dataKey="late" fill="var(--color-accent)" name="Late" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>  )
}
