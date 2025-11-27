import { NextResponse } from 'next/server';
import { mockDb } from '../../../../lib/api/mock-db';

export async function POST(request: Request) {
    const body = await request.json().catch(() => ({}));
    const created = mockDb.add(body || {});
    return NextResponse.json({ success: true, data: created });
}
