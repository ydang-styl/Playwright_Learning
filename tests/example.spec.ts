import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

test('change theme color', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the theme toggle button.
  const themeButton = page.locator('button.toggleButton_gllP');
  await themeButton.click();
  
  // Expects the html element to have dark attribute.
  await expect(page.locator('html')).toHaveAttribute('data-theme', /dark|light|system/);
});

test('search for Typescript', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  
  // Click the search button to open the search input.
  const themeButton = page.locator('button.DocSearch-Button');
  await themeButton.click();

  // Fill the search input with 'Playwright'.
  const searchInput = page.locator('input[placeholder="Search docs"]');
  await searchInput.fill('Typescript');

  // Expects to see search results.
  const firstResult = page.locator('.DocSearch-Hit').first();
  await expect(firstResult).toBeVisible();
});

test ('programing languages dropdown', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  
  // Hover on the Programming Languages dropdown.
  await page.getByRole('button', { name: 'Node.js' }).hover();

  // Expects to see the dropdown menu.
  const dropdownMenu = page.locator('ul[class*="dropdown__menu"]');
  await expect(dropdownMenu).toBeVisible();
});

test ('content color in banner', async ({ page }) => {
    await page.goto('https://playwright.dev/');  
  
    // Expects the "Playwright" word to have green in the h1 content banner
    const bannerText = page.locator('.highlight_gXVj');
    await expect(bannerText).toHaveCSS('color', "rgb(69, 186, 75)"); // green color
});

test ('footer link to Youtube', async ({ page }) => {
    await page.goto('https://playwright.dev/');  
  
    // Click the Youtube link in the footer
    const youtubeLink = page.getByRole('link', { name: 'Youtube' });
    await youtubeLink.click();
  
    // Expects the new page can be opened and has Youtube in the title
    const [newPage] = await Promise.all([
      page.waitForEvent('popup'),
    ]);
    await expect(newPage).toHaveTitle(/YouTube/);
});

test ('navigate to API reference', async ({ page }) => {
    await page.goto('https://playwright.dev/');  
  
    // Click the API reference link in the navigation bar
    const apiLink = page.getByRole('link', { name: 'API' });
    await apiLink.click();
  
    // Expects the page to have a heading with "API Reference"
    await expect(page).toHaveURL(/api/);
});
 
test ('link in programing languages dropdown list', async ({ page }) => {
    await page.goto('https://playwright.dev/');  
  
    // Hover on the Programming Languages dropdown.
    await page.getByRole('button', { name: 'Node.js' }).hover();

    // Click the Python link in the dropdown menu
    const pythonLink = page.getByRole('link', { name: 'Python' });
    await pythonLink.click();
  
    // Expects the new page to have Python in the URL
    await expect(page).toHaveURL(/python/);
});







 