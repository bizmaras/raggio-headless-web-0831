import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

export async function POST() {
  return NextResponse.json({ success: false, error: 'Endpoint disabled' }, { status: 410 });
}

export async function GET() {
  return NextResponse.json({ success: false, error: 'Endpoint disabled' }, { status: 410 });
}
