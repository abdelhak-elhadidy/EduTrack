// Real-time notification system

export type NotificationType = "alert" | "info" | "success" | "warning"
export type NotificationCategory =
  | "attendance"
  | "grades"
  | "assignment"
  | "exam"
  | "bus"
  | "risk"
  | "system"
  | "parent"

export interface Notification {
  id: string
  userId: string
  title: string
  message: string
  type: NotificationType
  category: NotificationCategory
  timestamp: Date
  read: boolean
  actionUrl?: string
  data?: Record<string, any>
}

export interface NotificationPreferences {
  userId: string
  emailNotifications: boolean
  pushNotifications: boolean
  smsNotifications: boolean
  categories: {
    attendance: boolean
    grades: boolean
    assignment: boolean
    exam: boolean
    bus: boolean
    risk: boolean
    system: boolean
    parent: boolean
  }
}

// Notification templates
export const NOTIFICATION_TEMPLATES = {
  attendance_low: {
    title: "Low Attendance Alert",
    message: "Student {studentName} has attendance below 75%",
    type: "warning" as NotificationType,
    category: "attendance" as NotificationCategory,
  },
  grade_improvement: {
    title: "Grade Improvement",
    message: "{studentName} improved in {subject} from {oldGrade} to {newGrade}",
    type: "success" as NotificationType,
    category: "grades" as NotificationCategory,
  },
  assignment_due: {
    title: "Assignment Due Soon",
    message: "{assignmentName} is due in {daysLeft} days",
    type: "info" as NotificationType,
    category: "assignment" as NotificationCategory,
  },
  exam_scheduled: {
    title: "Exam Scheduled",
    message: "{subject} exam scheduled for {examDate}",
    type: "info" as NotificationType,
    category: "exam" as NotificationCategory,
  },
  bus_delayed: {
    title: "Bus Delayed",
    message: "Bus {busNumber} is running {minutesLate} minutes late",
    type: "alert" as NotificationType,
    category: "bus" as NotificationCategory,
  },
  risk_alert: {
    title: "Student at Risk",
    message: "{studentName} is at {riskLevel} risk of academic failure",
    type: "alert" as NotificationType,
    category: "risk" as NotificationCategory,
  },
  parent_message: {
    title: "Message from School",
    message: "{senderName}: {messagePreview}",
    type: "info" as NotificationType,
    category: "parent" as NotificationCategory,
  },
}

// Create notification from template
export function createNotificationFromTemplate(
  templateKey: keyof typeof NOTIFICATION_TEMPLATES,
  userId: string,
  variables: Record<string, string>,
): Notification {
  const template = NOTIFICATION_TEMPLATES[templateKey]
  let title = template.title
  let message = template.message

  // Replace variables in template
  Object.entries(variables).forEach(([key, value]) => {
    title = title.replace(`{${key}}`, value)
    message = message.replace(`{${key}}`, value)
  })

  return {
    id: `notif-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    userId,
    title,
    message,
    type: template.type,
    category: template.category,
    timestamp: new Date(),
    read: false,
  }
}

// Notification service for managing notifications
export class NotificationService {
  private notifications: Map<string, Notification[]> = new Map()
  private preferences: Map<string, NotificationPreferences> = new Map()

  // Add notification
  addNotification(notification: Notification): void {
    if (!this.notifications.has(notification.userId)) {
      this.notifications.set(notification.userId, [])
    }
    this.notifications.get(notification.userId)!.push(notification)
  }

  // Get user notifications
  getUserNotifications(userId: string, limit = 50): Notification[] {
    const userNotifications = this.notifications.get(userId) || []
    return userNotifications.slice(-limit).reverse()
  }

  // Mark notification as read
  markAsRead(userId: string, notificationId: string): void {
    const userNotifications = this.notifications.get(userId)
    if (userNotifications) {
      const notification = userNotifications.find((n) => n.id === notificationId)
      if (notification) {
        notification.read = true
      }
    }
  }

  // Mark all as read
  markAllAsRead(userId: string): void {
    const userNotifications = this.notifications.get(userId)
    if (userNotifications) {
      userNotifications.forEach((n) => {
        n.read = true
      })
    }
  }

  // Get unread count
  getUnreadCount(userId: string): number {
    const userNotifications = this.notifications.get(userId) || []
    return userNotifications.filter((n) => !n.read).length
  }

  // Set notification preferences
  setPreferences(preferences: NotificationPreferences): void {
    this.preferences.set(preferences.userId, preferences)
  }

  // Get notification preferences
  getPreferences(userId: string): NotificationPreferences {
    return (
      this.preferences.get(userId) || {
        userId,
        emailNotifications: true,
        pushNotifications: true,
        smsNotifications: false,
        categories: {
          attendance: true,
          grades: true,
          assignment: true,
          exam: true,
          bus: true,
          risk: true,
          system: true,
          parent: true,
        },
      }
    )
  }

  // Check if notification should be sent based on preferences
  shouldSendNotification(userId: string, category: NotificationCategory): boolean {
    const preferences = this.getPreferences(userId)
    return preferences.categories[category]
  }
}

// Global notification service instance
export const notificationService = new NotificationService()
