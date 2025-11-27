"use client"

import { Card, CardContent } from "@/components/ui/card"

interface GradeRecord {
  subject: string
  exam: string
  marks: number
  maxMarks: number
  percentage: number
  grade: string
  date: string
}

export default function GradesPage() {
  const grades: GradeRecord[] = [
    {
      subject: "Mathematics",
      exam: "Mid-term",
      marks: 92,
      maxMarks: 100,
      percentage: 92,
      grade: "A",
      date: "2025-05-15",
    },
    {
      subject: "English",
      exam: "Mid-term",
      marks: 88,
      maxMarks: 100,
      percentage: 88,
      grade: "A-",
      date: "2025-05-16",
    },
    {
      subject: "Science",
      exam: "Mid-term",
      marks: 85,
      maxMarks: 100,
      percentage: 85,
      grade: "B+",
      date: "2025-05-17",
    },
    {
      subject: "History",
      exam: "Mid-term",
      marks: 80,
      maxMarks: 100,
      percentage: 80,
      grade: "B",
      date: "2025-05-18",
    },
    {
      subject: "PE",
      exam: "Practical",
      marks: 95,
      maxMarks: 100,
      percentage: 95,
      grade: "A+",
      date: "2025-05-19",
    },
  ]

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case "A":
      case "A+":
        return "bg-green-100 text-green-800"
      case "A-":
      case "B+":
        return "bg-blue-100 text-blue-800"
      case "B":
        return "bg-cyan-100 text-cyan-800"
      case "C":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-red-100 text-red-800"
    }
  }

  return (
    <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">My Grades</h1>
          <p className="text-muted-foreground">View your exam results and performance</p>
        </div>

        <div className="grid gap-4">
          {grades.map((grade, index) => (
            <Card key={index} className="border-border">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground text-lg">{grade.subject}</h3>
                    <p className="text-sm text-muted-foreground">{grade.exam}</p>
                    <p className="text-xs text-muted-foreground mt-1">{grade.date}</p>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground">Marks</p>
                      <p className="text-2xl font-bold text-foreground">
                        {grade.marks}/{grade.maxMarks}
                      </p>
                    </div>

                    <div className="text-center">
                      <p className="text-sm text-muted-foreground">Percentage</p>
                      <p className="text-2xl font-bold text-primary">{grade.percentage}%</p>
                    </div>

                    <div className="text-center">
                      <p className="text-sm text-muted-foreground">Grade</p>
                      <span
                        className={`inline-block px-3 py-1 rounded-full font-bold text-lg ${getGradeColor(grade.grade)}`}
                      >
                        {grade.grade}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 bg-muted rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full transition-all"
                    style={{ width: `${grade.percentage}%` }}
                  ></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>  )
}
