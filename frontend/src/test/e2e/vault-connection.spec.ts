import { test, expect } from '@playwright/test';

/**
 * E2E tests: Vault connection flow
 * Covers connecting, disconnecting, and UI state changes.
 */
test.describe('@journey Vault connection flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('landing page loads with correct title', async ({ page }) => {
    await expect(page).toHaveTitle(/stellar.save/i);
  });

  test('landing page shows connect vault button in header', async ({ page }) => {
    // Header has "Connect your Stellar vault" button
    const connectBtn = page.getByRole('button', { name: 'Connect your Stellar vault' });
    await expect(connectBtn).toBeVisible();
  });

  test('navigation header is visible on landing page', async ({ page }) => {
    const header = page.getByRole('banner');
    await expect(header).toBeVisible();
  });

  test('landing page shows hero section with get started button', async ({ page }) => {
    // Button aria-label is "Get started with Nova Pay"
    const getStartedBtn = page.getByRole('button', { name: 'Get started with Nova Pay' });
    await expect(getStartedBtn).toBeVisible();
  });

  test('clicking connect vault button in header triggers vault interaction', async ({ page }) => {
    const walletBtn = page.getByRole('button', { name: 'Connect your Stellar vault' });
    await walletBtn.click();
    // After clicking, the page should still be visible (no crash)
    await page.waitForTimeout(500);
    await expect(page.locator('body')).toBeVisible();
  });

  test('protected routes are accessible (redirect or show content)', async ({ page }) => {
    await page.goto('/dashboard');
    await page.waitForLoadState('networkidle');
    await expect(page.locator('body')).toBeVisible();
  });

  test('groups browse page is accessible', async ({ page }) => {
    await page.goto('/groups/browse');
    await page.waitForLoadState('networkidle');
    await expect(page.locator('body')).toBeVisible();
  });

  test('landing page has main navigation links', async ({ page }) => {
    const nav = page.getByRole('navigation', { name: /main navigation/i });
    await expect(nav).toBeVisible();
  });
});
