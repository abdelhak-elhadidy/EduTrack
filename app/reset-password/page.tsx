"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Lock, CheckCircle2 } from "lucide-react"
import Link from "next/link"

import { authService } from "@/lib/api/auth"
import { toast } from "sonner"

export default function ResetPasswordPage() {
    const router = useRouter()
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [isLoading, setIsLoading] = useState(false)
    const [isSuccess, setIsSuccess] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (password !== confirmPassword) return

        const email = localStorage.getItem("resetEmail")
        const resetToken = localStorage.getItem("resetToken")

        if (!email || !resetToken) {
            toast.error("Missing reset information. Please start over.")
            router.push("/forgot-password")
            return
        }

        setIsLoading(true)

        try {
            await authService.resetPassword({
                email,
                resetToken,
                newPassword: password
            })

            setIsSuccess(true)

            // Clear stored info
            localStorage.removeItem("resetEmail")
            localStorage.removeItem("resetToken")
        } catch (error: any) {
            toast.error(error.message || "Failed to reset password")
        } finally {
            setIsLoading(false)
        }
    }

    if (isSuccess) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-background via-muted/30 to-background p-6">
                <Card className="w-full max-w-md shadow-lg text-center">
                    <CardContent className="pt-10 pb-10 space-y-6">
                        <div className="mx-auto w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                            <CheckCircle2 className="w-8 h-8 text-green-600 dark:text-green-400" />
                        </div>
                        <div className="space-y-2">
                            <h2 className="text-2xl font-semibold">Password Reset!</h2>
                            <p className="text-muted-foreground">
                                Your password has been successfully reset. You can now log in with your new password.
                            </p>
                        </div>
                        <Button asChild className="w-full" size="lg">
                            <Link href="/login">Back to Login</Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
        )
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-background via-muted/30 to-background p-6">
            <Card className="w-full max-w-md shadow-lg">
                <CardHeader>
                    <CardTitle className="text-2xl">Reset Password</CardTitle>
                    <CardDescription className="text-base">
                        Create a new strong password for your account.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="space-y-2.5">
                            <Label htmlFor="password" className="text-sm font-medium">
                                New Password
                            </Label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <Input
                                    id="password"
                                    type="password"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="pl-9"
                                    required
                                    minLength={8}
                                />
                            </div>
                        </div>

                        <div className="space-y-2.5">
                            <Label htmlFor="confirmPassword" className="text-sm font-medium">
                                Confirm Password
                            </Label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <Input
                                    id="confirmPassword"
                                    type="password"
                                    placeholder="••••••••"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className="pl-9"
                                    required
                                    minLength={8}
                                />
                            </div>
                            {password && confirmPassword && password !== confirmPassword && (
                                <p className="text-xs text-destructive">Passwords do not match</p>
                            )}
                        </div>

                        <Button
                            type="submit"
                            disabled={isLoading || !password || !confirmPassword || password !== confirmPassword}
                            className="w-full"
                            size="lg"
                        >
                            {isLoading ? "Resetting..." : "Reset Password"}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}
