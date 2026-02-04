'use server';

import { revalidateTag, revalidatePath } from 'next/cache';
import { dismissActivityAction } from '@/lib/data';

export async function dismissActivity(id: string) {
  // Simulate delay
  await new Promise((resolve) => setTimeout(resolve, 500));
  
  await dismissActivityAction(id);
  
  // Revalidate the activities cache tag
  revalidateTag('activities', 'max');
  // Also revalidate the path to ensure the Server Component re-renders with fresh data
  revalidatePath('/', 'page');
  
  return { success: true };
}
