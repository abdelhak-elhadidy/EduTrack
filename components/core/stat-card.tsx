import type { ReactNode } from "react"
import { TrendingUp, TrendingDown } from "lucide-react"

interface StatCardProps {
  icon: ReactNode
  label: string
  value: string | number
  trend?: {
    value: number
    isPositive: boolean
  }
  subtitle?: string
  className?: string
}

export function StatCard({ icon, label, value, trend, subtitle, className = "" }: StatCardProps) {
  return (
    <div
      className={`rounded-xl p-6 bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/15 transition-all duration-300 ${className}`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="p-2 bg-primary/20 rounded-lg text-primary">{icon}</div>
        {trend && (
          <div
            className={`flex items-center gap-1 text-sm font-semibold ${trend.isPositive ? "text-green-400" : "text-red-400"}`}
          >
            {trend.isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
            {trend.value}%
          </div>
        )}
      </div>
      <p className="text-muted-foreground text-sm mb-1">{label}</p>
      <p className="text-3xl font-bold text-foreground mb-2">{value}</p>
      {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
    </div>
  )
}
