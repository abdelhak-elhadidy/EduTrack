import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const { email } = body || {};

  return NextResponse.json({
    success: true,
    message: `Registered mock user ${email || 'unknown'}`,
  });
}
