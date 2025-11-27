import { cn } from "@/lib/utils"

/**
 * Get color classes for student risk levels
 * Used in admin students page and risk analysis
 */
export function getRiskLevelColor(level: "low" | "medium" | "high" | string): string {
  switch (level) {
    case "low":
      return "bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20"
    case "medium":
      return "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/20"
    case "high":
      return "bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20"
    default:
      return "bg-muted text-muted-foreground border-border"
  }
}

/**
 * Format risk level for display
 */
export function formatRiskLevel(level: string): string {
  return level.toUpperCase()
}

/**
 * Get badge variant based on risk level
 */
export function getRiskBadgeVariant(level: string): "default" | "destructive" | "outline" {
  switch (level) {
    case "high":
      return "destructive"
    case "medium":
      return "outline"
    default:
      return "default"
  }
}
