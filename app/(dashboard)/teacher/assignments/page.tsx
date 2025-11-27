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
  FileText, 
  Plus, 
  X, 
  Calendar, 
  Clock, 
  Award,
  CheckSquare,
  BookOpen,
  Users
} from "lucide-react"

interface Assignment {
  id: string
  title: string
  subject: string
  class: string
  dueDate: string
  points: number
  type: "quiz" | "homework" | "project"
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

export default function AssignmentsPage() {
  const [assignments, setAssignments] = useState<Assignment[]>([
    {
      id: "1",
      title: "Algebra Quiz 1",
      subject: "Mathematics",
      class: "Class 10A",
      dueDate: "2023-11-05",
      points: 50,
      type: "quiz",
    },
    {
      id: "2",
      title: "Plant Cell Model",
      subject: "Biology",
      class: "Class 9A",
      dueDate: "2023-11-10",
      points: 100,
      type: "project",
    },
    {
      id: "3",
      title: "Chapter 4 Review",
      subject: "History",
      class: "Class 10B",
      dueDate: "2023-11-02",
      points: 20,
      type: "homework",
    },
  ])

  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    title: "",
    subject: "",
    class: "",
    dueDate: "",
    points: "",
    type: "homework" as "quiz" | "homework" | "project",
  })

  const handleAddAssignment = (e: React.FormEvent) => {
    e.preventDefault()
    const newAssignment: Assignment = {
      id: String(assignments.length + 1),
      title: formData.title,
      subject: formData.subject,
      class: formData.class,
      dueDate: formData.dueDate,
      points: Number(formData.points),
      type: formData.type,
    }
    setAssignments([...assignments, newAssignment])
    setFormData({ title: "", subject: "", class: "", dueDate: "", points: "", type: "homework" })
    setShowForm(false)
  }

  const handleDeleteAssignment = (id: string) => {
    setAssignments(assignments.filter((a) => a.id !== id))
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "quiz": return "accent"
      case "project": return "blue"
      default: return "primary"
    }
  }

  return (
    <div className="space-y-8">
      <SectionHeader
        title="Assignments & Quizzes"
        description="Create and manage assignments, quizzes, and projects"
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
                Create Assignment
              </>
            )}
          </Button>
        }
      />

      {showForm && (
        <EntityForm
          title="Create New Assignment"
          icon={FileText}
          onSubmit={handleAddAssignment}
          submitLabel="Create Assignment"
        >
          <FormField
            id="title"
            label="Assignment Title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="e.g., Algebra Quiz 1"
            required
            icon={FileText}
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

          <div className="grid grid-cols-2 gap-4">
            <FormField
              id="dueDate"
              label="Due Date"
              value={formData.dueDate}
              onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
              placeholder="YYYY-MM-DD"
              type="date"
              required
              icon={Calendar}
            />
            <FormField
              id="points"
              label="Total Points"
              value={formData.points}
              onChange={(e) => setFormData({ ...formData, points: e.target.value })}
              placeholder="e.g., 100"
              type="number"
              required
              icon={Award}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
              Assignment Type
            </label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="type"
                  value="homework"
                  checked={formData.type === "homework"}
                  onChange={() => setFormData({ ...formData, type: "homework" })}
                  className="accent-primary"
                />
                <span className="text-sm">Homework</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="type"
                  value="quiz"
                  checked={formData.type === "quiz"}
                  onChange={() => setFormData({ ...formData, type: "quiz" })}
                  className="accent-primary"
                />
                <span className="text-sm">Quiz</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="type"
                  value="project"
                  checked={formData.type === "project"}
                  onChange={() => setFormData({ ...formData, type: "project" })}
                  className="accent-primary"
                />
                <span className="text-sm">Project</span>
              </label>
            </div>
          </div>
        </EntityForm>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {assignments.map((assignment) => (
          <EntityCard
            key={assignment.id}
            icon={CheckSquare}
            title={assignment.title}
            subtitle={`${assignment.subject} • ${assignment.class}`}
            subtitleIcon={BookOpen}
            onDelete={() => handleDeleteAssignment(assignment.id)}
          >
            <EntityCardField 
              icon={Calendar} 
              label="Due Date" 
              value={assignment.dueDate} 
            />
            <EntityCardField 
              icon={Award} 
              label="Points" 
              value={assignment.points.toString()} 
            />
            <EntityCardField 
              icon={FileText} 
              label="Type" 
              value={assignment.type.charAt(0).toUpperCase() + assignment.type.slice(1)} 
              color={getTypeColor(assignment.type)}
            />
          </EntityCard>
        ))}
      </div>
    </div>
  )
}
