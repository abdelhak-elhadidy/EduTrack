"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import {
    InputOTP,
    InputOTPGroup,
    InputOTPSlot,
} from "@/components/ui/input-otp"

import { authService } from "@/lib/api/auth"
import { toast } from "sonner"

export default function VerifyOTPPage() {
    const router = useRouter()
    const [otp, setOtp] = useState("")
    const [email, setEmail] = useState("")
    const [isLoading, setIsLoading] = useState(false)
    const [timeLeft, setTimeLeft] = useState(30)

    useEffect(() => {
        const storedEmail = localStorage.getItem("resetEmail")
        if (storedEmail) {
            setEmail(storedEmail)
        } else {
            router.push("/forgot-password")
        }

        const timer = setInterval(() => {
            setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0))
        }, 1000)

        return () => clearInterval(timer)
    }, [router])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (otp.length !== 6) return

        setIsLoading(true)

        try {
            const data = await authService.verifyResetOtp({ email, otp })

            if (data.success && data.resetToken) {
                localStorage.setItem("resetToken", data.resetToken)
                toast.success("OTP verified successfully")
                router.push("/reset-password")
            } else {
                throw new Error(data.message || "Invalid OTP")
            }
        } catch (error: any) {
            toast.error(error.message || "Verification failed")
        } finally {
            setIsLoading(false)
        }
    }

    const handleResend = async () => {
        try {
            await authService.forgotPassword(email)
            setTimeLeft(30)
            toast.success("Code resent successfully")
        } catch (error) {
            toast.error("Failed to resend code")
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-background via-muted/30 to-background p-6">
            <Card className="w-full max-w-md shadow-lg">
                <CardHeader>
                    <CardTitle className="text-2xl">Verify Email</CardTitle>
                    <CardDescription className="text-base">
                        We've sent a 6-digit code to <span className="font-medium text-foreground">{email}</span>
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2.5 flex flex-col items-center">
                            <Label htmlFor="otp" className="sr-only">
                                One-Time Password
                            </Label>
                            <InputOTP
                                maxLength={6}
                                value={otp}
                                onChange={(value) => setOtp(value)}
                            >
                                <InputOTPGroup>
                                    <InputOTPSlot index={0} />
                                    <InputOTPSlot index={1} />
                                    <InputOTPSlot index={2} />
                                    <InputOTPSlot index={3} />
                                    <InputOTPSlot index={4} />
                                    <InputOTPSlot index={5} />
                                </InputOTPGroup>
                            </InputOTP>
                            <p className="text-sm text-muted-foreground mt-2">
                                Enter the 6-digit code from your email.
                            </p>
                        </div>

                        <Button
                            type="submit"
                            disabled={isLoading || otp.length !== 6}
                            className="w-full"
                            size="lg"
                        >
                            {isLoading ? "Verifying..." : "Verify Code"}
                        </Button>
                    </form>

                    <div className="mt-6 text-center space-y-4">
                        <div className="text-sm">
                            Didn't receive the code?{" "}
                            <button
                                onClick={handleResend}
                                disabled={timeLeft > 0}
                                className="text-primary font-medium hover:underline disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Resend {timeLeft > 0 && `(${timeLeft}s)`}
                            </button>
                        </div>

                        <Link
                            href="/forgot-password"
                            className="inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-colors"
                        >
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Change Email
                        </Link>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
