// Smoke tests for GitHub Pages SPA routing under the /moon-esports/ basename.
// All navigation uses absolute paths that include the basename because baseURL
// is the bare host (http://localhost:4173) and vite.config.ts sets base: '/moon-esports/'.

import { test, expect } from '@playwright/test';

const SITE_URL = 'https://alca-mm.github.io/moon-esports';

const routes = [
  { path: '/', h1: /MOON\s*ESPORTS/, title: 'Moon Esports – League of Legends Organisation' },
  { path: '/teams', h1: 'Unsere Teams', title: 'Unsere Teams – Moon Esports' },
  { path: '/teams/mothlings', h1: 'MOON Mothlings', title: 'MOON Mothlings – Moon Esports' },
  { path: '/teams/nightlights', h1: '🕯️ Nightlights', title: '🕯️ Nightlights – Moon Esports' },
  { path: '/teams/envixusluna', h1: '✨ EnviXus Luna', title: '✨ EnviXus Luna – Moon Esports' },
  { path: '/about', h1: 'Über Moon Esports', title: 'Über uns – Moon Esports' },
  { path: '/contact', h1: 'Kontakt', title: 'Kontakt – Moon Esports' },
  { path: '/impressum', h1: 'Impressum', title: 'Impressum – Moon Esports' },
  { path: '/datenschutz', h1: 'Datenschutz', title: 'Datenschutz – Moon Esports' },
];

// Splash images come from Riot's CDN; the tests must not depend on it.
test.beforeEach(async ({ page }) => {
  await page.route('https://ddragon.leagueoflegends.com/**', (route) =>
    route.fulfill({
      contentType: 'image/svg+xml',
      body: '<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"/>',
    }),
  );
});

for (const { path, h1, title } of routes) {
  test(`${path} answers a direct request with its own page`, async ({ page }) => {
    const response = await page.goto(`/moon-esports${path}`);
    expect(response?.status()).toBe(200);
    // The served HTML, before React sets document.title: this is what crawlers read.
    expect(await response?.text()).toContain(`<title>${title}</title>`);
    await expect(page).toHaveTitle(title);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', SITE_URL + path);

    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('h1')).toHaveText(h1);
  });
}

test('the split wordmark is announced as one name', async ({ page }) => {
  await page.goto('/moon-esports/');
  await expect(page.getByRole('heading', { name: 'MOON ESPORTS', exact: true, level: 1 })).toBeVisible();
});

test('unknown route shows the safe 404 fallback', async ({ page }) => {
  await page.goto('/moon-esports/this-route-does-not-exist');
  await expect(page.getByRole('heading', { name: 'Seite nicht gefunden' })).toBeVisible();
  await expect(page.getByText('404')).toBeVisible();
});

test('the 404.html redirect format restores the real URL', async ({ page }) => {
  await page.goto('/moon-esports/?/teams/mothlings');
  await expect(page).toHaveURL('/moon-esports/teams/mothlings');
  await expect(page.getByRole('heading', { name: 'MOON Mothlings', level: 1 })).toBeVisible();

  // As written by 404.html for /teams/mothlings/?utm_source=x&b=1
  await page.goto('/moon-esports/?/teams/mothlings/&utm_source=x~and~b=1');
  await expect(page).toHaveURL('/moon-esports/teams/mothlings/?utm_source=x&b=1');
  await expect(page.getByRole('heading', { name: 'MOON Mothlings', level: 1 })).toBeVisible();
});

for (const { path } of routes) {
  test(`${path} has no horizontal overflow on small screens`, async ({ page }) => {
    await page.goto(`/moon-esports${path}`);
    await expect(page.locator('h1')).toBeVisible();
    for (const width of [320, 375, 820]) {
      await page.setViewportSize({ width, height: 800 });
      const overflow = await page.evaluate(async () => {
        await document.fonts.ready;
        const { scrollWidth, clientWidth } = document.documentElement;
        return scrollWidth - clientWidth;
      });
      expect(overflow, `overflow in px at ${width}px`).toBeLessThanOrEqual(0);

      // Clipped sections hide overflow from the check above.
      const cutOff = await page.evaluate(() =>
        [...document.querySelectorAll('main :is(h1, h2, h3, p, dd, .btn, .chapter__roster li)')]
          .filter((el) => {
            const { left, right } = el.getBoundingClientRect();
            return left < 0 || right > document.documentElement.clientWidth + 1;
          })
          .map((el) => el.textContent),
      );
      expect(cutOff, `cut off at ${width}px`).toEqual([]);
    }
  });
}

test('the five starters stand 1, 3 or 5 in the first row depending on the width', async ({ page }) => {
  await page.goto('/moon-esports/teams/mothlings');
  const cards = page.locator('.players-grid .player-card');
  await expect(cards).toHaveCount(5);
  for (const [width, columns] of [[375, 1], [820, 3], [1280, 5]]) {
    await page.setViewportSize({ width, height: 800 });
    await expect
      .poll(() =>
        cards.evaluateAll((els) => {
          const tops = els.map((el) => Math.round(el.getBoundingClientRect().top));
          return tops.filter((top) => top === tops[0]).length;
        }),
      )
      .toBe(columns);
  }
});

test('back returns to the old scroll position', async ({ page }) => {
  await page.goto('/moon-esports/');
  await page.getByRole('contentinfo').getByRole('link', { name: 'Impressum' }).click();
  await expect(page.getByRole('heading', { name: 'Impressum', level: 1 })).toBeInViewport();
  await page.goBack();
  await expect(page.getByRole('contentinfo').getByRole('link', { name: 'Impressum' })).toBeInViewport();
});

test('the whole team chapter on the home page leads to the team', async ({ page }) => {
  await page.goto('/moon-esports/');
  const picture = page.locator('.chapter__art').first();
  await picture.scrollIntoViewIfNeeded();
  const box = (await picture.boundingBox())!;
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  await expect(page).toHaveURL('/moon-esports/teams/mothlings');
});

test('page changes keep the sky mounted and work through a view transition', async ({ page }) => {
  await page.addInitScript(() => {
    const start = document.startViewTransition.bind(document);
    document.startViewTransition = (update) => {
      document.documentElement.dataset.transition = 'yes';
      return start(update);
    };
  });
  await page.goto('/moon-esports/');
  await page.locator('.sky').evaluate((el) => el.setAttribute('data-same', ''));
  await page.getByRole('navigation', { name: 'Hauptnavigation' }).getByRole('link', { name: 'Teams' }).click();
  await expect(page).toHaveURL('/moon-esports/teams');
  await expect(page.getByRole('heading', { name: 'Unsere Teams', level: 1 })).toBeVisible();
  await expect(page.locator('.sky[data-same]')).toBeAttached();
  await expect(page.locator('html[data-transition]')).toBeAttached();
});

test('without WebGL the page still works and shows the static moon', async ({ page }) => {
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = () => null;
  });
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/moon-esports/');
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('.sky--flat:not(.sky--loading) .sky-flat')).toBeVisible();
  expect(errors).toEqual([]);
});

test('every footer link leads to an existing page', async ({ page }) => {
  await page.goto('/moon-esports/contact');
  const links = page.getByRole('contentinfo').getByRole('link');
  await expect(links).toHaveCount(9);

  for (const link of await links.all()) {
    const href = await link.getAttribute('href');
    await link.click();
    // PageShell focuses <main> once the new page is rendered.
    await expect(page.locator('main')).toBeFocused();
    await expect(page).toHaveURL(href!);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('h1'), href!).not.toHaveText(/nicht gefunden/);
  }
});

test('keyboard focus on a player link reveals the info panel', async ({ page }) => {
  await page.goto('/moon-esports/teams/mothlings');
  const card = page.getByRole('group', { name: 'Pazu' });
  const link = card.getByRole('link', { name: 'OP.GG von Pazu (neuer Tab)' });

  // The league link is the tab stop right before the first player.
  await page.getByRole('link', { name: /Prime League/ }).focus();
  await page.keyboard.press('Tab');
  await expect(link).toBeFocused();

  // Polls until the panel has slid in: hidden, the link sits below the card's bottom edge.
  // Both boxes are read in one step because focusing also scrolls the page.
  await expect
    .poll(() =>
      link.evaluate((el) => {
        const cardBox = el.closest('.player-card')!.getBoundingClientRect();
        return cardBox.bottom - el.getBoundingClientRect().bottom;
      }),
    )
    .toBeGreaterThanOrEqual(0);
  await expect(link).toBeInViewport({ ratio: 1 });
});

for (const [path, width] of [['/teams/mothlings', 1280], ['/contact', 1280], ['/contact', 375], ['/teams', 375]] as const) {
  test(`${path} at ${width}px keeps focus clear of the navbar when tabbing backwards`, async ({ page }) => {
    await page.setViewportSize({ width, height: 700 });
    // Without the slide-in the final position is measured right away.
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(`/moon-esports${path}`);
    await page.locator('footer a').first().focus();

    const stops = await page.locator('main :is(a, input, textarea, button)').count();
    for (let i = 0; i < stops; i++) {
      await page.keyboard.press('Shift+Tab');
      const { name, top, navBottom } = await page.evaluate(() => {
        const el = document.activeElement!;
        return {
          name: el.outerHTML.slice(0, 90),
          top: el.getBoundingClientRect().top,
          navBottom: document.querySelector('.navbar')!.getBoundingClientRect().bottom,
        };
      });
      if (!name.includes('navbar')) expect(top, name).toBeGreaterThanOrEqual(navBottom);
    }
  });
}

test('skip link is the first tab stop and jumps to the content', async ({ page }) => {
  await page.goto('/moon-esports/');
  const skipLink = page.getByRole('link', { name: 'Zum Inhalt springen' });
  await expect(skipLink).toBeAttached();

  await page.keyboard.press('Tab');
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeInViewport({ ratio: 1 });

  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
});

for (const path of ['/', '/teams/mothlings']) {
  test(`${path} logs no console errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto(`/moon-esports${path}`);
    await expect(page.getByRole('navigation', { name: 'Hauptnavigation' })).toBeVisible();
    await expect(page.locator('h1')).toBeVisible();
    expect(errors).toEqual([]);
  });
}
