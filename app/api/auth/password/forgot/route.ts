import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const url = new URL(request.url);
  const email = url.searchParams.get('email') || undefined;

  return NextResponse.json({
    success: true,
    requiresVerification: true,
    otpExpiresAt: new Date(Date.now() + 5 * 60 * 1000).toISOString(),
    remainingResends: 3,
    message: `Forgot password OTP sent to ${email || 'email'}`,
  });
}
