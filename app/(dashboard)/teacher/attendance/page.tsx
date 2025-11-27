"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface AttendanceRecord {
  studentId: string
  studentName: string
  date: string
  status: "present" | "absent" | "late"
}

export default function AttendancePage() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0])
  const [selectedClass, setSelectedClass] = useState("class-1")
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([
    { studentId: "1", studentName: "Alex Johnson", date: selectedDate, status: "present" },
    { studentId: "2", studentName: "Jordan Smith", date: selectedDate, status: "present" },
    { studentId: "3", studentName: "Casey Brown", date: selectedDate, status: "absent" },
    { studentId: "4", studentName: "Morgan Lee", date: selectedDate, status: "late" },
  ])

  const handleStatusChange = (studentId: string, newStatus: "present" | "absent" | "late") => {
    setAttendance(
      attendance.map((record) => (record.studentId === studentId ? { ...record, status: newStatus } : record)),
    )
  }

  const handleSaveAttendance = () => {
    console.log("[v0] Saving attendance:", attendance)
    alert("Attendance saved successfully!")
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "present":
        return "bg-green-100 text-green-800"
      case "absent":
        return "bg-red-100 text-red-800"
      case "late":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Attendance Management</h1>
          <p className="text-muted-foreground">Mark and manage student attendance</p>
        </div>

        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Attendance Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Date</label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Class</label>
                <select
                  value={selectedClass}
                  onChange={(e) => setSelectedClass(e.target.value)}
                  className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground"
                >
                  <option value="class-1">Class 10-A</option>
                  <option value="class-2">Class 10-B</option>
                  <option value="class-3">Class 11-A</option>
                  <option value="class-4">Class 11-B</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Student Attendance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {attendance.map((record) => (
                <div
                  key={record.studentId}
                  className="flex items-center justify-between p-4 border border-border rounded-lg"
                >
                  <div>
                    <p className="font-semibold text-foreground">{record.studentName}</p>
                    <p className="text-sm text-muted-foreground">ID: {record.studentId}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => handleStatusChange(record.studentId, "present")}
                      variant={record.status === "present" ? "default" : "outline"}
                      className={
                        record.status === "present"
                          ? "bg-green-600 hover:bg-green-700 text-white"
                          : "border-border text-foreground hover:bg-muted"
                      }
                    >
                      Present
                    </Button>
                    <Button
                      onClick={() => handleStatusChange(record.studentId, "late")}
                      variant={record.status === "late" ? "default" : "outline"}
                      className={
                        record.status === "late"
                          ? "bg-yellow-600 hover:bg-yellow-700 text-white"
                          : "border-border text-foreground hover:bg-muted"
                      }
                    >
                      Late
                    </Button>
                    <Button
                      onClick={() => handleStatusChange(record.studentId, "absent")}
                      variant={record.status === "absent" ? "default" : "outline"}
                      className={
                        record.status === "absent"
                          ? "bg-red-600 hover:bg-red-700 text-white"
                          : "border-border text-foreground hover:bg-muted"
                      }
                    >
                      Absent
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            <Button
              onClick={handleSaveAttendance}
              className="w-full mt-6 bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              Save Attendance
            </Button>
          </CardContent>
        </Card>
      </div>  )
}
