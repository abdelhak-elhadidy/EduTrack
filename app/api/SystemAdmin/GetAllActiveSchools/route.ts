import { NextResponse } from 'next/server';
import { mockDb } from '../../../../lib/api/mock-db';

export async function GET() {
  const active = mockDb.getAllActive();
  return NextResponse.json({
    statusCode: 200,
    message: 'OK',
    traceId: 'trace-mock-1',
    value: active,
  });
}
