"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from "recharts"

const skillsData = [
  { skill: "Mathematics", score: 92 },
  { skill: "English", score: 88 },
  { skill: "Science", score: 85 },
  { skill: "History", score: 80 },
  { skill: "Critical Thinking", score: 87 },
  { skill: "Teamwork", score: 90 },
]

export default function PerformancePage() {
  return (
    <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Performance Analytics</h1>
          <p className="text-muted-foreground">Comprehensive analysis of your academic performance</p>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {[
            { label: "Overall Score", value: "88.5", unit: "/100", color: "text-primary" },
            { label: "Class Rank", value: "3", unit: "out of 45", color: "text-green-600" },
            { label: "Improvement", value: "+5.2%", unit: "vs last term", color: "text-blue-600" },
          ].map((stat) => (
            <Card key={stat.label} className="border-border">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.label}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-3xl font-bold ${stat.color}`}>
                  {stat.value}
                  <span className="text-lg text-muted-foreground ml-1">{stat.unit}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Skills Assessment</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={400}>
              <RadarChart data={skillsData}>
                <PolarGrid stroke="var(--color-border)" />
                <PolarAngleAxis dataKey="skill" stroke="var(--color-muted-foreground)" />
                <PolarRadiusAxis stroke="var(--color-muted-foreground)" />
                <Radar
                  name="Score"
                  dataKey="score"
                  stroke="var(--color-primary)"
                  fill="var(--color-primary)"
                  fillOpacity={0.6}
                />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Recommendations</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              "Focus on improving History scores - consider extra study sessions",
              "Your Mathematics performance is excellent - keep up the good work!",
              "Teamwork skills are strong - consider joining group projects",
              "Attendance is excellent - maintain this consistency",
            ].map((rec, index) => (
              <div key={index} className="flex gap-3 p-3 bg-muted rounded-lg">
                <span className="text-primary font-bold">→</span>
                <p className="text-foreground text-sm">{rec}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>  )
}
