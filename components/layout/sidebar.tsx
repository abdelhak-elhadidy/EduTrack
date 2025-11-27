"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { NotificationBell } from "@/components/notifications/notification-bell"
import { ThemeToggle } from "@/components/layout/theme-toggle"
import { getRoleBadgeColor, type UserRole } from "@/lib/helpers/role-access"
import { Header } from "@/components/layout/header"
import type { LucideIcon } from "lucide-react"
import {
  ChevronLeft,
  ChevronRight,
  LogOut,
  Menu,
  X
} from "lucide-react"
import { cn } from "@/lib/utils"

interface SidebarItem {
  label: string
  href: string
  icon?: LucideIcon
  role?: UserRole
}

interface SidebarProps {
  items: SidebarItem[]
  title: string
  children: React.ReactNode
}

export function Sidebar({ items, title, children }: SidebarProps) {
  const router = useRouter()
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(true)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)

  useEffect(() => {
    const savedState = localStorage.getItem("sidebarOpen")
    if (savedState !== null) {
      setIsOpen(savedState === "true")
    }
  }, [])

  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMobileOpen])

  const toggleSidebar = () => {
    const newState = !isOpen
    setIsOpen(newState)
    localStorage.setItem("sidebarOpen", String(newState))
  }

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("role")
    router.push("/")
  }

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Premium Header with Gradient */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-primary/5 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.1),transparent_50%)]" />

        <div className="relative p-5 border-b border-white/5">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            {/* Logo with Premium Effect */}
            <div className={cn(
              "relative flex items-center justify-center flex-shrink-0 transition-all duration-500 ease-out",
              isOpen ? "w-11 h-11" : "w-10 h-10"
            )}>
              <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-primary/70 rounded-2xl blur-sm opacity-75 group-hover:opacity-100 transition-opacity" />
              <div className="relative w-full h-full bg-gradient-to-br from-primary to-primary/80 rounded-2xl flex items-center justify-center shadow-2xl shadow-primary/50 ring-1 ring-white/10">
                <span className="text-primary-foreground font-bold text-xl tracking-tight">
                  {title.charAt(0)}
                </span>
              </div>
            </div>

            {/* Animated Title */}
            <div className={cn(
              "transition-all duration-300 overflow-hidden",
              isOpen ? "opacity-100 w-auto" : "opacity-0 w-0"
            )}>
              <h1 className="text-lg font-bold text-foreground tracking-tight whitespace-nowrap">
                {title}
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation with Premium Styling */}
      <nav className="flex-1 p-3 overflow-y-auto overflow-x-hidden scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent hover:scrollbar-thumb-white/20">
        <div className="space-y-1">
          {items.map((item, index) => {
            const isActive = pathname === item.href
            const isHovered = hoveredItem === item.href

            return (
              <Link
                key={item.href}
                href={item.href}
                className="block"
              >
                <div
                  className={cn(
                    "relative group rounded-xl transition-all duration-300 ease-out",
                    "transform-gpu will-change-transform",
                    isActive && "scale-[1.02]",
                    isHovered && !isActive && "scale-[1.01]"
                  )}
                  style={{
                    animation: `slideIn 0.4s ease-out ${index * 0.05}s both`
                  }}
                >
                  {/* Active/Hover Background Glow */}
                  {(isActive || isHovered) && (
                    <div className={cn(
                      "absolute inset-0 rounded-xl transition-all duration-300",
                      isActive
                        ? "bg-gradient-to-r from-primary/20 via-primary/10 to-transparent opacity-100 shadow-lg shadow-primary/5"
                        : "bg-gradient-to-r from-white/5 to-transparent opacity-100"
                    )} />
                  )}

                  {/* Active Indicator Bar */}
                  <div className={cn(
                    "absolute left-0 top-1/2 -translate-y-1/2 w-1 rounded-r-full transition-all duration-300",
                    isActive
                      ? "h-8 bg-gradient-to-b from-primary via-primary to-primary/80 shadow-lg shadow-primary/50"
                      : "h-0 bg-primary"
                  )} />

                  <div className={cn(
                    "relative flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-300",
                    "hover:bg-white/5",
                    isActive && "bg-white/5",
                    !isOpen && "justify-center px-3"
                  )}>
                    {/* Icon Container */}
                    <div className={cn(
                      "flex items-center justify-center flex-shrink-0 transition-all duration-300",
                      isActive ? "scale-110" : "group-hover:scale-110",
                      isOpen ? "w-5" : "w-6"
                    )}>
                      {item.icon ? (
                        <item.icon className={cn(
                          "w-5 h-5 transition-all duration-300",
                          isActive
                            ? "text-primary drop-shadow-[0_0_8px_rgba(var(--primary),0.5)]"
                            : "text-muted-foreground group-hover:text-foreground"
                        )} />
                      ) : (
                        <span className={cn(
                          "text-xl transition-all duration-300",
                          isActive
                            ? "text-primary drop-shadow-[0_0_8px_rgba(var(--primary),0.5)]"
                            : "text-muted-foreground group-hover:text-foreground"
                        )}>
                          •
                        </span>
                      )}
                    </div>

                    {/* Label with Smooth Fade */}
                    <span className={cn(
                      "font-medium text-sm transition-all duration-300 whitespace-nowrap",
                      isActive
                        ? "text-foreground font-semibold"
                        : "text-muted-foreground group-hover:text-foreground",
                      isOpen ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2 absolute"
                    )}>
                      {item.label}
                    </span>

                    {/* Role Badge */}
                    {item.role && isOpen && (
                      <Badge
                        variant="outline"
                        className={cn(
                          "ml-auto text-[10px] px-1.5 py-0 h-5 font-medium transition-all duration-300",
                          isActive
                            ? getRoleBadgeColor(item.role)
                            : "bg-muted/50 text-muted-foreground border-muted-foreground/20 group-hover:bg-muted"
                        )}
                      >
                        {item.role}
                      </Badge>
                    )}

                    {/* Shimmer Effect on Hover */}
                    <div className={cn(
                      "absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                      "bg-gradient-to-r from-transparent via-white/5 to-transparent",
                      "transform -skew-x-12 group-hover:animate-shimmer"
                    )} />
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </nav>

      {/* Premium Footer */}
      <div className="relative mt-auto">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        <div className="p-3 space-y-2 bg-gradient-to-b from-transparent to-black/10 backdrop-blur-sm">
          {/* Theme Toggle Row */}
          <div className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-300",
            "hover:bg-white/5 backdrop-blur-sm",
            !isOpen && "justify-center px-2"
          )}>
            {isOpen && (
              <span className="text-sm font-medium text-muted-foreground flex-1">
                Appearance
              </span>
            )}
            <ThemeToggle />
          </div>

          {/* Collapse Button */}
          <Button
            onClick={toggleSidebar}
            variant="ghost"
            size={isOpen ? "default" : "icon"}
            className={cn(
              "w-full group relative overflow-hidden rounded-xl transition-all duration-300",
              "hover:bg-white/5 border border-white/5 hover:border-white/10",
              !isOpen && "justify-center"
            )}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            {isOpen ? (
              <>
                <ChevronLeft className="w-4 h-4 mr-2 transition-transform group-hover:-translate-x-1" />
                <span className="font-medium text-sm">Collapse</span>
              </>
            ) : (
              <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            )}
          </Button>

          {/* Logout Button */}
          <Button
            onClick={handleLogout}
            variant="destructive"
            size={isOpen ? "default" : "icon"}
            className={cn(
              "w-full relative overflow-hidden rounded-xl transition-all duration-300",
              "bg-gradient-to-r from-destructive to-destructive/90",
              "hover:shadow-lg hover:shadow-destructive/30 hover:scale-[1.02]",
              "border border-destructive/20 hover:border-destructive/40",
              !isOpen && "justify-center"
            )}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 hover:opacity-100 transition-opacity" />
            {isOpen ? (
              <>
                <LogOut className="w-4 h-4 mr-2" />
                <span className="font-medium text-sm">Sign Out</span>
              </>
            ) : (
              <LogOut className="w-4 h-4" />
            )}
          </Button>
        </div>
      </div>
    </div>
  )

  return (
    <div className="flex h-screen bg-background">
      {/* Mobile Menu Button - Premium Floating */}
      <Button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        variant="ghost"
        size="icon"
        className={cn(
          "fixed top-4 left-4 z-50 lg:hidden",
          "w-12 h-12 rounded-2xl",
          "bg-background/80 backdrop-blur-xl shadow-2xl shadow-black/20",
          "border border-white/10 hover:border-white/20",
          "transition-all duration-300 hover:scale-110",
          isMobileOpen && "bg-background/95"
        )}
      >
        {isMobileOpen ? (
          <X className="w-5 h-5 transition-transform duration-300 rotate-90" />
        ) : (
          <Menu className="w-5 h-5" />
        )}
      </Button>

      {/* Mobile Overlay with Blur */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-md z-40 lg:hidden animate-in fade-in duration-300"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Desktop Sidebar - Premium Glass Effect */}
      <aside
        className={cn(
          "hidden lg:flex flex-col h-screen sticky top-0",
          "bg-gradient-to-b from-background/95 via-background/98 to-background",
          "backdrop-blur-xl border-r border-white/5",
          "transition-all duration-500 ease-out",
          "shadow-2xl shadow-black/10",
          isOpen ? "w-72" : "w-20"
        )}
        role="navigation"
        aria-label="Main navigation"
      >
        {/* Ambient Glow Effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent pointer-events-none opacity-60" />
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none opacity-20" />

        <div className="relative z-10 h-full">
          <SidebarContent />
        </div>
      </aside>

      {/* Mobile Sidebar - Slide In Effect */}
      <aside
        className={cn(
          "fixed top-0 left-0 z-40 flex flex-col h-screen lg:hidden w-80",
          "bg-gradient-to-b from-background via-background/98 to-background",
          "backdrop-blur-2xl border-r border-white/10 shadow-2xl",
          "transition-transform duration-500 ease-out",
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent pointer-events-none" />
        <div className="relative z-10 h-full">
          <SidebarContent />
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <Header
          onMenuClick={() => setIsMobileOpen(!isMobileOpen)}
          showMobileMenu={true}
        />
        <div className="flex-1 overflow-auto">
          <div className="p-8">{children}</div>
        </div>
      </main>

    </div>
  )
}
