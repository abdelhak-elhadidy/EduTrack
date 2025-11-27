import { notificationService } from "@/lib/notifications"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { userId, notificationId, markAll } = await request.json()

    if (!userId) {
      return NextResponse.json({ error: "Missing userId" }, { status: 400 })
    }

    if (markAll) {
      notificationService.markAllAsRead(userId)
    } else if (notificationId) {
      notificationService.markAsRead(userId, notificationId)
    }

    const unreadCount = notificationService.getUnreadCount(userId)

    return NextResponse.json({ success: true, unreadCount })
  } catch (error) {
    console.error("Error marking notification as read:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
