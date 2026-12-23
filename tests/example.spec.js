// @ts-check
import { test, expect } from '@playwright/test';

test('it is from main branch', async ({ page }) => {
  await page.goto('https://playwright.dev/');
});


