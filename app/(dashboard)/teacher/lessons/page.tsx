"use client"

import { useState } from "react"
import { SectionHeader } from "@/components/ui/section-header"
import { EntityForm } from "@/components/forms/entity-form"
import { EntityCard, EntityCardField } from "@/components/core/entity-card"
import { FormField } from "@/components/forms/form-field"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { 
  BookOpen, 
  Plus, 
  X, 
  FileText, 
  Link as LinkIcon, 
  Calendar,
  Download,
  Users
} from "lucide-react"

interface Lesson {
  id: string
  title: string
  subject: string
  class: string
  type: "file" | "link"
  url: string
  date: string
}

const classes = [
  { id: "10a", name: "Class 10A" },
  { id: "10b", name: "Class 10B" },
  { id: "9a", name: "Class 9A" },
  { id: "11c", name: "Class 11C" },
]

const subjects = [
  "Mathematics",
  "Physics",
  "Chemistry",
  "Biology",
  "History",
  "English",
  "Computer Science"
]

export default function LessonsPage() {
  const [lessons, setLessons] = useState<Lesson[]>([
    {
      id: "1",
      title: "Introduction to Algebra",
      subject: "Mathematics",
      class: "Class 10A",
      type: "file",
      url: "/files/algebra-intro.pdf",
      date: "2023-10-15",
    },
    {
      id: "2",
      title: "Photosynthesis Process",
      subject: "Biology",
      class: "Class 9A",
      type: "link",
      url: "https://example.com/photosynthesis",
      date: "2023-10-18",
    },
    {
      id: "3",
      title: "World War II Overview",
      subject: "History",
      class: "Class 10B",
      type: "file",
      url: "/files/ww2-overview.pdf",
      date: "2023-10-20",
    },
  ])

  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    title: "",
    subject: "",
    class: "",
    type: "file" as "file" | "link",
    url: "",
  })

  const handleAddLesson = (e: React.FormEvent) => {
    e.preventDefault()
    const newLesson: Lesson = {
      id: String(lessons.length + 1),
      ...formData,
      date: new Date().toISOString().split('T')[0],
    }
    setLessons([...lessons, newLesson])
    setFormData({ title: "", subject: "", class: "", type: "file", url: "" })
    setShowForm(false)
  }

  const handleDeleteLesson = (id: string) => {
    setLessons(lessons.filter((l) => l.id !== id))
  }

  return (
    <div className="space-y-8">
      <SectionHeader
        title="Lessons & Resources"
        description="Upload and manage learning materials for your students"
        action={
          <Button
            onClick={() => setShowForm(!showForm)}
            className="gap-2"
            variant={showForm ? "outline" : "default"}
          >
            {showForm ? (
              <>
                <X className="w-4 h-4" />
                Cancel
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" />
                Add Lesson
              </>
            )}
          </Button>
        }
      />

      {showForm && (
        <EntityForm
          title="Upload New Lesson"
          icon={BookOpen}
          onSubmit={handleAddLesson}
          submitLabel="Upload Lesson"
        >
          <FormField
            id="title"
            label="Lesson Title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="e.g., Introduction to Algebra"
            required
            icon={BookOpen}
          />
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Users className="w-4 h-4 text-muted-foreground" />
                Class
              </Label>
              <Select
                value={formData.class}
                onValueChange={(value) => setFormData({ ...formData, class: value })}
                required
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select Class" />
                </SelectTrigger>
                <SelectContent>
                  {classes.map((cls) => (
                    <SelectItem key={cls.id} value={cls.name}>
                      {cls.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-muted-foreground" />
                Subject
              </Label>
              <Select
                value={formData.subject}
                onValueChange={(value) => setFormData({ ...formData, subject: value })}
                required
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select Subject" />
                </SelectTrigger>
                <SelectContent>
                  {subjects.map((subject) => (
                    <SelectItem key={subject} value={subject}>
                      {subject}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
              Resource Type
            </label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="type"
                  value="file"
                  checked={formData.type === "file"}
                  onChange={() => setFormData({ ...formData, type: "file" })}
                  className="accent-primary"
                />
                <span className="text-sm">File Upload</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="type"
                  value="link"
                  checked={formData.type === "link"}
                  onChange={() => setFormData({ ...formData, type: "link" })}
                  className="accent-primary"
                />
                <span className="text-sm">External Link</span>
              </label>
            </div>
          </div>
          <FormField
            id="url"
            label={formData.type === "file" ? "File URL (Demo)" : "External Link"}
            value={formData.url}
            onChange={(e) => setFormData({ ...formData, url: e.target.value })}
            placeholder={formData.type === "file" ? "/path/to/file" : "https://..."}
            required
            icon={LinkIcon}
          />
        </EntityForm>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {lessons.map((lesson) => (
          <EntityCard
            key={lesson.id}
            icon={lesson.type === "file" ? FileText : LinkIcon}
            title={lesson.title}
            subtitle={`${lesson.subject} • ${lesson.class}`}
            subtitleIcon={BookOpen}
            onDelete={() => handleDeleteLesson(lesson.id)}
          >
            <EntityCardField 
              icon={Calendar} 
              label="Date Added" 
              value={lesson.date} 
            />
            <EntityCardField 
              icon={lesson.type === "file" ? Download : LinkIcon} 
              label="Type" 
              value={lesson.type === "file" ? "Document" : "Link"} 
              color="blue"
            />
          </EntityCard>
        ))}
      </div>
    </div>
  )
}
