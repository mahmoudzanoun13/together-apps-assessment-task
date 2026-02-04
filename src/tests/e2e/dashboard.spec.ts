import { test, expect } from '@playwright/test';

test('Dashboard full flow: Filter and Dismiss', async ({ page }) => {
  // 1. Navigate to dashboard - increased timeout for slow dev servers
  await page.goto('/', { waitUntil: 'networkidle', timeout: 60000 });
  
  // Wait for content to load - specifically wait for the main heading with a long timeout
  await expect(page.getByRole('heading', { name: 'Enterprise Dashboard' }).first()).toBeVisible({ timeout: 30000 });
  
  // 2. Check metrics are visible
  await expect(page.getByText('CPU Usage')).toBeVisible();
  await expect(page.getByText('Requests')).toBeVisible();

  // 3. Filter activities
  const listLocator = page.locator('.group.flex.items-start');
  await expect(listLocator.first()).toBeVisible();
  const initialItemsCount = await listLocator.count();
  
  const searchInput = page.getByPlaceholder('Search activities...');
  await searchInput.fill('Unauthorized');
  
  // Wait for filtering to take effect - use first() to avoid strict mode issues if multiple elements exist
  await expect(page.getByText('Unauthorized access attempt to /admin').first()).toBeVisible();
  await expect(listLocator).toHaveCount(1);

  // 4. Dismiss an item
  await searchInput.fill('');
  await expect(page.getByText('New user registered').first()).toBeVisible();
  
  const targetItem = page.getByText('New user registered').first();
  // Better locator for the dismiss button
  const dismissButton = page.locator('.group').filter({ hasText: 'New user registered' }).getByTitle('Dismiss');
  
  await targetItem.hover();
  await dismissButton.click();

  // 5. Verify item is gone
  await expect(page.getByText('New user registered')).not.toBeVisible();
});
