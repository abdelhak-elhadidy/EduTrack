"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { StatCard, PageHeader } from "@/components/core/common-components"
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import Link from "next/link"

const performanceTrend = [
  { month: "Jan", score: 78 },
  { month: "Feb", score: 82 },
  { month: "Mar", score: 85 },
  { month: "Apr", score: 88 },
  { month: "May", score: 90 },
  { month: "Jun", score: 92 },
]

const subjectPerformance = [
  { subject: "Math", score: 92 },
  { subject: "English", score: 88 },
  { subject: "Science", score: 85 },
  { subject: "History", score: 80 },
  { subject: "PE", score: 95 },
]

const achievements = [
  { id: 1, name: "Perfect Attendance", icon: "🎯", description: "30 days without missing class", unlocked: true },
  { id: 2, name: "Grade Master", icon: "⭐", description: "Achieve 90+ in all subjects", unlocked: true },
  { id: 3, name: "Quick Learner", icon: "🚀", description: "Complete 5 assignments early", unlocked: false },
  { id: 4, name: "Class Champion", icon: "🏆", description: "Rank #1 in class", unlocked: false },
  { id: 5, name: "Consistency King", icon: "👑", description: "Maintain 85+ average for 3 months", unlocked: true },
  { id: 6, name: "Rising Star", icon: "✨", description: "Improve grade by 10 points", unlocked: true },
]

const leaderboard = [
  { rank: 1, name: "Alex Johnson", points: 2850, level: 12 },
  { rank: 2, name: "Sarah Smith", points: 2720, level: 12 },
  { rank: 3, name: "Jordan Lee", points: 2650, level: 11 },
  { rank: 4, name: "Casey Brown", points: 2580, level: 11 },
  { rank: 5, name: "Morgan Davis", points: 2450, level: 10 },
]

const challenges = [
  { id: 1, name: "Math Mastery", description: "Score 95+ on next math test", progress: 75, reward: 250 },
  { id: 2, name: "Perfect Week", description: "100% attendance this week", progress: 100, reward: 150, completed: true },
  { id: 3, name: "Assignment Rush", description: "Submit 3 assignments early", progress: 2, reward: 200 },
]

export default function StudentDashboard() {
  const currentXP = 2850
  const nextLevelXP = 3000
  const xpProgress = (currentXP / nextLevelXP) * 100
  const currentLevel = 12
  const streak = 15

  return (
    <div className="space-y-8">
        <PageHeader
          title="Welcome, Alex Johnson"
          description="Track your progress and earn achievements"
        />

        {/* Enhanced stats with gamification elements */}
        <div className="grid md:grid-cols-4 gap-6">
          <StatCard label="Current GPA" value="3.8" icon="📊" />
          <StatCard label="Attendance" value="98%" icon="✓" trend={{ value: "2%", isPositive: true }} />
          <StatCard label="Current Level" value={`${currentLevel}`} icon="🎮" />
          <StatCard label="Streak" value={`${streak} days`} icon="🔥" trend={{ value: "5 days", isPositive: true }} />
        </div>

        {/* XP Progress and Level Card */}
        <Card className="transition-smooth hover:shadow-md bg-linear-to-r from-purple-500/10 to-blue-500/10">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Level {currentLevel} Progress</CardTitle>
              <span className="text-2xl">🎯</span>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm text-muted-foreground">Experience Points</span>
                <span className="text-sm font-semibold text-foreground">{currentXP} / {nextLevelXP} XP</span>
              </div>
              <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                <div
                  className="bg-linear-to-r from-purple-500 to-blue-500 h-full transition-all duration-500"
                  style={{ width: `${xpProgress}%` }}
                />
              </div>
              <p className="text-xs text-muted-foreground mt-2">{Math.round(xpProgress)}% to next level</p>
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="transition-smooth hover:shadow-md">
            <CardHeader>
              <CardTitle>Performance Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={performanceTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis stroke="var(--muted-foreground)" />
                  <YAxis stroke="var(--muted-foreground)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--card)",
                      border: "1px solid var(--border)",
                      borderRadius: "12px",
                    }}
                    labelStyle={{ color: "var(--foreground)" }}
                  />
                  <Line type="monotone" dataKey="score" stroke="var(--primary)" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="transition-smooth hover:shadow-md">
            <CardHeader>
              <CardTitle>Subject Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={subjectPerformance}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis stroke="var(--muted-foreground)" />
                  <YAxis stroke="var(--muted-foreground)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--card)",
                      border: "1px solid var(--border)",
                      borderRadius: "12px",
                    }}
                    labelStyle={{ color: "var(--foreground)" }}
                  />
                  <Bar dataKey="score" fill="var(--primary)" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Active Challenges Section */}
        <Card className="transition-smooth hover:shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span>⚡</span> Active Challenges
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {challenges.map((challenge) => (
              <div key={challenge.id} className="p-4 rounded-lg bg-muted/50 border border-border">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-semibold">{challenge.name}</p>
                    <p className="text-xs text-muted-foreground">{challenge.description}</p>
                  </div>
                  <span className="text-sm font-bold text-accent">+{challenge.reward} XP</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                  <div
                    className={`h-full transition-all duration-500 ${
                      challenge.completed ? "bg-green-500" : "bg-accent"
                    }`}
                    style={{ width: `${challenge.progress}%` }}
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-2">{challenge.progress}% Complete</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Achievements Section */}
          <Card className="transition-smooth hover:shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span>🏅</span> Achievements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-3">
                {achievements.map((achievement) => (
                  <div
                    key={achievement.id}
                    className={`p-3 rounded-lg text-center transition-all ${
                      achievement.unlocked
                        ? "bg-yellow-500/20 border border-yellow-500/50"
                        : "bg-muted/50 border border-border opacity-50"
                    }`}
                    title={achievement.description}
                  >
                    <div className="text-2xl mb-1">{achievement.icon}</div>
                    <p className="text-xs font-semibold line-clamp-2">{achievement.name}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Leaderboard Section */}
          <Card className="transition-smooth hover:shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span>🏆</span> Class Leaderboard
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {leaderboard.map((entry) => (
                  <div
                    key={entry.rank}
                    className={`p-3 rounded-lg flex justify-between items-center ${
                      entry.rank === 1
                        ? "bg-yellow-500/20 border border-yellow-500/50"
                        : "bg-muted/50 border border-border"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-lg font-bold w-6">#{entry.rank}</span>
                      <div>
                        <p className="text-sm font-semibold">{entry.name}</p>
                        <p className="text-xs text-muted-foreground">Level {entry.level}</p>
                      </div>
                    </div>
                    <span className="text-sm font-bold text-accent">{entry.points} pts</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Action Buttons */}
        <div className="grid md:grid-cols-3 gap-6">
          <Link href="/student/grades">
            <button className="w-full p-4 rounded-xl bg-primary/10 hover:bg-primary/20 text-primary transition-smooth font-semibold text-left hover-lift">
              → View Grades
            </button>
          </Link>
          <Link href="/student/performance">
            <button className="w-full p-4 rounded-xl bg-accent/10 hover:bg-accent/20 text-accent transition-smooth font-semibold text-left hover-lift">
              → Performance Analytics
            </button>
          </Link>
          <Link href="/student/resources">
            <button className="w-full p-4 rounded-xl bg-secondary/10 hover:bg-secondary/20 text-secondary transition-smooth font-semibold text-left hover-lift">
              → Learning Resources
            </button>
          </Link>
        </div>
      </div>  )
}
