import { NextResponse } from 'next/server';
import { mockDb } from '../../../../lib/api/mock-db';

export async function POST(request: Request) {
    const url = new URL(request.url);
    const id = url.searchParams.get('Id') || undefined;
    const result = mockDb.approve(id);
    if (!result) return NextResponse.json({ success: false, message: 'School not found' }, { status: 404 });
    return NextResponse.json({ success: true, data: result });
}
