// @ts-check
import { test, expect } from '@playwright/test';

test('it is from test branch', async ({ page }) => {
  await page.goto('https://playwright.dev/');
});

test('2nd test from test branch', async ({page}) =>{
  console.log("this is from test branch")
})


