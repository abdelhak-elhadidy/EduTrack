import { Sparkles } from "lucide-react"

interface AIInsightCardProps {
  title: string
  insight: string
  recommendation?: string
  className?: string
}

export function AIInsightCard({ title, insight, recommendation, className = "" }: AIInsightCardProps) {
  return (
    <div className={`rounded-xl p-6 bg-white/10 backdrop-blur-md border border-white/20 ${className}`}>
      <div className="flex items-center gap-2 mb-3">
        <Sparkles size={18} className="text-accent" />
        <h3 className="font-semibold text-foreground">{title}</h3>
      </div>
      <p className="text-sm text-muted-foreground mb-3">{insight}</p>
      {recommendation && (
        <div className="bg-accent/10 border border-accent/30 rounded-lg p-3">
          <p className="text-xs font-medium text-accent mb-1">Recommendation:</p>
          <p className="text-xs text-foreground">{recommendation}</p>
        </div>
      )}
    </div>
  )
}
