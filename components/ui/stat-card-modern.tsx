import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import type { LucideIcon } from "lucide-react"

interface StatCardProps {
    label: string
    value: string | number
    icon: LucideIcon
    trend?: {
        value: number
        isPositive: boolean
    }
    className?: string
}

export function StatCard({ label, value, icon: Icon, trend, className }: StatCardProps) {
    return (
        <Card className={cn(
            "group relative overflow-hidden",
            "transition-all duration-300 ease-out",
            "hover:shadow-lg hover:shadow-primary/5",
            "hover:-translate-y-1",
            "border-border/50",
            className
        )}>
            {/* Subtle gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            <CardContent className="relative p-6">
                <div className="flex items-start justify-between">
                    <div className="space-y-2">
                        <p className="text-sm font-medium text-muted-foreground">
                            {label}
                        </p>
                        <p className="text-3xl font-semibold tracking-tight text-foreground">
                            {value}
                        </p>
                        {trend && (
                            <div className="flex items-center gap-1">
                                <span className={cn(
                                    "text-xs font-medium",
                                    trend.isPositive ? "text-accent" : "text-destructive"
                                )}>
                                    {trend.isPositive ? "+" : ""}{trend.value}%
                                </span>
                                <span className="text-xs text-muted-foreground">vs last month</span>
                            </div>
                        )}
                    </div>

                    <div className={cn(
                        "rounded-xl p-3",
                        "bg-primary/5",
                        "transition-all duration-300",
                        "group-hover:bg-primary/10 group-hover:scale-110"
                    )}>
                        <Icon className="h-6 w-6 text-primary" />
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
