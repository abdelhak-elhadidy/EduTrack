"use client"

import { useState } from "react"

import { PageHeader } from "@/components/core/common-components"
import { EntityForm } from "@/components/forms/entity-form"
import { EntityCard, EntityCardField } from "@/components/core/entity-card"
import { FormField } from "@/components/forms/form-field"
import { Button } from "@/components/ui/button"

import { adminSidebarItems } from "@/lib/constants/sidebar-items"
import { Plus, UserCheck, Mail, Building2, BookOpen, GraduationCap, X } from "lucide-react"

interface Teacher {
  id: string
  name: string
  email: string
  school: string
  subject: string
  classCount: number
}

export default function TeachersPage() {
  const [teachers, setTeachers] = useState<Teacher[]>([
    {
      id: "1",
      name: "Mr. Robert Wilson",
      email: "robert@school.com",
      school: "Central High School",
      subject: "Mathematics",
      classCount: 4,
    },
    {
      id: "2",
      name: "Ms. Emily Davis",
      email: "emily@school.com",
      school: "Central High School",
      subject: "English",
      classCount: 3,
    },
  ])

  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    school: "",
    subject: "",
  })

  const handleAddTeacher = (e: React.FormEvent) => {
    e.preventDefault()
    const newTeacher: Teacher = {
      id: String(teachers.length + 1),
      ...formData,
      classCount: 0,
    }
    setTeachers([...teachers, newTeacher])
    setFormData({ name: "", email: "", school: "", subject: "" })
    setShowForm(false)
  }

  const handleDeleteTeacher = (id: string) => {
    setTeachers(teachers.filter((t) => t.id !== id))
  }

  return (
    <div className="space-y-8">
        <PageHeader
          title="Teachers Management"
          description="Manage all teachers in the system"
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
                  Add Teacher
                </>
              )}
            </Button>
          }
        />

        {showForm && (
          <EntityForm
            title="Add New Teacher"
            icon={GraduationCap}
            onSubmit={handleAddTeacher}
            submitLabel="Add Teacher"
          >
            <FormField
              id="name"
              label="Full Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Mr. John Doe"
              required
              icon={UserCheck}
            />
            <FormField
              id="email"
              label="Email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="teacher@school.com"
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
              id="subject"
              label="Subject"
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              placeholder="Mathematics"
              required
              icon={BookOpen}
            />
          </EntityForm>
        )}

        <div className="grid gap-6">
          {teachers.map((teacher) => (
            <EntityCard
              key={teacher.id}
              icon={GraduationCap}
              title={teacher.name}
              subtitle={teacher.email}
              subtitleIcon={Mail}
              onDelete={() => handleDeleteTeacher(teacher.id)}
            >
              <EntityCardField icon={Building2} label="School" value={teacher.school} />
              <EntityCardField icon={BookOpen} label="Subject" value={teacher.subject} color="blue" />
              <EntityCardField icon={GraduationCap} label="Classes" value={String(teacher.classCount)} color="accent" />
            </EntityCard>
          ))}
        </div>
      </div>  )
}
