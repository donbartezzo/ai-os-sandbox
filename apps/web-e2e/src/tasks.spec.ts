import { expect, test } from '@playwright/test';

test('filtr priorytetu pozostaje po dodaniu i zakończeniu zadania', async ({
  page,
}) => {
  const title = `Wysokie ${Date.now()}`;
  await page.goto('/');
  await page.getByLabel('Filtr priorytetu').selectOption('high');
  await page.getByLabel('Tytuł').fill(title);
  await page.locator('select[name=priority]').selectOption('high');
  await page.getByRole('button', { name: 'Dodaj' }).click();
  const checkbox = page.getByRole('checkbox', { name: title });
  await checkbox.click();
  await expect(checkbox).toBeChecked();
  await expect(page.getByLabel('Filtr priorytetu')).toHaveValue('high');
  await expect(
    page.getByRole('checkbox', { name: 'Przykładowe zadanie' }),
  ).toHaveCount(0);
});

test('dodaje i kończy zadanie', async ({ page }) => {
  const title = `Zadanie ${Date.now()}`;
  await page.goto('/');
  await page.getByLabel('Tytuł').fill(title);
  await page.getByRole('button', { name: 'Dodaj' }).click();
  const checkbox = page.getByRole('checkbox', { name: title });
  await checkbox.click();
  await expect(checkbox).toBeChecked();
});
