import { describe, it, expect } from 'vitest';
import { formatTimeAgo } from '@/lib/utils';

describe('formatTimeAgo', () => {
  it('should return "Just now" for very recent dates', () => {
    const now = new Date().toISOString();
    expect(formatTimeAgo(now)).toBe('Just now');
  });

  it('should return minutes ago for dates within an hour', () => {
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000).toISOString();
    expect(formatTimeAgo(fiveMinutesAgo)).toBe('5m ago');
  });

  it('should return hours ago for dates within a day', () => {
    const twoHoursAgo = new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString();
    expect(formatTimeAgo(twoHoursAgo)).toBe('2h ago');
  });

  it('should return days ago for dates within a week', () => {
    const threeDaysAgo = new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString();
    expect(formatTimeAgo(threeDaysAgo)).toBe('3d ago');
  });

  it('should return locale date string for older dates', () => {
    const oldDate = new Date('2020-01-01').toISOString();
    expect(formatTimeAgo(oldDate)).toContain('2020');
  });
});
