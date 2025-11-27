"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface StudentInfo {
  id: string
  name: string
  email: string
  rollNumber: string
  attendanceRate: number
  averageGrade: string
}

export default function StudentsPage() {
  const students: StudentInfo[] = [
    {
      id: "1",
      name: "Alex Johnson",
      email: "alex@school.com",
      rollNumber: "001",
      attendanceRate: 95,
      averageGrade: "A",
    },
    {
      id: "2",
      name: "Jordan Smith",
      email: "jordan@school.com",
      rollNumber: "002",
      attendanceRate: 92,
      averageGrade: "A-",
    },
    {
      id: "3",
      name: "Casey Brown",
      email: "casey@school.com",
      rollNumber: "003",
      attendanceRate: 88,
      averageGrade: "B+",
    },
    {
      id: "4",
      name: "Morgan Lee",
      email: "morgan@school.com",
      rollNumber: "004",
      attendanceRate: 90,
      averageGrade: "A-",
    },
  ]

  return (
    <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">My Students</h1>
          <p className="text-muted-foreground">View and manage your class students</p>
        </div>

        <div className="grid gap-4">
          {students.map((student) => (
            <Card key={student.id} className="border-border">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-foreground">{student.name}</CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">{student.email}</p>
                  </div>
                  <span className="text-sm font-semibold text-primary">Roll: {student.rollNumber}</span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Attendance Rate</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex-1 bg-muted rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full"
                          style={{ width: `${student.attendanceRate}%` }}
                        ></div>
                      </div>
                      <span className="font-semibold text-foreground">{student.attendanceRate}%</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Average Grade</p>
                    <p className="font-semibold text-lg text-primary mt-1">{student.averageGrade}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>  )
}
