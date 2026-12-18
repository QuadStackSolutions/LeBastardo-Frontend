
import { test, expect } from '@playwright/test';

test.describe('Le Bastardo | Aplicación', () => {
  test('debería cargar correctamente la página inicial', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle(/Le Bastardo/i);
    await expect(
      page.getByRole('heading', {
        name: 'Hello, Le Bastardo',
      }),
    ).toBeVisible();

    await expect(
      page.getByText('Congratulations! Your app is running.'),
    ).toBeVisible();
  });
});
