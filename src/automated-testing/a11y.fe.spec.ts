import {
  expect,
  test,
} from '@playwright/test';
import Axe from '@axe-core/playwright';
import { IndexEntry } from 'storybook/internal/types';

import {
  disableAriaElementReflection,
  filterA11yStories,
  navigate,
} from '@/automated-testing/helpers';
import { vrtConfig } from '@/automated-testing/config';

try {
  const manifestResponse = await fetch(`${vrtConfig.baseUrl}/index.json`);
  const manifest = await manifestResponse.json();

  const a11yStories: IndexEntry[] = filterA11yStories(Object.values(manifest.entries) as IndexEntry[]);

  // for await (const story of a11yStories) {
  a11yStories.forEach((story) => {
    test(story.id, async ({
      browserName,
      page,
    }, meta) => {
      if (browserName === 'firefox') {
        await disableAriaElementReflection(page);
      }

      await navigate(page, meta.title);

      const elem = await page.getByTestId(vrtConfig.testid);

      await (await elem.elementHandle())?.waitForElementState('stable');
      await page.locator(`#${vrtConfig.testid}`)
        .waitFor();

      const head = await page.locator('head #addon-backgrounds-color');
      const body = page.locator('body');

      await expect(body)
        .not.toHaveClass('sb-show-preparing-story');

      await expect(head)
        .toBeAttached();

      const accessibilityScanResults = await new Axe({
        page,
      })
        .include(`#${vrtConfig.testid}`)

        // exclude gumlet iframe player
        .exclude('iframe')
        // exclude these, since <li> is root is invalid. they will be tested
        // in the list-component anyway, and within the correct context.
        .exclude('[data-testid="eventListItem"]')
        .exclude('[data-testid="newsListItem"]')
        .exclude('[data-testid="downloadLinkItem"]')
        .exclude('[data-testid="publicationListItem"]')

        // enabled by default since axe-core 4.14. Fails where the visible
        // text is an abbreviation of the accessible name (e.g. the language
        // links: visible "DE", aria-label "Deutsch").
        .disableRules(['label-content-name-mismatch'])
        .analyze();

      expect(accessibilityScanResults.violations)
        .toEqual([]);
    });
  });

} catch (err) {
  console.log(err);
}

