import { expect, test } from '@playwright/test';

test('dodaje i kończy zadanie', async ({ page }) => {
  const title = `Zadanie ${Date.now()}`;
  await page.goto('/');
  await page.getByLabel('Tytuł').fill(title);
  await page.getByRole('button', { name: 'Dodaj' }).click();
  const checkbox = page.getByRole('checkbox', { name: title });
  await checkbox.click();
  await expect(checkbox).toBeChecked();
});
