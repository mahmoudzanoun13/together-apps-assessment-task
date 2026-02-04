export type ActivityType = 'info' | 'warning' | 'success' | 'error';
export type ActivityCategory = 'security' | 'performance' | 'usage' | 'other';

export interface User {
  name: string;
  avatar: string;
}

export interface Activity {
  id: string;
  type: ActivityType;
  category: ActivityCategory;
  message: string;
  user: User;
  timestamp: string;
}

export interface SystemMetrics {
  cpuUsage: number;
  memoryUsage: number;
  uptime: string;
  status: 'optimal' | 'degraded' | 'critical';
  requestsPerSecond: number;
}
