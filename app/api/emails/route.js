import { NextResponse } from 'next/server';
import { getEmailsFromStore } from '@/data/emails-store';

export async function GET() {
  const emails = getEmailsFromStore();
  return NextResponse.json(emails, { status: 200 });
}

