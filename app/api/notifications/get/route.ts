import { notificationService } from "@/lib/notifications"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const userId = request.nextUrl.searchParams.get("userId")
    const limit = Number.parseInt(request.nextUrl.searchParams.get("limit") || "50")

    if (!userId) {
      return NextResponse.json({ error: "Missing userId" }, { status: 400 })
    }

    const notifications = notificationService.getUserNotifications(userId, limit)
    const unreadCount = notificationService.getUnreadCount(userId)

    return NextResponse.json({ notifications, unreadCount })
  } catch (error) {
    console.error("Error fetching notifications:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
