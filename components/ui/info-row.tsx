import { cn } from "@/lib/utils"
import type { ReactNode } from "react"

interface InfoRowProps {
    label: string
    value: ReactNode
    className?: string
}

export function InfoRow({ label, value, className }: InfoRowProps) {
    return (
        <div className={cn(
            "flex items-center justify-between py-3",
            "border-b border-border/50 last:border-0",
            "group hover:bg-muted/30 -mx-2 px-2 rounded-lg transition-colors",
            className
        )}>
            <span className="text-sm font-medium text-muted-foreground">
                {label}
            </span>
            <span className="text-sm font-semibold text-foreground">
                {value}
            </span>
        </div>
    )
}
