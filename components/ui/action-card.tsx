import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import Link from "next/link"
import type { LucideIcon } from "lucide-react"
import { ArrowRight } from "lucide-react"

interface ActionCardProps {
  title: string
  description?: string
  href: string
  icon: LucideIcon
  className?: string
}

export function ActionCard({ title, description, href, icon: Icon, className }: ActionCardProps) {
  return (
    <Link href={href} className="group block">
      <Card className={cn(
        "relative overflow-hidden",
        "transition-all duration-300 ease-out",
        "hover:shadow-lg hover:shadow-primary/5",
        "hover:-translate-y-1",
        "border-border/50",
        "cursor-pointer",
        className
      )}>
        {/* Hover gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        <CardContent className="relative p-6">
          <div className="flex items-center gap-4">
            <div className={cn(
              "rounded-xl p-3",
              "bg-primary/5",
              "transition-all duration-300",
              "group-hover:bg-primary/10 group-hover:scale-110"
            )}>
              <Icon className="h-5 w-5 text-primary" />
            </div>
            
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                {title}
              </h3>
              {description && (
                <p className="text-sm text-muted-foreground mt-0.5 line-clamp-1">
                  {description}
                </p>
              )}
            </div>
            
            <ArrowRight className={cn(
              "h-5 w-5 text-muted-foreground flex-shrink-0",
              "transition-all duration-300",
              "group-hover:text-primary group-hover:translate-x-1"
            )} />
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
