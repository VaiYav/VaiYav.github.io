import { expect, test } from '@playwright/test';

const homePages = [
  { path: '/', title: 'Valentyn Yakovliev | Independent Product Engineer', status: 'Pre-release', width: 1440 },
  { path: '/uk/', title: 'Валентин Яковлєв | Незалежний розробник продуктів', status: 'До релізу', width: 390 },
  { path: '/ru/', title: 'Валентин Яковлев | Независимый разработчик продуктов', status: 'До релиза', width: 390 },
];

for (const { path, title, status, width } of homePages) {
  test(`prioritizes the unreleased Mirage Browser case on ${path}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(path);

    await expect(page).toHaveTitle(title);
    const cards = page.locator('#products').getByRole('article');
    await expect(cards).toHaveCount(4);
    const featured = cards.first();
    await expect(featured).toHaveAttribute('id', 'mirage-browser');
    await expect(featured.getByRole('heading', { name: 'Mirage Browser' })).toBeVisible();
    await expect(featured.getByText(status)).toBeVisible();
    await expect(featured.locator('.is-live')).toHaveCount(0);
    await expect(featured.getByRole('link')).toHaveAttribute('href', 'https://mirage-browser.app/');
    await expect(cards.filter({ has: page.getByRole('heading', { name: 'Soulwise' }) })).toHaveCount(1);
  });
}
