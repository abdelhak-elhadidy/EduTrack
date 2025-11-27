"use client"

import { useState } from "react"

import { PageHeader } from "@/components/core/common-components"
import { EntityForm } from "@/components/forms/entity-form"
import { EntityCard, EntityCardField } from "@/components/core/entity-card"
import { FormField } from "@/components/forms/form-field"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

import { adminSidebarItems } from "@/lib/constants/sidebar-items"
import { getRiskBadgeVariant, formatRiskLevel } from "@/lib/helpers/risk-level"
import { Plus, User, Mail, Building2, GraduationCap, AlertTriangle, X } from "lucide-react"

interface Student {
  id: string
  name: string
  email: string
  school: string
  grade: string
  riskLevel: "low" | "medium" | "high"
}

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([
    {
      id: "1",
      name: "Alex Johnson",
      email: "alex@school.com",
      school: "Central High School",
      grade: "10",
      riskLevel: "low",
    },
    {
      id: "2",
      name: "Jordan Smith",
      email: "jordan@school.com",
      school: "Central High School",
      grade: "11",
      riskLevel: "medium",
    },
  ])

  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    school: "",
    grade: "",
  })

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault()
    const newStudent: Student = {
      id: String(students.length + 1),
      ...formData,
      riskLevel: "low",
    }
    setStudents([...students, newStudent])
    setFormData({ name: "", email: "", school: "", grade: "" })
    setShowForm(false)
  }

  const handleDeleteStudent = (id: string) => {
    setStudents(students.filter((s) => s.id !== id))
  }

  return (
    <div className="space-y-8">
        <PageHeader
          title="Students Management"
          description="Manage all students in the system"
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
                  Add Student
                </>
              )}
            </Button>
          }
        />

        {showForm && (
          <EntityForm
            title="Add New Student"
            icon={User}
            onSubmit={handleAddStudent}
            submitLabel="Add Student"
          >
            <FormField
              id="name"
              label="Full Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Alex Johnson"
              required
              icon={User}
            />
            <FormField
              id="email"
              label="Email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="student@school.com"
              required
              icon={Mail}
            />
            <FormField
              id="school"
              label="School"
              value={formData.school}
              onChange={(e) => setFormData({ ...formData, school: e.target.value })}
              placeholder="Central High School"
              required
              icon={Building2}
            />
            <FormField
              id="grade"
              label="Grade"
              value={formData.grade}
              onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
              placeholder="10"
              required
              icon={GraduationCap}
            />
          </EntityForm>
        )}

        <div className="grid gap-6">
          {students.map((student) => (
            <EntityCard
              key={student.id}
              icon={User}
              title={student.name}
              subtitle={student.email}
              subtitleIcon={Mail}
              onDelete={() => handleDeleteStudent(student.id)}
            >
              <EntityCardField icon={Building2} label="School" value={student.school} />
              <EntityCardField icon={GraduationCap} label="Grade" value={student.grade} color="blue" />
              <EntityCardField
                icon={AlertTriangle}
                label="Risk Level"
                value={
                  <Badge variant={getRiskBadgeVariant(student.riskLevel)} className="font-semibold">
                    {formatRiskLevel(student.riskLevel)}
                  </Badge>
                }
                color="accent"
              />
            </EntityCard>
          ))}
        </div>
      </div>  )
}
