import { test, expect } from '@playwright/test';

test.describe('Playwright.dev E2E', () => {
    test('1. Проверка наличия текстов на странице', async ({ page }) => {
        await page.goto('/');

        await expect(page.getByRole('heading', { name: 'Playwright', level: 1 })).toBeVisible();
        await expect(page.getByRole('heading', { level: 1 })).toContainText('Playwright enables reliable');
        await expect(page.getByRole('link', { name: 'Get started' })).toBeVisible();
    });

    test('2. Работа с интерактивными элементами и формой поиска', async ({ page }) => {
        await page.goto('/');

        const searchButton = page.getByRole('button', { name: /search/i });
        await searchButton.click();

        const searchInput = page.getByPlaceholder(/search/i);
        await expect(searchInput).toBeVisible();

        await searchInput.fill('locator');
        await expect(searchInput).toHaveValue('locator');

        await page.keyboard.press('Escape');
    });

    test('3. Переход на другую страницу сайта', async ({ page }) => {
        await page.goto('/');

        await page.getByRole('link', { name: 'Get started' }).click();

        await expect(page).toHaveURL(/.*intro/);
        await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
    });
});