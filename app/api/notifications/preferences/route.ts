import { notificationService, type NotificationPreferences } from "@/lib/notifications"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const userId = request.nextUrl.searchParams.get("userId")

    if (!userId) {
      return NextResponse.json({ error: "Missing userId" }, { status: 400 })
    }

    const preferences = notificationService.getPreferences(userId)

    return NextResponse.json(preferences)
  } catch (error) {
    console.error("Error fetching preferences:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const preferences: NotificationPreferences = await request.json()

    if (!preferences.userId) {
      return NextResponse.json({ error: "Missing userId" }, { status: 400 })
    }

    notificationService.setPreferences(preferences)

    return NextResponse.json({ success: true, preferences })
  } catch (error) {
    console.error("Error updating preferences:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
