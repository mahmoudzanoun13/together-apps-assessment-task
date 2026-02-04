import { NextResponse } from 'next/server';
import { getInternalActivities } from '@/lib/data';

export async function GET() {
  console.log(`[API] Fetching activities at ${new Date().toLocaleTimeString()}`);
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return NextResponse.json(getInternalActivities());
}
