import { notificationService, createNotificationFromTemplate } from "@/lib/notifications"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { userId, templateKey, variables } = await request.json()

    // Validate input
    if (!userId || !templateKey) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Create notification from template
    const notification = createNotificationFromTemplate(templateKey, userId, variables || {})

    // Check user preferences
    if (!notificationService.shouldSendNotification(userId, notification.category)) {
      return NextResponse.json({ message: "Notification blocked by user preferences" }, { status: 200 })
    }

    // Add notification
    notificationService.addNotification(notification)

    // In production, you would also:
    // - Send email if email notifications enabled
    // - Send push notification if push notifications enabled
    // - Send SMS if SMS notifications enabled

    return NextResponse.json({ success: true, notification })
  } catch (error) {
    console.error("Error sending notification:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
