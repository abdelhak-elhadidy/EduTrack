import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    // Accept current and new password
    return NextResponse.json({
        success: true,
        message: 'Password changed (mock) successfully',
    });
}
