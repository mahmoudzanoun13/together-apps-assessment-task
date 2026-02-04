import { Activity, SystemMetrics } from '@/types';

export const mockActivities: Activity[] = [
  {
    id: '1',
    type: 'info',
    category: 'usage',
    message: 'New user registered',
    user: { name: 'Alice', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice' },
    timestamp: new Date().toISOString(),
  },
  {
    id: '2',
    type: 'warning',
    category: 'security',
    message: 'Failed login attempt from IP 192.168.1.1',
    user: { name: 'System', avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=System' },
    timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
  },
  {
    id: '3',
    type: 'success',
    category: 'performance',
    message: 'Database backup completed successfully',
    user: { name: 'Bob', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob' },
    timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
  },
  {
    id: '4',
    type: 'error',
    category: 'security',
    message: 'Unauthorized access attempt to /admin',
    user: { name: 'Unknown', avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=U' },
    timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
  },
  {
    id: '5',
    type: 'info',
    category: 'usage',
    message: 'New billing report generated',
    user: { name: 'Charlie', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Charlie' },
    timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
  }
];

export const mockMetrics: SystemMetrics = {
  cpuUsage: 45,
  memoryUsage: 62,
  uptime: '12d 4h 32m',
  status: 'optimal',
  requestsPerSecond: 1250,
};

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

// In development, Next.js clears the module cache frequently.
// Using globalThis ensures the mock data state is preserved across reloads.
const globalForData = globalThis as unknown as {
  internalActivities: Activity[] | undefined;
};

if (!globalForData.internalActivities) {
  globalForData.internalActivities = [...mockActivities];
}

export async function getActivities(): Promise<Activity[]> {
  const res = await fetch(`${BASE_URL}/api/activities`, {
    next: { revalidate: 60, tags: ['activities'] },
  });
  if (!res.ok) throw new Error('Failed to fetch activities');
  return res.json();
}

export async function dismissActivityAction(id: string) {
  if (globalForData.internalActivities) {
    console.log(`Dismissing activity: ${id}`);
    globalForData.internalActivities = globalForData.internalActivities.filter(a => a.id !== id);
    console.log(`Remaining activities: ${globalForData.internalActivities.length}`);
  }
}

export function getInternalActivities() {
  return globalForData.internalActivities || mockActivities;
}

export async function getMetrics(): Promise<SystemMetrics> {
  const res = await fetch(`${BASE_URL}/api/metrics`, {
    next: { revalidate: 60, tags: ['metrics'] },
  });
  if (!res.ok) throw new Error('Failed to fetch metrics');
  return res.json();
}
