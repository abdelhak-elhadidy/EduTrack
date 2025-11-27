import { NextResponse } from 'next/server';
import { mockDb } from '../../../../lib/api/mock-db';

export async function GET() {
    const pending = mockDb.getPending();
    return NextResponse.json(pending);
}
