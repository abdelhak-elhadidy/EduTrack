import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

type StatusVariant = "success" | "warning" | "error" | "info" | "neutral"

interface StatusBadgeProps {
    status: string
    variant?: StatusVariant
    className?: string
}

const variantStyles: Record<StatusVariant, string> = {
    success: "bg-accent/10 text-accent border-accent/20 hover:bg-accent/15",
    warning: "bg-amber-500/10 text-amber-600 dark:text-amber-500 border-amber-500/20 hover:bg-amber-500/15",
    error: "bg-destructive/10 text-destructive border-destructive/20 hover:bg-destructive/15",
    info: "bg-primary/10 text-primary border-primary/20 hover:bg-primary/15",
    neutral: "bg-muted text-muted-foreground border-border hover:bg-muted/80",
}

export function StatusBadge({ status, variant = "neutral", className }: StatusBadgeProps) {
    return (
        <Badge
            variant="outline"
            className={cn(
                "font-medium transition-colors",
                variantStyles[variant],
                className
            )}
        >
            <span className={cn(
                "inline-block w-1.5 h-1.5 rounded-full mr-1.5",
                variant === "success" && "bg-accent",
                variant === "warning" && "bg-amber-500",
                variant === "error" && "bg-destructive",
                variant === "info" && "bg-primary",
                variant === "neutral" && "bg-muted-foreground",
            )} />
            {status}
        </Badge>
    )
}
