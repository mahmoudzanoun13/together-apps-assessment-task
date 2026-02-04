import { NextResponse } from 'next/server';
import { mockMetrics } from '@/lib/data';

export async function GET() {
  console.log(`[API] Fetching metrics at ${new Date().toLocaleTimeString()}`);
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 500));
  return NextResponse.json(mockMetrics);
}
