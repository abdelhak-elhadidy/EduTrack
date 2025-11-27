"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts"

const attendanceData = [
  { month: "Jan", attendance: 92, target: 95 },
  { month: "Feb", attendance: 88, target: 95 },
  { month: "Mar", attendance: 94, target: 95 },
  { month: "Apr", attendance: 91, target: 95 },
  { month: "May", attendance: 96, target: 95 },
  { month: "Jun", attendance: 93, target: 95 },
]

const performanceData = [
  { grade: "A", students: 120 },
  { grade: "B", students: 280 },
  { grade: "C", students: 450 },
  { grade: "D", students: 180 },
  { grade: "F", students: 45 },
]

export default function ReportsPage() {
  return (
    <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">System Reports</h1>
          <p className="text-muted-foreground">Analytics and performance metrics</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Attendance Trends</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={attendanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis stroke="var(--color-muted-foreground)" />
                  <YAxis stroke="var(--color-muted-foreground)" />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="attendance" stroke="var(--color-primary)" strokeWidth={2} />
                  <Line
                    type="monotone"
                    dataKey="target"
                    stroke="var(--color-accent)"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Grade Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis stroke="var(--color-muted-foreground)" />
                  <YAxis stroke="var(--color-muted-foreground)" />
                  <Tooltip />
                  <Bar dataKey="students" fill="var(--color-primary)" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>  )
}
