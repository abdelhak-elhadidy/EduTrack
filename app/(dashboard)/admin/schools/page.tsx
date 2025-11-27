"use client"

import { useState, useEffect } from "react"
import { PageHeader } from "@/components/core/common-components"
import { EntityForm } from "@/components/forms/entity-form"
import { EntityCard, EntityCardField } from "@/components/core/entity-card"
import { FormField } from "@/components/forms/form-field"
import { Button } from "@/components/ui/button"
import { adminSidebarItems } from "@/lib/constants/sidebar-items"
import { Plus, Building2, Users, Phone, MapPin, UserCheck, X } from "lucide-react"
import { systemAdminService } from "@/lib/api/system-admin"
import { SchoolDTO } from "@/lib/api/types"
import { toast } from "sonner"

interface School {
  id: string
  name: string
  address: string
  phone: string
  principalName: string
  studentCount: number
}

export default function SchoolsPage() {
  const [schools, setSchools] = useState<School[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    phone: "",
    principalName: "",
  })

  const fetchSchools = async () => {
    try {
      setIsLoading(true)
      const response = await systemAdminService.getAllActiveSchools()
      const data = response.value || []
      const mappedSchools: School[] = data.map((s: SchoolDTO) => ({
        id: s.id || "",
        name: s.name || "Unknown",
        address: [s.addresslocation, s.addresscity, s.addressgovernrate, s.addresscountry].filter(Boolean).join(", ") || "No address",
        phone: s.phone || "",
        principalName: "N/A", // Not in API
        studentCount: 0 // Not in API
      }))
      setSchools(mappedSchools)
    } catch (error) {
      console.error("Failed to fetch schools:", error)
      toast.error("Failed to load schools")
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchSchools()
  }, [])

  const handleAddSchool = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await systemAdminService.addNewSchool({
        name: formData.name,
        addressLocation: formData.address,
        phone: formData.phone,
        // principalName is not supported by API
      })
      toast.success("School added successfully")
      setFormData({ name: "", address: "", phone: "", principalName: "" })
      setShowForm(false)
      fetchSchools()
    } catch (error: any) {
      toast.error(error.message || "Failed to add school")
    }
  }

  const handleDeleteSchool = async (id: string) => {
    try {
      await systemAdminService.deleteSchoolById(id)
      setSchools(schools.filter((s) => s.id !== id))
      toast.success("School deleted successfully")
    } catch (error: any) {
      toast.error(error.message || "Failed to delete school")
    }
  }

  return (
    <div className="space-y-8">
      <PageHeader
        title="Schools Management"
        description="Manage all schools in the system"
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
                Add School
              </>
            )}
          </Button>
        }
      />

      {showForm && (
        <EntityForm
          title="Add New School"
          icon={Building2}
          onSubmit={handleAddSchool}
          submitLabel="Add School"
        >
          <FormField
            id="name"
            label="School Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Enter school name"
            required
            icon={Building2}
          />
          <FormField
            id="phone"
            label="Phone"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="555-0100"
            required
            icon={Phone}
          />
          <FormField
            id="address"
            label="Address"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            placeholder="123 Main St, City"
            required
            icon={MapPin}
          />
          <FormField
            id="principal"
            label="Principal Name"
            value={formData.principalName}
            onChange={(e) => setFormData({ ...formData, principalName: e.target.value })}
            placeholder="Dr. John Smith"
            required
            icon={UserCheck}
          />
        </EntityForm>
      )}

      {isLoading ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent"></div>
        </div>
      ) : (
        <div className="grid gap-6">
          {schools.map((school) => (
            <EntityCard
              key={school.id}
              icon={Building2}
              title={school.name}
              subtitle={school.address}
              subtitleIcon={MapPin}
              onDelete={() => handleDeleteSchool(school.id)}
            >
              <EntityCardField icon={UserCheck} label="Principal" value={school.principalName} />
              <EntityCardField icon={Phone} label="Phone" value={school.phone} color="blue" />
              <EntityCardField icon={Users} label="Students" value={school.studentCount} color="accent" />
            </EntityCard>
          ))}
        </div>
      )}
    </div>)
}
