export type UserRole = "admin" | "teacher" | "parent" | "student"

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  schoolId: string
  createdAt: Date
}

export interface School {
  id: string
  name: string
  address: string
  phone: string
  createdAt: Date
}

export interface Student {
  id: string
  name: string
  email: string
  schoolId: string
  parentId: string
  enrollmentDate: Date
  riskScore?: number
}

export interface Attendance {
  id: string
  studentId: string
  date: Date
  status: "present" | "absent" | "late"
  remarks?: string
}
