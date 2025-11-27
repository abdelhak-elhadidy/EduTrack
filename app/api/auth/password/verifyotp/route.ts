import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  // Accept any OTP, return a reset token
  return NextResponse.json({
    success: true,
    resetToken: 'mock-reset-token-123',
  });
}
