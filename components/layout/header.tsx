"use client"

import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { NotificationBell } from "@/components/notifications/notification-bell"
import { ThemeToggle } from "@/components/layout/theme-toggle"
import {
    Search,
    User,
    Settings,
    LogOut,
    ChevronDown,
    Menu,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface HeaderProps {
    onMenuClick?: () => void
    showMobileMenu?: boolean
}

export function Header({ onMenuClick, showMobileMenu = true }: HeaderProps) {
    const pathname = usePathname()
    const [user, setUser] = useState<{
        name: string
        email: string
        role: string
        avatar?: string
    } | null>(null)
    const [searchQuery, setSearchQuery] = useState("")

    useEffect(() => {
        // Get user data from localStorage
        const storedRole = localStorage.getItem("userRole")
        const storedEmail = localStorage.getItem("userEmail") || "user@school.com"
        const storedName = localStorage.getItem("userName") || "User"

        setUser({
            name: storedName,
            email: storedEmail,
            role: storedRole || "user",
        })
    }, [])

    // Get page title from pathname
    const getPageTitle = () => {
        const segments = pathname.split("/").filter(Boolean)
        if (segments.length === 0) return "Dashboard"

        const lastSegment = segments[segments.length - 1]
        return lastSegment
            .split("-")
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ")
    }

    // Get breadcrumb from pathname
    const getBreadcrumb = () => {
        const segments = pathname.split("/").filter(Boolean)
        return segments.map((segment, index) => ({
            label: segment.charAt(0).toUpperCase() + segment.slice(1),
            href: "/" + segments.slice(0, index + 1).join("/"),
            isLast: index === segments.length - 1,
        }))
    }

    const handleLogout = () => {
        localStorage.removeItem("token")
        localStorage.removeItem("userRole")
        localStorage.removeItem("userEmail")
        localStorage.removeItem("userName")
        window.location.href = "/"
    }

    const userId = "user-1"
    const breadcrumb = getBreadcrumb()

    return (
        <header className="sticky top-0 z-30 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="flex h-16 items-center gap-4 px-4 sm:px-6 lg:px-8">
                {/* Mobile Menu Button */}
                {showMobileMenu && (
                    <Button
                        variant="ghost"
                        size="icon"
                        className="lg:hidden"
                        onClick={onMenuClick}
                    >
                        <Menu className="h-5 w-5" />
                    </Button>
                )}

                {/* Breadcrumb & Page Title */}
                <div className="flex-1 min-w-0">
                    {/* Breadcrumb */}
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                        {breadcrumb.map((item, index) => (
                            <div key={item.href} className="flex items-center gap-2">
                                <span
                                    className={cn(
                                        "transition-colors hover:text-foreground cursor-pointer",
                                        item.isLast && "text-foreground font-medium"
                                    )}
                                >
                                    {item.label}
                                </span>
                                {!item.isLast && (
                                    <span className="text-muted-foreground/50">/</span>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Page Title */}
                    <h1 className="text-xl font-semibold tracking-tight truncate">
                        {getPageTitle()}
                    </h1>
                </div>

                {/* Search Bar - Hidden on mobile */}
                <div className="hidden md:flex flex-1 max-w-md">
                    <div className="relative w-full">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                            type="search"
                            placeholder="Search..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-9 pr-4 h-10 bg-muted/50 border-muted-foreground/20 focus-visible:ring-primary/30"
                        />
                    </div>
                </div>

                {/* Right Side Actions */}
                <div className="flex items-center gap-2">
                    {/* Theme Toggle */}
                    <ThemeToggle />

                    {/* Notifications */}
                    <NotificationBell userId={userId} />

                    {/* User Menu */}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button
                                variant="ghost"
                                className="relative h-10 px-2 hover:bg-muted/50"
                            >
                                <div className="flex items-center gap-2">
                                    <Avatar className="h-8 w-8 ring-2 ring-background">
                                        <AvatarImage src={user?.avatar} alt={user?.name} />
                                        <AvatarFallback className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground text-sm font-semibold">
                                            {user?.name
                                                .split(" ")
                                                .map((n) => n[0])
                                                .join("")
                                                .toUpperCase()
                                                .slice(0, 2)}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className="hidden lg:flex flex-col items-start mr-1">
                                        <span className="text-sm font-medium leading-none">
                                            {user?.name}
                                        </span>
                                        <span className="text-xs text-muted-foreground leading-none mt-1">
                                            {user?.email}
                                        </span>
                                    </div>
                                    <ChevronDown className="h-4 w-4 text-muted-foreground hidden lg:block" />
                                </div>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-56">
                            <DropdownMenuLabel>
                                <div className="flex flex-col space-y-1">
                                    <p className="text-sm font-medium leading-none">{user?.name}</p>
                                    <p className="text-xs leading-none text-muted-foreground">
                                        {user?.email}
                                    </p>
                                    <Badge
                                        variant="outline"
                                        className="w-fit mt-1.5 text-[10px] px-1.5 py-0 h-5"
                                    >
                                        {user?.role}
                                    </Badge>
                                </div>
                            </DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="cursor-pointer">
                                <User className="mr-2 h-4 w-4" />
                                <span>Profile</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem className="cursor-pointer">
                                <Settings className="mr-2 h-4 w-4" />
                                <span>Settings</span>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                                className="cursor-pointer text-destructive focus:text-destructive"
                                onClick={handleLogout}
                            >
                                <LogOut className="mr-2 h-4 w-4" />
                                <span>Log out</span>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>

            {/* Mobile Search Bar */}
            <div className="md:hidden border-t border-border/40 px-4 py-3">
                <div className="relative w-full">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                        type="search"
                        placeholder="Search..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-9 pr-4 h-9 bg-muted/50 border-muted-foreground/20"
                    />
                </div>
            </div>
        </header>
    )
}
