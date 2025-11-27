import { signToken } from '@/lib/auth';
import { NextRequest, NextResponse } from 'next/server';

// Mock user database - replace with real database
const mockUsers = [
  {
    id: "1",
    email: "admin@school.com",
    password: "admin123",
    name: "Admin User",
    role: "admin",
    schoolId: "school1",
  },
  {
    id: "2",
    email: "teacher@school.com",
    password: "teacher123",
    name: "Teacher User",
    role: "teacher",
    schoolId: "school1",
  },
  {
    id: "3",
    email: "parent@school.com",
    password: "parent123",
    name: "Parent User",
    role: "parent",
    schoolId: "school1",
  },
  {
    id: "4",
    email: "student@school.com",
    password: "student123",
    name: "Student User",
    role: "student",
    schoolId: "school1",
  },
]

export async function POST(request: NextRequest) {
  try {
    const { email, password, role } = await request.json()

    const user = mockUsers.find((u) => u.email === email && u.password === password)

    if (!user) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    const token = await signToken({
      userId: user.id,
      email: user.email,
      role: user.role as any,
      schoolId: user.schoolId,
    })

    const refreshToken = `mock-refresh-${user.id}`;
    const tokenExpiry = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();

    return NextResponse.json({
      success: true,
      auth: {
        token,
        refreshToken,
        tokenExpiry,
      },
      user: {
        id: user.id,
        userName: user.name,
        email: user.email,
        userType: user.role,
        roles: [user.role],
      },
    })
  } catch (error) {
    return NextResponse.json({ success: false, message: "Internal server error" }, { status: 500 })
  }
}
