// Analyzes student data to predict academic failure risk

export interface StudentMetrics {
  studentId: string
  studentName: string
  attendanceRate: number
  averageGrade: number
  assignmentSubmissionRate: number
  classParticipation: number
  previousFailures: number
  behaviorScore: number
  parentEngagement: number
}

export interface RiskPrediction {
  studentId: string
  studentName: string
  riskScore: number // 0-100
  riskLevel: "low" | "medium" | "high" | "critical"
  predictedFailureRate: number
  keyRiskFactors: string[]
  recommendations: string[]
  confidenceScore: number
}

// Weighted factors for risk calculation
const RISK_WEIGHTS = {
  attendance: 0.25,
  grades: 0.3,
  assignments: 0.15,
  participation: 0.1,
  behavior: 0.1,
  parentEngagement: 0.1,
}

export function predictStudentFailureRisk(metrics: StudentMetrics): RiskPrediction {
  // Calculate individual risk components
  const attendanceRisk = calculateAttendanceRisk(metrics.attendanceRate)
  const gradeRisk = calculateGradeRisk(metrics.averageGrade)
  const assignmentRisk = calculateAssignmentRisk(metrics.assignmentSubmissionRate)
  const participationRisk = calculateParticipationRisk(metrics.classParticipation)
  const behaviorRisk = calculateBehaviorRisk(metrics.behaviorScore)
  const engagementRisk = calculateEngagementRisk(metrics.parentEngagement)

  // Calculate weighted risk score
  const riskScore =
    attendanceRisk * RISK_WEIGHTS.attendance +
    gradeRisk * RISK_WEIGHTS.grades +
    assignmentRisk * RISK_WEIGHTS.assignments +
    participationRisk * RISK_WEIGHTS.participation +
    behaviorRisk * RISK_WEIGHTS.behavior +
    engagementRisk * RISK_WEIGHTS.parentEngagement

  // Adjust for previous failures
  const adjustedRiskScore = Math.min(100, riskScore * (1 + metrics.previousFailures * 0.15))

  // Determine risk level
  const riskLevel = getRiskLevel(adjustedRiskScore)

  // Identify key risk factors
  const keyRiskFactors = identifyRiskFactors({
    attendanceRisk,
    gradeRisk,
    assignmentRisk,
    participationRisk,
    behaviorRisk,
    engagementRisk,
  })

  // Generate recommendations
  const recommendations = generateRecommendations(keyRiskFactors, metrics)

  // Calculate confidence score based on data completeness
  const confidenceScore = calculateConfidenceScore(metrics)

  return {
    studentId: metrics.studentId,
    studentName: metrics.studentName,
    riskScore: Math.round(adjustedRiskScore),
    riskLevel,
    predictedFailureRate: (adjustedRiskScore / 100) * 0.8, // Normalized failure probability
    keyRiskFactors,
    recommendations,
    confidenceScore,
  }
}

function calculateAttendanceRisk(attendanceRate: number): number {
  // Below 75% attendance is high risk
  if (attendanceRate < 75) return 100
  if (attendanceRate < 85) return 60
  if (attendanceRate < 90) return 30
  return 10
}

function calculateGradeRisk(averageGrade: number): number {
  // Grades below 60% are high risk
  if (averageGrade < 60) return 100
  if (averageGrade < 70) return 70
  if (averageGrade < 80) return 40
  if (averageGrade < 90) return 15
  return 5
}

function calculateAssignmentRisk(submissionRate: number): number {
  // Low submission rate indicates risk
  if (submissionRate < 60) return 100
  if (submissionRate < 75) return 70
  if (submissionRate < 85) return 40
  return 15
}

function calculateParticipationRisk(participation: number): number {
  // Scale 0-100, lower participation = higher risk
  if (participation < 30) return 80
  if (participation < 50) return 50
  if (participation < 70) return 25
  return 10
}

function calculateBehaviorRisk(behaviorScore: number): number {
  // Scale 0-100, lower behavior score = higher risk
  if (behaviorScore < 40) return 90
  if (behaviorScore < 60) return 60
  if (behaviorScore < 75) return 30
  return 10
}

function calculateEngagementRisk(engagement: number): number {
  // Scale 0-100, lower parent engagement = higher risk
  if (engagement < 30) return 70
  if (engagement < 50) return 45
  if (engagement < 70) return 20
  return 5
}

function getRiskLevel(riskScore: number): "low" | "medium" | "high" | "critical" {
  if (riskScore >= 75) return "critical"
  if (riskScore >= 50) return "high"
  if (riskScore >= 25) return "medium"
  return "low"
}

function identifyRiskFactors(risks: Record<string, number>): string[] {
  const factors: string[] = []

  if (risks.attendanceRisk > 60) factors.push("Low attendance rate")
  if (risks.gradeRisk > 60) factors.push("Declining grades")
  if (risks.assignmentRisk > 60) factors.push("Poor assignment submission")
  if (risks.participationRisk > 60) factors.push("Low class participation")
  if (risks.behaviorRisk > 60) factors.push("Behavioral concerns")
  if (risks.engagementRisk > 60) factors.push("Low parent engagement")

  return factors
}

function generateRecommendations(riskFactors: string[], metrics: StudentMetrics): string[] {
  const recommendations: string[] = []

  if (riskFactors.includes("Low attendance rate")) {
    recommendations.push("Schedule meeting with parents to address attendance issues")
    recommendations.push("Implement attendance monitoring and intervention plan")
  }

  if (riskFactors.includes("Declining grades")) {
    recommendations.push("Arrange tutoring sessions in weak subjects")
    recommendations.push("Provide additional study materials and resources")
  }

  if (riskFactors.includes("Poor assignment submission")) {
    recommendations.push("Create assignment completion tracking system")
    recommendations.push("Provide deadline reminders and support")
  }

  if (riskFactors.includes("Low class participation")) {
    recommendations.push("Encourage participation through interactive activities")
    recommendations.push("Provide one-on-one support to build confidence")
  }

  if (riskFactors.includes("Behavioral concerns")) {
    recommendations.push("Refer to school counselor for behavioral support")
    recommendations.push("Implement positive reinforcement strategies")
  }

  if (riskFactors.includes("Low parent engagement")) {
    recommendations.push("Increase parent communication and involvement")
    recommendations.push("Schedule regular parent-teacher conferences")
  }

  return recommendations.slice(0, 3) // Return top 3 recommendations
}

function calculateConfidenceScore(metrics: StudentMetrics): number {
  // Confidence based on data completeness and consistency
  let confidence = 85

  // Reduce confidence if data is incomplete
  if (metrics.attendanceRate === 0) confidence -= 10
  if (metrics.averageGrade === 0) confidence -= 10
  if (metrics.classParticipation === 0) confidence -= 5

  return Math.max(60, confidence)
}

// Batch prediction for multiple students
export function predictBatchFailureRisk(studentMetrics: StudentMetrics[]): RiskPrediction[] {
  return studentMetrics.map((metrics) => predictStudentFailureRisk(metrics))
}

// Get students at risk (high or critical)
export function getAtRiskStudents(predictions: RiskPrediction[]): RiskPrediction[] {
  return predictions.filter((p) => p.riskLevel === "high" || p.riskLevel === "critical")
}
