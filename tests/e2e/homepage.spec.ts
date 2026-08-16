import { test, expect } from '@playwright/test';

test.describe('Homepage', () => {
  test('loads and has no console errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });

    await page.goto('/');
    await expect(page).toHaveTitle(/PAKUANTARA/);
    expect(errors).toEqual([]);
  });

  test('desktop nav scrolls to sections', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Layanan', exact: true }).first().click();
    await expect(page).toHaveURL(/#layanan$/);
  });

  test('language switch toggles hero copy', async ({ page }) => {
    await page.goto('/');
    const heading = page.getByRole('heading', { level: 1 });
    const before = await heading.textContent();

    await page.getByRole('button', { name: /switch language/i }).click();

    await expect(heading).not.toHaveText(before ?? '');
  });

  test('primary contact CTA scrolls to the contact form', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: /konsultasikan kebutuhan anda/i }).click();
    await expect(page).toHaveURL(/#kontak$/);
    await expect(page.locator('#fname')).toBeVisible();
  });

  test('contact form blocks submission until required fields are filled', async ({ page }) => {
    await page.goto('/#kontak');
    const submit = page.getByRole('button', { name: /kirim|send/i });
    await submit.click();
    // Native HTML5 validation should keep us on the page (no mailto navigation).
    await expect(page).toHaveURL(/#kontak$/);
  });
});

test.describe('Mobile navigation', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('menu button opens and closes the mobile panel', async ({ page }) => {
    await page.goto('/');
    const menuButton = page.locator('#mobile-menu-button');
    const panel = page.locator('#mobile-panel');

    await expect(menuButton).toHaveAttribute('aria-expanded', 'false');
    await menuButton.click();
    await expect(menuButton).toHaveAttribute('aria-expanded', 'true');
    await expect(panel).toHaveClass(/opacity-100/);

    await menuButton.click();
    await expect(menuButton).toHaveAttribute('aria-expanded', 'false');
  });
});
