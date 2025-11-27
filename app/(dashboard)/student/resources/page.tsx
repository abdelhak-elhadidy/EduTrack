"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { SectionHeader } from "@/components/ui/section-header"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { 
  FileText, 
  Video, 
  FileQuestion,
  Search,
  Download,
  ExternalLink,
  Calendar,
  User
} from "lucide-react"
import { cn } from "@/lib/utils"

interface Resource {
  id: string
  title: string
  subject: string
  type: "video" | "document" | "quiz"
  uploadedBy: string
  date: string
}

export default function ResourcesPage() {
  const resources: Resource[] = [
    {
      id: "1",
      title: "Algebra Fundamentals",
      subject: "Mathematics",
      type: "video",
      uploadedBy: "Mr. Robert Wilson",
      date: "2025-06-01",
    },
    {
      id: "2",
      title: "Shakespeare Study Guide",
      subject: "English",
      type: "document",
      uploadedBy: "Ms. Emily Davis",
      date: "2025-05-28",
    },
    {
      id: "3",
      title: "Biology Quiz - Chapter 5",
      subject: "Science",
      type: "quiz",
      uploadedBy: "Dr. James Brown",
      date: "2025-05-25",
    },
    {
      id: "4",
      title: "World War II Timeline",
      subject: "History",
      type: "document",
      uploadedBy: "Ms. Sarah Johnson",
      date: "2025-05-20",
    },
  ]

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "video":
        return Video
      case "document":
        return FileText
      case "quiz":
        return FileQuestion
      default:
        return FileText
    }
  }

  const getTypeBadge = (type: string) => {
    const styles = {
      video: "bg-red-500/10 text-red-600 dark:text-red-500 border-red-500/20",
      document: "bg-blue-500/10 text-blue-600 dark:text-blue-500 border-blue-500/20",
      quiz: "bg-accent/10 text-accent border-accent/20",
    }
    return styles[type as keyof typeof styles] || "bg-muted"
  }

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Learning Resources"
        description="Access course materials, video lectures, and study resources shared by your teachers"
        action={
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search resources..." 
              className="pl-9 bg-muted/50"
            />
          </div>
        }
      />

      <div className="grid gap-4">
        {resources.map((resource) => {
          const Icon = getTypeIcon(resource.type)
          
          return (
            <Card 
              key={resource.id} 
              className={cn(
                "group relative overflow-hidden border-border/50",
                "transition-all duration-300 ease-out",
                "hover:shadow-lg hover:shadow-primary/5",
                "hover:-translate-y-0.5"
              )}
            >
              {/* Subtle gradient overlay on hover */}
              <div className="absolute inset-0 bg-linear-to-br from-primary/2 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <CardContent className="relative p-6">
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className={cn(
                    "rounded-xl p-3 shrink-0",
                    "bg-primary/5",
                    "transition-all duration-300",
                    "group-hover:bg-primary/10 group-hover:scale-110"
                  )}>
                    <Icon className="h-6 w-6 text-primary" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0 space-y-3">
                    <div>
                      <h3 className="font-semibold text-lg text-foreground mb-1 group-hover:text-primary transition-colors">
                        {resource.title}
                      </h3>
                      <p className="text-sm font-medium text-muted-foreground">
                        {resource.subject}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1.5">
                        <User className="h-3.5 w-3.5" />
                        <span>{resource.uploadedBy}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" />
                        <span>{new Date(resource.date).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col items-end gap-3 shrink-0">
                    <Badge 
                      variant="outline" 
                      className={cn(
                        "font-medium transition-colors",
                        getTypeBadge(resource.type)
                      )}
                    >
                      {resource.type.charAt(0).toUpperCase() + resource.type.slice(1)}
                    </Badge>
                    
                    <div className="flex gap-2">
                      {resource.type !== "quiz" && (
                        <Button 
                          size="sm" 
                          variant="outline"
                          className="gap-2"
                        >
                          <Download className="h-3.5 w-3.5" />
                          Download
                        </Button>
                      )}
                      <Button 
                        size="sm"
                        className="gap-2"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        {resource.type === "quiz" ? "Take Quiz" : "View"}
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
