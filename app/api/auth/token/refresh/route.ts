import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    const body = await request.json().catch(() => ({}));
    const { refreshtoken } = body || {};

    if (!refreshtoken) {
        return NextResponse.json({ success: false, message: 'No refresh token provided' }, { status: 400 });
    }

    return NextResponse.json({
        success: true,
        auth: {
            token: 'mock-refreshed-token-789',
            refreshToken: 'mock-refresh-789',
            tokenExpiry: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
        },
    });
}
