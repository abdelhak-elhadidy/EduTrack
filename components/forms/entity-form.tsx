import * as React from "react"
import { type LucideIcon } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { cn } from "@/lib/utils"

interface EntityFormProps {
  title: string
  icon?: LucideIcon
  onSubmit: (e: React.FormEvent) => void
  children: React.ReactNode
  submitLabel?: string
  className?: string
}

export function EntityForm({
  title,
  icon: Icon,
  onSubmit,
  children,
  submitLabel = "Add",
  className,
}: EntityFormProps) {
  return (
    <Card className={cn("transition-smooth hover:shadow-md", className)}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {Icon && <Icon className="w-5 h-5 text-accent" />}
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">{children}</div>
          <Button type="submit" className="gap-2">
            <Plus className="w-4 h-4" />
            {submitLabel}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
