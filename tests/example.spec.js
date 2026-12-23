// @ts-check
import { test, expect } from '@playwright/test';

test('it has both main and dev branch', async ({ page }) => {
  await page.goto('https://playwright.dev/');
});


