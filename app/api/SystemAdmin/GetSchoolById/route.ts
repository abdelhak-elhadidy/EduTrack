import { NextResponse } from 'next/server';
import { mockDb } from '../../../../lib/api/mock-db';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const id = url.searchParams.get('id') || undefined;
  const school = mockDb.getById(id);
  if (!school) return NextResponse.json({ success: false, message: 'Not found' }, { status: 404 });
  return NextResponse.json(school);
}
