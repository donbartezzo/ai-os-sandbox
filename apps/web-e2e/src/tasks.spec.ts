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

test('usuwa zakończone zadania po potwierdzeniu', async ({ page }) => {
  const title = `Do usunięcia ${Date.now()}`;
  await page.goto('/');
  await page.getByLabel('Tytuł').fill(title);
  await page.getByRole('button', { name: 'Dodaj' }).click();
  await page.getByRole('checkbox', { name: title }).click();
  await page.getByRole('button', { name: /Usuń zakończone/ }).click();
  await expect(page.getByRole('alertdialog')).toContainText(
    'nie da się cofnąć',
  );
  await page.getByRole('button', { name: 'Usuń', exact: true }).click();
  await expect(page.getByText(title)).toHaveCount(0);
});
