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

test('archiwizuje zakończone zadanie i pokazuje je w archiwum', async ({
  page,
}) => {
  const title = `Zadanie ${Date.now()}`;
  await page.goto('/');
  await page.getByLabel('Tytuł').fill(title);
  await page.getByRole('button', { name: 'Dodaj' }).click();
  await page.getByRole('checkbox', { name: title }).click();
  await page
    .getByRole('listitem')
    .filter({ hasText: title })
    .getByRole('button', { name: 'Archiwizuj' })
    .click();
  await expect(page.getByText(title)).toHaveCount(0);
  await page.getByLabel('Pokaż archiwum').check();
  await expect(page.getByText(title)).toBeVisible();
});
