import { Page } from '@playwright/test';
import { IndexEntry } from 'storybook/internal/types';
import { vrtConfig } from '@/automated-testing/config';

export const getStoryUrl = (id: string): string => {
  const params = new URLSearchParams({
    id,
    nav: '0',
    viewMode: 'story',
  });

  return `${vrtConfig.baseUrl}/iframe.html?${params.toString()}`;
};

export const filterVisualStories = (stories: IndexEntry[]): IndexEntry[] => stories.filter((story) => {
  const hasVisualCheck = story?.tags?.includes('visual:check');
  const isDocs = story.type === 'docs';

  return hasVisualCheck && !isDocs;
});

export const filterA11yStories = (stories: IndexEntry[]): IndexEntry[] => stories.filter((story) => {
  const a11yCheck = story?.tags?.includes('a11y:check');
  const isDocs = story.type === 'docs';

  return a11yCheck && !isDocs;
});

// Workaround for the Firefox build shipped with Playwright 1.65
// (Firefox 159): the page randomly crashes ("Page crashed") during the axe
// scan of stories where axe computes an accessible name from
// aria-labelledby (Pagination <nav>, Notification <button>). The trigger
// is axe reading the reflected property (element.ariaLabelledByElements)
// before it falls back to the attribute.
// Hiding the reflected aria element properties makes axe resolve the ids
// from the attribute instead, which yields the same result for us, since
// we only ever set these relations via attributes.
// Has to be called before navigating. Remove once Firefox is fixed.
export const disableAriaElementReflection = async (page: Page): Promise<void> => {
  await page.addInitScript(() => {
    Object.getOwnPropertyNames(Element.prototype)
      .filter((prop) => (/^aria\w+Elements?$/u).test(prop))
      .forEach((prop) => {
        Object.defineProperty(Element.prototype, prop, {
          configurable: true,
          get: () => null,
        });
      });
  });
};

export const navigate = async (
  page: Page,
  id: string,
): Promise<void> => {
  try {
    const url = getStoryUrl(id);

    await page.goto(url);
    await page.waitForSelector(`#${vrtConfig.storybookRootDivId}`);
  } catch (error) {
    console.log('error, navigating to storybook page:');
    console.log(error);
  }
};
