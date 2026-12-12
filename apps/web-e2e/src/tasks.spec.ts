import { expect, test } from '@playwright/test';

test('dodaje i kończy zadanie', async ({ page }) => {
  const title = `Zadanie ${Date.now()}`;
  await page.goto('/');
  const counter = page.getByTestId('open-count');
  const open = async () =>
    Number((await counter.textContent())?.replace(/\D/g, ''));
  const before = await open();
  await page.getByLabel('Tytuł').fill(title);
  await page.getByRole('button', { name: 'Dodaj' }).click();
  await expect(counter).toHaveText(`Otwarte: ${before + 1}`);
  const checkbox = page.getByRole('checkbox', { name: title });
  await checkbox.click();
  await expect(checkbox).toBeChecked();
  await expect(counter).toHaveText(`Otwarte: ${before}`);
});
