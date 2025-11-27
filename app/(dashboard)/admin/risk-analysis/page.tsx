"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import {
  predictBatchFailureRisk,
  getAtRiskStudents,
  type StudentMetrics,
  type RiskPrediction,
} from "@/lib/ai-prediction"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
} from "recharts"

export default function RiskAnalysisPage() {
  const [predictions, setPredictions] = useState<RiskPrediction[]>([])
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  // Sample student data for analysis
  const sampleStudents: StudentMetrics[] = [
    {
      studentId: "1",
      studentName: "Alex Johnson",
      attendanceRate: 95,
      averageGrade: 92,
      assignmentSubmissionRate: 95,
      classParticipation: 85,
      previousFailures: 0,
      behaviorScore: 90,
      parentEngagement: 85,
    },
    {
      studentId: "2",
      studentName: "Jordan Smith",
      attendanceRate: 70,
      averageGrade: 65,
      assignmentSubmissionRate: 60,
      classParticipation: 45,
      previousFailures: 1,
      behaviorScore: 55,
      parentEngagement: 40,
    },
    {
      studentId: "3",
      studentName: "Casey Brown",
      attendanceRate: 82,
      averageGrade: 75,
      assignmentSubmissionRate: 80,
      classParticipation: 70,
      previousFailures: 0,
      behaviorScore: 75,
      parentEngagement: 70,
    },
    {
      studentId: "4",
      studentName: "Morgan Lee",
      attendanceRate: 88,
      averageGrade: 85,
      assignmentSubmissionRate: 90,
      classParticipation: 80,
      previousFailures: 0,
      behaviorScore: 85,
      parentEngagement: 80,
    },
    {
      studentId: "5",
      studentName: "Taylor Davis",
      attendanceRate: 60,
      averageGrade: 55,
      assignmentSubmissionRate: 50,
      classParticipation: 30,
      previousFailures: 2,
      behaviorScore: 40,
      parentEngagement: 25,
    },
  ]

  const handleRunAnalysis = () => {
    setIsAnalyzing(true)
    // Simulate processing time
    setTimeout(() => {
      const results = predictBatchFailureRisk(sampleStudents)
      setPredictions(results)
      setIsAnalyzing(false)
    }, 1500)
  }

  const atRiskStudents = getAtRiskStudents(predictions)
  const riskDistribution = [
    { level: "Low", count: predictions.filter((p) => p.riskLevel === "low").length },
    { level: "Medium", count: predictions.filter((p) => p.riskLevel === "medium").length },
    { level: "High", count: predictions.filter((p) => p.riskLevel === "high").length },
    { level: "Critical", count: predictions.filter((p) => p.riskLevel === "critical").length },
  ]

  const getRiskColor = (level: string) => {
    switch (level) {
      case "low":
        return "bg-green-100 text-green-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "high":
        return "bg-orange-100 text-orange-800"
      case "critical":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">AI Risk Analysis</h1>
            <p className="text-muted-foreground">Predict student failure risk using machine learning</p>
          </div>
          <Button
            onClick={handleRunAnalysis}
            disabled={isAnalyzing}
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            {isAnalyzing ? "Analyzing..." : "Run Analysis"}
          </Button>
        </div>

        {predictions.length > 0 && (
          <>
            <div className="grid md:grid-cols-4 gap-4">
              {[
                { label: "Total Students", value: predictions.length, color: "text-primary" },
                { label: "At Risk", value: atRiskStudents.length, color: "text-red-600" },
                {
                  label: "Average Risk Score",
                  value: (predictions.reduce((sum, p) => sum + p.riskScore, 0) / predictions.length).toFixed(1),
                  color: "text-orange-600",
                },
                { label: "Confidence", value: "85%", color: "text-green-600" },
              ].map((stat) => (
                <Card key={stat.label} className="border-border">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">{stat.label}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">Risk Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={riskDistribution}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                      <XAxis stroke="var(--color-muted-foreground)" />
                      <YAxis stroke="var(--color-muted-foreground)" />
                      <Tooltip />
                      <Bar dataKey="count" fill="var(--color-primary)" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">Risk Score Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                      <XAxis
                        type="number"
                        dataKey="riskScore"
                        stroke="var(--color-muted-foreground)"
                        name="Risk Score"
                      />
                      <YAxis stroke="var(--color-muted-foreground)" name="Student" />
                      <Tooltip cursor={{ strokeDasharray: "3 3" }} />
                      <Scatter name="Students" data={predictions} fill="var(--color-primary)" fillOpacity={0.6} />
                    </ScatterChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-foreground">At-Risk Students</CardTitle>
              </CardHeader>
              <CardContent>
                {atRiskStudents.length === 0 ? (
                  <p className="text-muted-foreground">No students at risk</p>
                ) : (
                  <div className="space-y-3">
                    {atRiskStudents.map((prediction) => (
                      <div key={prediction.studentId} className="p-4 border border-border rounded-lg">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h3 className="font-semibold text-foreground">{prediction.studentName}</h3>
                            <p className="text-sm text-muted-foreground">ID: {prediction.studentId}</p>
                          </div>
                          <span
                            className={`px-3 py-1 rounded-full text-sm font-semibold ${getRiskColor(prediction.riskLevel)}`}
                          >
                            {prediction.riskLevel.toUpperCase()}
                          </span>
                        </div>

                        <div className="mb-3">
                          <div className="flex justify-between mb-1">
                            <span className="text-sm text-muted-foreground">Risk Score</span>
                            <span className="text-sm font-semibold text-foreground">{prediction.riskScore}/100</span>
                          </div>
                          <div className="bg-muted rounded-full h-2">
                            <div
                              className="bg-red-600 h-2 rounded-full"
                              style={{ width: `${prediction.riskScore}%` }}
                            ></div>
                          </div>
                        </div>

                        <div className="mb-3">
                          <p className="text-sm font-semibold text-foreground mb-2">Key Risk Factors:</p>
                          <div className="flex flex-wrap gap-2">
                            {prediction.keyRiskFactors.map((factor, idx) => (
                              <span key={idx} className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded">
                                {factor}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div>
                          <p className="text-sm font-semibold text-foreground mb-2">Recommendations:</p>
                          <ul className="text-sm text-muted-foreground space-y-1">
                            {prediction.recommendations.map((rec, idx) => (
                              <li key={idx}>• {rec}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-foreground">All Student Predictions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4 text-foreground font-semibold">Student Name</th>
                        <th className="text-left py-3 px-4 text-foreground font-semibold">Risk Score</th>
                        <th className="text-left py-3 px-4 text-foreground font-semibold">Risk Level</th>
                        <th className="text-left py-3 px-4 text-foreground font-semibold">Failure Rate</th>
                        <th className="text-left py-3 px-4 text-foreground font-semibold">Confidence</th>
                      </tr>
                    </thead>
                    <tbody>
                      {predictions.map((prediction) => (
                        <tr key={prediction.studentId} className="border-b border-border hover:bg-muted">
                          <td className="py-3 px-4 text-foreground">{prediction.studentName}</td>
                          <td className="py-3 px-4 font-semibold text-foreground">{prediction.riskScore}</td>
                          <td className="py-3 px-4">
                            <span
                              className={`px-2 py-1 rounded text-xs font-semibold ${getRiskColor(prediction.riskLevel)}`}
                            >
                              {prediction.riskLevel.toUpperCase()}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-foreground">
                            {(prediction.predictedFailureRate * 100).toFixed(1)}%
                          </td>
                          <td className="py-3 px-4 text-foreground">{prediction.confidenceScore}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </>
        )}

        {predictions.length === 0 && (
          <Card className="border-border">
            <CardContent className="pt-12 pb-12 text-center">
              <p className="text-2xl mb-2">🤖</p>
              <p className="text-foreground font-semibold">Ready to analyze student data</p>
              <p className="text-muted-foreground text-sm">Click "Run Analysis" to predict student failure risk</p>
            </CardContent>
          </Card>
        )}
      </div>  )
}
