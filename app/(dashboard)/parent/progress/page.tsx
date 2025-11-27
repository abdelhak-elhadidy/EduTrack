"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface ProgressReport {
  subject: string
  currentGrade: string
  previousGrade: string
  trend: "up" | "down" | "stable"
  comments: string
}

export default function ProgressPage() {
  const progressReports: ProgressReport[] = [
    {
      subject: "Mathematics",
      currentGrade: "A",
      previousGrade: "A-",
      trend: "up",
      comments: "Excellent improvement in problem-solving skills",
    },
    {
      subject: "English",
      currentGrade: "A-",
      previousGrade: "B+",
      trend: "up",
      comments: "Strong writing skills demonstrated in recent essays",
    },
    {
      subject: "Science",
      currentGrade: "B+",
      previousGrade: "B+",
      trend: "stable",
      comments: "Consistent performance, good lab work",
    },
    {
      subject: "History",
      currentGrade: "B",
      previousGrade: "B-",
      trend: "up",
      comments: "Improved understanding of historical concepts",
    },
  ]

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return "📈"
      case "down":
        return "📉"
      default:
        return "➡️"
    }
  }

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case "up":
        return "text-green-600"
      case "down":
        return "text-red-600"
      default:
        return "text-gray-600"
    }
  }

  return (
    <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Child's Progress Report</h1>
          <p className="text-muted-foreground">Detailed academic performance analysis</p>
        </div>

        <div className="grid gap-4">
          {progressReports.map((report, index) => (
            <Card key={index} className="border-border">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground text-lg mb-2">{report.subject}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{report.comments}</p>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground mb-1">Previous</p>
                      <p className="text-lg font-bold text-muted-foreground">{report.previousGrade}</p>
                    </div>

                    <div className={`text-2xl ${getTrendColor(report.trend)}`}>{getTrendIcon(report.trend)}</div>

                    <div className="text-center">
                      <p className="text-xs text-muted-foreground mb-1">Current</p>
                      <p className="text-lg font-bold text-primary">{report.currentGrade}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Overall Assessment</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <p className="text-green-800 font-semibold mb-2">Strengths</p>
              <ul className="text-sm text-green-700 space-y-1">
                <li>• Excellent performance in Mathematics and English</li>
                <li>• Strong participation in class discussions</li>
                <li>• Consistent attendance and punctuality</li>
              </ul>
            </div>

            <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
              <p className="text-yellow-800 font-semibold mb-2">Areas for Improvement</p>
              <ul className="text-sm text-yellow-700 space-y-1">
                <li>• Focus on History concepts and memorization</li>
                <li>• Increase participation in group projects</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>  )
}
