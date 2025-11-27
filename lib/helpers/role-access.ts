/**
 * Role-based access control utilities
 */

export type UserRole = 'admin' | 'teacher' | 'student' | 'parent' | 'all'

export interface SidebarItem {
  label: string
  href: string
  icon?: string
  role: UserRole
}

/**
 * Check if a user has access to a specific role-protected resource
 * @param requiredRole - The role required to access the resource
 * @param userRole - The current user's role
 * @returns true if user has access, false otherwise
 */
export function hasAccess(requiredRole: UserRole, userRole: UserRole): boolean {
  // 'all' role means anyone can access
  if (requiredRole === 'all') {
    return true
  }
  
  // Exact role match
  return requiredRole === userRole
}

/**
 * Filter sidebar items based on user's role
 * @param items - All sidebar items
 * @param userRole - Current user's role
 * @returns Filtered array of accessible sidebar items
 */
export function filterItemsByRole(items: SidebarItem[], userRole: UserRole): SidebarItem[] {
  return items.filter(item => hasAccess(item.role, userRole))
}

/**
 * Get user role from localStorage (client-side only)
 * @returns User role or null if not found
 */
export function getUserRole(): UserRole | null {
  if (typeof window === 'undefined') return null
  return localStorage.getItem('userRole') as UserRole | null
}

/**
 * Get role badge color based on role type
 * @param role - User role
 * @returns Tailwind CSS color classes
 */
export function getRoleBadgeColor(role: UserRole): string {
  const colorMap: Record<UserRole, string> = {
    admin: 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20',
    teacher: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
    student: 'bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20',
    parent: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20',
    all: 'bg-muted/50 text-muted-foreground border-muted-foreground/20',
  }
  
  return colorMap[role] || colorMap.all
}
