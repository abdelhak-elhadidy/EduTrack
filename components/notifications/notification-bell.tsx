"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { notificationService, type Notification } from "@/lib/notifications"

interface NotificationBellProps {
  userId: string
}

export function NotificationBell({ userId }: NotificationBellProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [unreadCount, setUnreadCount] = useState(0)

  useEffect(() => {
    // Load notifications
    const userNotifications = notificationService.getUserNotifications(userId, 10)
    setNotifications(userNotifications)
    setUnreadCount(notificationService.getUnreadCount(userId))

    // Simulate real-time updates
    const interval = setInterval(() => {
      const updated = notificationService.getUserNotifications(userId, 10)
      setNotifications(updated)
      setUnreadCount(notificationService.getUnreadCount(userId))
    }, 5000)

    return () => clearInterval(interval)
  }, [userId])

  const handleMarkAsRead = (notificationId: string) => {
    notificationService.markAsRead(userId, notificationId)
    setUnreadCount(notificationService.getUnreadCount(userId))
  }

  const handleMarkAllAsRead = () => {
    notificationService.markAllAsRead(userId)
    setUnreadCount(0)
  }

  const getNotificationIcon = (type: string) => {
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

  return (
    <div className="relative">
      <Button onClick={() => setIsOpen(!isOpen)} variant="ghost" className="relative text-foreground hover:bg-muted">
        🔔
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </Button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-card border border-border rounded-lg shadow-lg z-50">
          <div className="p-4 border-b border-border flex justify-between items-center">
            <h3 className="font-semibold text-foreground">Notifications</h3>
            {unreadCount > 0 && (
              <Button
                onClick={handleMarkAllAsRead}
                size="sm"
                variant="ghost"
                className="text-xs text-primary hover:bg-muted"
              >
                Mark all read
              </Button>
            )}
          </div>

          <div className="max-h-96 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="p-4 text-center text-muted-foreground">No notifications</div>
            ) : (
              notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`p-3 border-b border-border hover:bg-muted cursor-pointer transition-colors ${
                    !notification.read ? "bg-primary/5" : ""
                  }`}
                  onClick={() => handleMarkAsRead(notification.id)}
                >
                  <div className="flex gap-2">
                    <span className="text-lg">{getNotificationIcon(notification.type)}</span>
                    <div className="flex-1">
                      <p className="font-semibold text-sm text-foreground">{notification.title}</p>
                      <p className="text-xs text-muted-foreground mt-1">{notification.message}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(notification.timestamp).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="p-3 border-t border-border">
            <Button
              onClick={() => setIsOpen(false)}
              variant="ghost"
              className="w-full text-sm text-primary hover:bg-muted"
            >
              View all notifications
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
