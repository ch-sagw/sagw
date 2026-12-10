import {
  expect,
  test,
} from '@playwright/test';
import { beforeEachPayloadLogin } from '@/test-helpers/payload-login';
import { beforeEachAcceptCookies } from '@/test-helpers/cookie-consent';
import { generateDetailPage } from '@/test-helpers/collections-generator';
import { deleteSetsPages } from '@/seed/test-data/deleteData';

test.describe('Ampersand', () => {
  beforeEachPayloadLogin();
  beforeEachAcceptCookies();

  // an `&` typed into an rte field used to be stored as `&amp;`, so authors
  // saw `&amp;` in the field after saving the page
  test('stays an ampersand in rte field after saving', async ({
    page,
  }) => {
    // the typed title is the same on every run. remove pages of previous
    // runs, so that we don't run into duplicate slugs.
    await deleteSetsPages();

    const titleWithAmpersand = 'Forschung & Lehre';

    const detailPage = await generateDetailPage({
      navigationTitle: '[test]rte:ampersand',
      title: `ampersand ${(new Date())
        .getTime()}`,
    });

    await page.goto(`http://localhost:3000/admin/collections/detailPage/${detailPage.id}?locale=de`);
    await page.waitForLoadState('networkidle');

    const rteField = await page.locator('#field-hero .rich-text-lexical:first-of-type .ContentEditable__root')
      .nth(0);

    // replace the title with a text containing an ampersand
    await rteField.click();
    await page.keyboard.press('ControlOrMeta+a');
    await page.keyboard.press('Backspace');
    await rteField.pressSequentially(titleWithAmpersand);

    await expect(rteField)
      .toHaveText(titleWithAmpersand);

    // publish
    const saveButton = await page.getByRole('button', {
      name: 'Publish changes',
    });

    await saveButton.click();

    // wait for confirmation toast and close it
    const closeToast = await page.locator('.payload-toast-container [data-close-button="true"]');

    await closeToast.click();

    // the document heading shows the adminTitle, which is derived from the
    // saved hero title. as soon as it shows the new title, the form is
    // refreshed with the saved data.
    const heading = page.locator('.doc-header__title.render-title');

    await expect(heading)
      .toHaveText(titleWithAmpersand);

    await expect(rteField)
      .toHaveText(titleWithAmpersand);

    // lexical shows block handles (add / drag) next to the line which was
    // hovered last. hide them: whether they show up depends on the mouse
    // position, and they are not what we want to compare.
    await page.addStyleTag({
      content: '.add-block-menu, .draggable-block-menu { visibility: hidden !important; }',
    });

    await expect(rteField)
      .toHaveScreenshot();
  });
});
