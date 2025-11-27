import { NextResponse } from 'next/server';
import { mockDb } from '../../../../lib/api/mock-db';

export async function DELETE(request: Request) {
  const url = new URL(request.url);
  const id = url.searchParams.get('id') || undefined;
  const ok = mockDb.deleteById(id);
  if (!ok) return NextResponse.json({ success: false, message: 'School not found' }, { status: 404 });
  return NextResponse.json({ success: true, message: 'Deleted' });
}
