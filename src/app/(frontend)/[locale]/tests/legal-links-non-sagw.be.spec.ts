// Test if legal links in footer are rendered correctly

import {
  expect,
  test,
} from '@playwright/test';
import { pathnameFromLinkHref } from '@/test-helpers/link-href-pathname';
import { beforeEachAcceptCookies } from '@/test-helpers/cookie-consent';
import { getPayloadCached } from '@/utilities/getPayloadCached';
import { generateTenant } from '@/test-helpers/tenant-generator';
import { simpleRteConfig } from '@/utilities/simpleRteConfig';
import {
  generateConsentData,
  generateDataPrivacyPage,
  generateDataPrivacyPageInAllLocales,
  generateFooterData,
  generateHeaderData,
  generateHomePage,
  generateI18nData,
  generateImpressumPage,
  generateImpressumPageInAllLocales,
} from '@/test-helpers/collections-generator';
import { InterfaceTextBlock } from '@/payload-types';

// rich text with a single internal link, as created by the rte link feature
const rteWithInternalLink = ({
  documentId,
  relationTo,
  text,
}: {
  documentId: string;
  relationTo: 'dataPrivacyPage' | 'impressumPage';
  text: string;
}): InterfaceTextBlock['text'] => ({
  root: {
    children: [
      {
        children: [
          {
            children: [
              {
                detail: 0,
                format: 0,
                mode: 'normal',
                style: '',
                text,
                type: 'text',
                version: 1,
              },
            ],
            direction: 'ltr',
            fields: {
              doc: {
                relationTo,
                value: documentId,
              },
              linkType: 'internal',
            },
            format: '',
            indent: 0,
            type: 'link',
            version: 3,
          },
        ],
        direction: 'ltr',
        format: '',
        indent: 0,
        textFormat: 0,
        textStyle: '',
        type: 'paragraph',
        version: 1,
      },
    ],
    direction: 'ltr',
    format: '',
    indent: 0,
    type: 'root',
    version: 1,
  },
});

test.describe('Legal links (non-sagw)', () => {
  beforeEachAcceptCookies();
  test('rendered correctly', {
    tag: '@linking',
  }, async ({
    page,
  }) => {
    const payload = await getPayloadCached();
    const time = (new Date())
      .getTime();
    const tenant = await generateTenant({
      slug: `tenant-${time}`,
    });

    await generateHomePage({
      navigationTitle: 'home',
      sideTitle: 'Side',
      tenant: tenant.id,
      title: 'Title',
    });

    // #########################################
    // add remainig home data
    // #########################################
    await generateFooterData({
      tenant: tenant.id,
    });

    await generateI18nData({
      tenant: tenant.id,
    });

    await generateConsentData({
      tenant: tenant.id,
    });

    await generateImpressumPage({
      tenant: tenant.id,
    });

    await generateDataPrivacyPage({
      tenant: tenant.id,
    });

    await generateHeaderData({
      tenant: tenant.id,
    });

    // #########################################
    // ensure proper legal links
    // #########################################
    const originalFooterData = await payload.find({
      collection: 'footer',
      where: {
        tenant: {
          equals: tenant,
        },
      },
    });

    await payload.update({
      collection: 'footer',
      data: {
        ...originalFooterData.docs[0],
        legal: {
          ...originalFooterData.docs[0].legal,
          dataPrivacy: simpleRteConfig('[test]footer-data-privacy:link'),
          impressum: simpleRteConfig('[test]footer-impressum:link'),
        },
      },
      id: originalFooterData.docs[0].id,
    });

    // #########################################
    // verify correct url rendering: de
    // #########################################
    await page.goto(`http://localhost:3000/de/tenant-${time}`);
    await page.waitForLoadState('networkidle');

    const linkDataPrivacy = await page.getByRole('link', {
      name: '[test]footer-data-privacy:link',
    })
      .getAttribute('href');

    const linkImpressum = await page.getByRole('link', {
      name: '[test]footer-impressum:link',
    })
      .getAttribute('href');

    await expect(pathnameFromLinkHref(linkDataPrivacy))
      .toStrictEqual(`/de/tenant-${time}/datenschutzerklaerung`);

    await expect(pathnameFromLinkHref(linkImpressum))
      .toStrictEqual(`/de/tenant-${time}/impressum`);

    // #########################################
    // verify correct url rendering: it
    // #########################################
    await page.goto(`http://localhost:3000/it/tenant-${time}`);
    await page.waitForLoadState('networkidle');

    const linkDataPrivacyIt = await page.getByRole('link', {
      name: '[test]footer-data-privacy:link',
    })
      .getAttribute('href');

    const linkImpressumIt = await page.getByRole('link', {
      name: '[test]footer-impressum:link',
    })
      .getAttribute('href');

    await expect(pathnameFromLinkHref(linkDataPrivacyIt))
      .toStrictEqual(`/it/tenant-${time}/informativa-sulla-privacy`);

    await expect(pathnameFromLinkHref(linkImpressumIt))
      .toStrictEqual(`/it/tenant-${time}/colophon`);

  });

  // Regression: internal links in the localized text of the legal pages
  // made payload populate them per locale, which changed req.locale and
  // made the footer link to the slug of the last populated locale
  // (e.g. /de/tenant/data-privacy-policy).
  test('rendered correctly if legal pages contain internal links', {
    tag: '@linking',
  }, async ({
    page,
  }) => {
    const payload = await getPayloadCached();
    const time = (new Date())
      .getTime();
    const tenant = await generateTenant({
      slug: `tenant-${time}`,
    });

    await generateHomePage({
      navigationTitle: 'home',
      sideTitle: 'Side',
      tenant: tenant.id,
      title: 'Title',
    });

    await generateFooterData({
      tenant: tenant.id,
    });

    await generateI18nData({
      tenant: tenant.id,
    });

    await generateConsentData({
      tenant: tenant.id,
    });

    const impressum = await generateImpressumPageInAllLocales({
      tenant: tenant.id,
    });

    const dataPrivacy = await generateDataPrivacyPageInAllLocales({
      tenant: tenant.id,
    });

    await generateHeaderData({
      tenant: tenant.id,
    });

    // #########################################
    // add internal links to the fr and en text of both legal pages
    // #########################################
    const legalPages = [
      {
        collection: 'dataPrivacyPage',
        doc: dataPrivacy,
      },
      {
        collection: 'impressumPage',
        doc: impressum,
      },
    ] as const;

    // updates of the same document must not run in parallel
    /* eslint-disable no-await-in-loop */
    for (const legalPage of legalPages) {
      for (const locale of [
        'fr',
        'en',
      ] as const) {
        await payload.update({
          collection: legalPage.collection,
          data: {
            // keep the block ids, so that we only change the text of the
            // given locale
            content: (legalPage.doc.content ?? []).map((block) => ({
              ...block,
              text: rteWithInternalLink({
                documentId: dataPrivacy.id,
                relationTo: 'dataPrivacyPage',
                text: `internal link ${locale}`,
              }),
            })),
          },
          id: legalPage.doc.id,
          locale,
        });
      }
    }
    /* eslint-enable no-await-in-loop */

    // #########################################
    // ensure proper legal links
    // #########################################
    const originalFooterData = await payload.find({
      collection: 'footer',
      where: {
        tenant: {
          equals: tenant,
        },
      },
    });

    await payload.update({
      collection: 'footer',
      data: {
        ...originalFooterData.docs[0],
        legal: {
          ...originalFooterData.docs[0].legal,
          dataPrivacy: simpleRteConfig('[test]footer-data-privacy:link'),
          impressum: simpleRteConfig('[test]footer-impressum:link'),
        },
      },
      id: originalFooterData.docs[0].id,
    });

    // #########################################
    // verify correct url rendering in each locale
    // #########################################
    const expectedSlugs = {
      de: {
        dataPrivacy: 'datenschutzerklaerung',
        impressum: 'impressum',
      },
      en: {
        dataPrivacy: 'data-privacy-policy',
        impressum: 'publishing-details',
      },
      fr: {
        dataPrivacy: 'declaration-de-protection-des-donnees',
        impressum: 'impressum',
      },
    };

    // one browser page: visit the locales one after the other
    /* eslint-disable no-await-in-loop */
    for (const [
      locale,
      slugs,
    ] of Object.entries(expectedSlugs)) {
      await page.goto(`http://localhost:3000/${locale}/tenant-${time}`);
      await page.waitForLoadState('networkidle');

      const linkDataPrivacy = await page.getByRole('link', {
        name: '[test]footer-data-privacy:link',
      })
        .getAttribute('href');

      const linkImpressum = await page.getByRole('link', {
        name: '[test]footer-impressum:link',
      })
        .getAttribute('href');

      await expect(pathnameFromLinkHref(linkDataPrivacy))
        .toStrictEqual(`/${locale}/tenant-${time}/${slugs.dataPrivacy}`);

      await expect(pathnameFromLinkHref(linkImpressum))
        .toStrictEqual(`/${locale}/tenant-${time}/${slugs.impressum}`);
    }
    /* eslint-enable no-await-in-loop */
  });
});
