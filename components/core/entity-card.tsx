import * as React from "react"
import { type LucideIcon } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"
import { cn } from "@/lib/utils"

interface EntityCardProps {
  icon: LucideIcon
  iconBgColor?: string
  title: string
  subtitle: string
  subtitleIcon?: LucideIcon
  onDelete: () => void
  children: React.ReactNode
  className?: string
}

export function EntityCard({
  icon: Icon,
  iconBgColor = "bg-accent/10",
  title,
  subtitle,
  subtitleIcon: SubtitleIcon,
  onDelete,
  children,
  className,
}: EntityCardProps) {
  return (
    <Card className={cn("transition-smooth hover:shadow-md group", className)}>
      <CardHeader>
        <div className="flex justify-between items-start">
          <div className="flex items-start gap-4">
            <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center shrink-0", iconBgColor)}>
              <Icon className="w-6 h-6 text-accent" />
            </div>
            <div>
              <CardTitle className="text-xl mb-2">{title}</CardTitle>
              <p className="text-sm text-muted-foreground flex items-center gap-2">
                {SubtitleIcon && <SubtitleIcon className="w-4 h-4" />}
                {subtitle}
              </p>
            </div>
          </div>
          <Button
            onClick={onDelete}
            variant="destructive"
            size="sm"
            className="opacity-0 group-hover:opacity-100 transition-opacity gap-2"
          >
            <X className="w-4 h-4" />
            Delete
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-3 gap-6">{children}</div>
      </CardContent>
    </Card>
  )
}

interface EntityCardFieldProps {
  icon: LucideIcon
  label: string
  value: React.ReactNode
  color?: "primary" | "blue" | "accent" | "green" | "red"
}

const colorMap = {
  primary: "bg-primary/10 text-primary",
  blue: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  accent: "bg-accent/10 text-accent",
  green: "bg-green-500/10 text-green-600 dark:text-green-400",
  red: "bg-red-500/10 text-red-600 dark:text-red-400",
}

export function EntityCardField({ icon: Icon, label, value, color = "primary" }: EntityCardFieldProps) {
  return (
    <div className="flex items-center gap-3">
      <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center shrink-0", colorMap[color])}>
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <p className="text-xs text-muted-foreground mb-1">{label}</p>
        <div className="font-semibold">{value}</div>
      </div>
    </div>
  )
}
