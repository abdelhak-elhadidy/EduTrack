"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState } from "react"

interface Notification {
  id: string
  type: "alert" | "info" | "success" | "warning"
  title: string
  message: string
  timestamp: string
  read: boolean
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      type: "success",
      title: "Great Attendance",
      message: "Your child has maintained 96% attendance this month",
      timestamp: "2 hours ago",
      read: false,
    },
    {
      id: "2",
      type: "info",
      title: "New Assignment",
      message: "Mathematics assignment posted for Chapter 5",
      timestamp: "4 hours ago",
      read: false,
    },
    {
      id: "3",
      type: "warning",
      title: "Upcoming Exam",
      message: "History exam scheduled for June 15, 2025",
      timestamp: "1 day ago",
      read: true,
    },
    {
      id: "4",
      type: "alert",
      title: "Bus Delayed",
      message: "School bus BUS-101 is running 10 minutes late",
      timestamp: "2 days ago",
      read: true,
    },
    {
      id: "5",
      type: "success",
      title: "Exam Results",
      message: "Mathematics exam results: 92/100 (A)",
      timestamp: "3 days ago",
      read: true,
    },
  ])

  const handleMarkAsRead = (id: string) => {
    setNotifications(notifications.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  const handleClearAll = () => {
    setNotifications([])
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "success":
        return "✅"
      case "info":
        return "ℹ️"
      case "warning":
        return "⚠️"
      case "alert":
        return "🔴"
      default:
        return "📢"
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "success":
        return "bg-green-50 border-l-4 border-green-500"
      case "info":
        return "bg-blue-50 border-l-4 border-blue-500"
      case "warning":
        return "bg-yellow-50 border-l-4 border-yellow-500"
      case "alert":
        return "bg-red-50 border-l-4 border-red-500"
      default:
        return "bg-gray-50 border-l-4 border-gray-500"
    }
  }

  return (
    <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Notifications</h1>
            <p className="text-muted-foreground">Stay updated with important school alerts</p>
          </div>
          {notifications.length > 0 && (
            <Button onClick={handleClearAll} variant="outline" className="border-border text-foreground bg-transparent">
              Clear All
            </Button>
          )}
        </div>

        {notifications.length === 0 ? (
          <Card className="border-border">
            <CardContent className="pt-12 pb-12 text-center">
              <p className="text-2xl mb-2">📭</p>
              <p className="text-foreground font-semibold">No notifications</p>
              <p className="text-muted-foreground text-sm">You're all caught up!</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {notifications.map((notification) => (
              <Card
                key={notification.id}
                className={`border-border ${!notification.read ? "ring-1 ring-primary" : ""}`}
              >
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4 flex-1">
                      <span className="text-2xl">{getTypeIcon(notification.type)}</span>
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground">{notification.title}</h3>
                        <p className="text-sm text-muted-foreground mt-1">{notification.message}</p>
                        <p className="text-xs text-muted-foreground mt-2">{notification.timestamp}</p>
                      </div>
                    </div>
                    {!notification.read && (
                      <Button
                        onClick={() => handleMarkAsRead(notification.id)}
                        size="sm"
                        variant="outline"
                        className="border-border text-foreground"
                      >
                        Mark Read
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>  )
}
