"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { StatCard, PageHeader } from "@/components/core/common-components"
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import Link from "next/link"

const performanceData = [
  { month: "Jan", score: 75 },
  { month: "Feb", score: 78 },
  { month: "Mar", score: 82 },
  { month: "Apr", score: 85 },
  { month: "May", score: 88 },
  { month: "Jun", score: 90 },
]

const subjectScores = [
  { subject: "Math", score: 92 },
  { subject: "English", score: 88 },
  { subject: "Science", score: 85 },
  { subject: "History", score: 80 },
]

export default function ParentDashboard() {
  return (
    <div className="space-y-8">
        <PageHeader
          title="Welcome, Parent"
          description="Monitor your child's academic progress and real-time location"
        />

        <div className="grid md:grid-cols-4 gap-6">
          <StatCard label="Overall Grade" value="A-" icon="📊" />
          <StatCard label="Attendance" value="96%" icon="✓" trend={{ value: "4%", isPositive: true }} />
          <StatCard label="Safety Status" value="Safe" icon="🛡️" />
          <StatCard label="Class Rank" value="3/45" icon="🏆" />
        </div>

        <Card className="transition-smooth hover:shadow-md bg-linear-to-r from-primary/10 to-accent/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span>🚌</span> Real-Time Bus Tracking
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Bus Status</p>
                <p className="text-lg font-semibold text-green-600">On Route</p>
                <p className="text-xs text-muted-foreground mt-1">BUS-101 • Mr. Ahmed Khan</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Current Location</p>
                <p className="text-lg font-semibold">Main Street</p>
                <p className="text-xs text-muted-foreground mt-1">45 km/h • Moving</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Estimated Arrival</p>
                <p className="text-lg font-semibold text-primary">3:45 PM</p>
                <Link href="/parent/bus-tracking">
                  <button className="text-xs text-primary hover:underline mt-1">View Live Map</button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="transition-smooth hover:shadow-md">
            <CardHeader>
              <CardTitle>Performance Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis stroke="var(--muted-foreground)" />
                  <YAxis stroke="var(--muted-foreground)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--card)",
                      border: "1px solid var(--border)",
                      borderRadius: "12px",
                    }}
                    labelStyle={{ color: "var(--foreground)" }}
                  />
                  <Line type="monotone" dataKey="score" stroke="var(--primary)" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="transition-smooth hover:shadow-md">
            <CardHeader>
              <CardTitle>Subject Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={subjectScores}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis stroke="var(--muted-foreground)" />
                  <YAxis stroke="var(--muted-foreground)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--card)",
                      border: "1px solid var(--border)",
                      borderRadius: "12px",
                    }}
                    labelStyle={{ color: "var(--foreground)" }}
                  />
                  <Bar dataKey="score" fill="var(--primary)" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <Card className="transition-smooth hover:shadow-md">
          <CardHeader>
            <CardTitle>Recent Alerts & Notifications</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { type: "success", message: "Great attendance this week - 5/5 days present", icon: "✓" },
              { type: "info", message: "New assignment posted in Mathematics", icon: "📝" },
              { type: "warning", message: "Upcoming exam in History on June 15", icon: "⏰" },
            ].map((alert, index) => (
              <div
                key={index}
                className={`p-3 rounded-lg border-l-4 flex items-start gap-3 ${
                  alert.type === "success"
                    ? "bg-green-500/10 border-green-500 text-green-700 dark:text-green-400"
                    : alert.type === "warning"
                      ? "bg-yellow-500/10 border-yellow-500 text-yellow-700 dark:text-yellow-400"
                      : "bg-blue-500/10 border-blue-500 text-blue-700 dark:text-blue-400"
                }`}
              >
                <span className="text-lg mt-0.5">{alert.icon}</span>
                <p className="text-sm">{alert.message}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          <Link href="/parent/bus-tracking">
            <button className="w-full p-4 rounded-xl bg-primary/10 hover:bg-primary/20 text-primary transition-smooth font-semibold text-left hover-lift">
              → Track Bus Location in Real-Time
            </button>
          </Link>
          <Link href="/parent/notifications">
            <button className="w-full p-4 rounded-xl bg-accent/10 hover:bg-accent/20 text-accent transition-smooth font-semibold text-left hover-lift">
              → View All Notifications
            </button>
          </Link>
        </div>
      </div>  )
}
