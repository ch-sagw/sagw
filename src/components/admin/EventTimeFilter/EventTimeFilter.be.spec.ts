import {
  expect,
  type Locator,
  type Page,
  test,
} from '@playwright/test';
import { beforeEachPayloadLogin } from '@/test-helpers/payload-login';
import {
  deleteOtherCollections, deleteSetsPages,
} from '@/seed/test-data/deleteData';
import { getTenantId } from '@/test-helpers/tenant-generator';
import {
  generateEventDetailPage, getHomeId,
} from '@/test-helpers/collections-generator';

const listUrl = 'http://localhost:3000/admin/collections/eventDetailPage?limit=100';
const pastDate = '2025-01-01T12:00:00.000Z';
const pastDateEnd = '2025-01-03T12:00:00.000Z';
const futureDate = '2040-08-01T12:00:00.000Z';

// On slow machines (CI, next dev) the page reaches "networkidle" before
// react has hydrated; a click at that moment is lost. So we click until the
// filter is really active.
const activateFilter = async (page: Page, filter: 'all' | 'past' | 'upcoming'): Promise<void> => {
  const button = page.locator(`#event-time-filter-${filter}`);

  await expect(async () => {
    await button.click();

    await expect(button)
      .toHaveAttribute('aria-pressed', 'true', {
        timeout: 2_000,
      });
  })
    .toPass({
      timeout: 30_000,
    });

  await page.waitForLoadState('networkidle');
};

test.describe('Admin: event detail pages list, past / upcoming', () => {
  beforeEachPayloadLogin();

  test('shows the status of each event and filters by it', async ({
    page,
  }) => {
    await deleteSetsPages();
    await deleteOtherCollections();

    const time = (new Date())
      .getTime();

    const tenant = await getTenantId({
      isSagw: true,
      time,
    });

    const home = await getHomeId({
      isSagw: true,
      tenant,
    });

    const parentPage = {
      documentId: home,
      slug: 'homePage',
    };

    const titles = {
      multiEnded: `multi ended ${time}`,
      multiRunning: `multi running ${time}`,
      singlePast: `single past ${time}`,
      singleUpcoming: `single upcoming ${time}`,
    };

    await generateEventDetailPage({
      date: pastDate,
      parentPage,
      tenant,
      title: titles.singlePast,
    });

    await generateEventDetailPage({
      date: futureDate,
      parentPage,
      tenant,
      title: titles.singleUpcoming,
    });

    // started in the past, but the last day is still to come
    await generateEventDetailPage({
      date: pastDate,
      dateEnd: futureDate,
      parentPage,
      tenant,
      title: titles.multiRunning,
    });

    await generateEventDetailPage({
      date: pastDate,
      dateEnd: pastDateEnd,
      parentPage,
      tenant,
      title: titles.multiEnded,
    });

    const row = (title: string): Locator => page.locator('table tbody tr', {
      hasText: title,
    });

    const status = (title: string): Locator => row(title)
      .locator('td.cell-eventTimeStatus');

    await page.goto(listUrl);
    await page.waitForLoadState('networkidle');

    // --------------------------------------------------------------
    // all: every event is listed, with its status
    // --------------------------------------------------------------
    await expect(page.locator('#event-time-filter-all'))
      .toHaveAttribute('aria-pressed', 'true');

    await expect(status(titles.singlePast))
      .toHaveText('Past');
    await expect(status(titles.multiEnded))
      .toHaveText('Past');
    await expect(status(titles.singleUpcoming))
      .toHaveText('Upcoming');
    await expect(status(titles.multiRunning))
      .toHaveText('Upcoming');

    // --------------------------------------------------------------
    // past
    // --------------------------------------------------------------
    await activateFilter(page, 'past');

    await expect(row(titles.singlePast))
      .toBeVisible();
    await expect(row(titles.multiEnded))
      .toBeVisible();
    await expect(row(titles.singleUpcoming))
      .toHaveCount(0);
    await expect(row(titles.multiRunning))
      .toHaveCount(0);

    // --------------------------------------------------------------
    // upcoming
    // --------------------------------------------------------------
    await activateFilter(page, 'upcoming');

    await expect(row(titles.singleUpcoming))
      .toBeVisible();
    await expect(row(titles.multiRunning))
      .toBeVisible();
    await expect(row(titles.singlePast))
      .toHaveCount(0);
    await expect(row(titles.multiEnded))
      .toHaveCount(0);

    // --------------------------------------------------------------
    // back to all
    // --------------------------------------------------------------
    await activateFilter(page, 'all');

    await expect(page.locator('table tbody tr'))
      .toHaveCount(4);
  });
});
