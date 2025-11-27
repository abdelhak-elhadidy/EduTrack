"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

interface Grade {
  studentId: string
  studentName: string
  subject: string
  marks: number
  maxMarks: number
  percentage: number
}

export default function GradesPage() {
  const [selectedClass, setSelectedClass] = useState("class-1")
  const [selectedSubject, setSelectedSubject] = useState("math")
  const [grades, setGrades] = useState<Grade[]>([
    { studentId: "1", studentName: "Alex Johnson", subject: "Math", marks: 85, maxMarks: 100, percentage: 85 },
    { studentId: "2", studentName: "Jordan Smith", subject: "Math", marks: 92, maxMarks: 100, percentage: 92 },
    { studentId: "3", studentName: "Casey Brown", subject: "Math", marks: 78, maxMarks: 100, percentage: 78 },
    { studentId: "4", studentName: "Morgan Lee", subject: "Math", marks: 88, maxMarks: 100, percentage: 88 },
  ])

  const handleMarksChange = (studentId: string, newMarks: number) => {
    setGrades(
      grades.map((grade) =>
        grade.studentId === studentId
          ? {
              ...grade,
              marks: newMarks,
              percentage: (newMarks / grade.maxMarks) * 100,
            }
          : grade,
      ),
    )
  }

  const handleSaveGrades = () => {
    console.log("[v0] Saving grades:", grades)
    alert("Grades saved successfully!")
  }

  const getGradeColor = (percentage: number) => {
    if (percentage >= 90) return "text-green-600"
    if (percentage >= 80) return "text-blue-600"
    if (percentage >= 70) return "text-yellow-600"
    if (percentage >= 60) return "text-orange-600"
    return "text-red-600"
  }

  return (
    <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Grade Management</h1>
          <p className="text-muted-foreground">Enter and manage student grades</p>
        </div>

        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Grade Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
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
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Subject</label>
                <select
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground"
                >
                  <option value="math">Mathematics</option>
                  <option value="english">English</option>
                  <option value="science">Science</option>
                  <option value="history">History</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Student Grades</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-foreground font-semibold">Student Name</th>
                    <th className="text-left py-3 px-4 text-foreground font-semibold">Marks</th>
                    <th className="text-left py-3 px-4 text-foreground font-semibold">Percentage</th>
                    <th className="text-left py-3 px-4 text-foreground font-semibold">Grade</th>
                  </tr>
                </thead>
                <tbody>
                  {grades.map((grade) => (
                    <tr key={grade.studentId} className="border-b border-border hover:bg-muted">
                      <td className="py-3 px-4 text-foreground">{grade.studentName}</td>
                      <td className="py-3 px-4">
                        <Input
                          type="number"
                          min="0"
                          max={grade.maxMarks}
                          value={grade.marks}
                          onChange={(e) => handleMarksChange(grade.studentId, Number.parseInt(e.target.value) || 0)}
                          className="w-20 bg-input border-border text-foreground"
                        />
                      </td>
                      <td className={`py-3 px-4 font-semibold ${getGradeColor(grade.percentage)}`}>
                        {grade.percentage.toFixed(1)}%
                      </td>
                      <td className={`py-3 px-4 font-semibold ${getGradeColor(grade.percentage)}`}>
                        {grade.percentage >= 90
                          ? "A"
                          : grade.percentage >= 80
                            ? "B"
                            : grade.percentage >= 70
                              ? "C"
                              : grade.percentage >= 60
                                ? "D"
                                : "F"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <Button
              onClick={handleSaveGrades}
              className="w-full mt-6 bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              Save Grades
            </Button>
          </CardContent>
        </Card>
      </div>  )
}
