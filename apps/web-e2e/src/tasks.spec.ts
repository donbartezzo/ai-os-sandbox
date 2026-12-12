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

test('odrzuca tytuł z samych spacji', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Tytuł').fill('   ');
  await page.getByRole('button', { name: 'Dodaj' }).click();
  await expect(page.getByRole('alert')).toHaveText('Tytuł jest wymagany');
});
