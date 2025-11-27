/**
 * Form field configuration type
 */
export interface FormField {
  id: string
  label: string
  type?: string
  placeholder?: string
  icon?: React.ReactNode
  required?: boolean
}

/**
 * Generic form data handler
 */
export function createFormHandler<T extends Record<string, any>>(
  setFormData: React.Dispatch<React.SetStateAction<T>>
) {
  return (field: keyof T) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }))
  }
}

/**
 * Reset form to initial state
 */
export function resetForm<T extends Record<string, any>>(
  initialState: T,
  setFormData: React.Dispatch<React.SetStateAction<T>>
) {
  setFormData(initialState)
}

/**
 * Validate required fields in form
 */
export function validateForm<T extends Record<string, any>>(
  formData: T,
  requiredFields: (keyof T)[]
): boolean {
  return requiredFields.every((field) => {
    const value = formData[field]
    return value !== null && value !== undefined && value !== ''
  })
}
