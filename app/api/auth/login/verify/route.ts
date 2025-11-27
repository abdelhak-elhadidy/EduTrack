import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    // Very simple mock: accept any OTP and return logged-in auth
    const body = await request.json().catch(() => ({}));
    const { email } = body || {};

    return NextResponse.json({
        success: true,
        auth: {
            token: 'mock-token-verify-123',
            refreshToken: 'mock-refresh-verify-456',
            tokenExpiry: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
        },
        user: {
            id: 'user-verify-1',
            userName: 'Verified User',
            email: email || 'verified@example.com',
            userType: 'Teacher',
            roles: ['Teacher'],
        },
    });
}
