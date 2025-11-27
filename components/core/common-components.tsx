import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface StatCardProps {
  label: string
  value: string | number
  icon?: React.ReactNode
  trend?: {
    value: string
    isPositive: boolean
  }
  className?: string
}

export function StatCard({ label, value, icon, trend, className }: StatCardProps) {
  return (
    <Card className={cn("transition-smooth hover:shadow-md", className)}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium text-muted-foreground">{label}</CardTitle>
          {icon && <div className="text-2xl opacity-50">{icon}</div>}
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-end justify-between">
          <div className="text-3xl font-semibold text-foreground tracking-tight">{value}</div>
          {trend && (
            <div
              className={cn(
                "text-xs font-medium",
                trend.isPositive ? "text-accent" : "text-destructive"
              )}
            >
              {trend.isPositive ? "↑" : "↓"} {trend.value}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

interface ActionListItemProps {
  href?: string
  onClick?: () => void
  children: React.ReactNode
  icon?: React.ReactNode
  className?: string
}

export function ActionListItem({ href, onClick, children, icon, className }: ActionListItemProps) {
  const Component = href ? "a" : "button"
  
  return (
    <Component
      href={href}
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 text-left px-4 py-3.5 rounded-xl hover:bg-muted transition-smooth text-foreground font-medium",
        className
      )}
    >
      {icon && <span className="text-muted-foreground">{icon}</span>}
      <span>{children}</span>
    </Component>
  )
}

interface EmptyStateProps {
  icon?: React.ReactNode
  title: string
  description: string
  action?: React.ReactNode
  className?: string
}

export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center py-16 px-6 text-center", className)}>
      {icon && <div className="text-6xl mb-4 opacity-30">{icon}</div>}
      <h3 className="text-xl font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-muted-foreground text-sm max-w-md mb-6">{description}</p>
      {action && <div>{action}</div>}
    </div>
  )
}

interface PageHeaderProps {
  title: string
  description?: string
  action?: React.ReactNode
  className?: string
}

export function PageHeader({ title, description, action, className }: PageHeaderProps) {
  return (
    <div className={cn("flex items-start justify-between", className)}>
      <div>
        <h1 className="text-4xl font-semibold text-foreground mb-3 tracking-tight">{title}</h1>
        {description && <p className="text-muted-foreground text-base leading-relaxed">{description}</p>}
      </div>
      {action && <div className="ml-4">{action}</div>}
    </div>
  )
}
