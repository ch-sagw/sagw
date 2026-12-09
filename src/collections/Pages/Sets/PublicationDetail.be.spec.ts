/* eslint-disable @typescript-eslint/naming-convention */
import {
  expect,
  test,
} from '@playwright/test';
import {
  createLocalReq, type Payload,
} from 'payload';
import { getPayloadCached } from '@/utilities/getPayloadCached';
import { getTenantId } from '@/test-helpers/tenant-generator';
import {
  generateOverviewPageInAllLocales, generatePublicationDetailPage, getHomeId,
} from '@/test-helpers/collections-generator';
import { simpleRteConfig } from '@/utilities/simpleRteConfig';
import { seoData } from '@/seed/test-data/seoData';
import { fetchPublicationPages } from '@/data/fetch';
import { extractID } from '@/utilities/extractId';
import { getPageUrl } from '@/utilities/getPageUrl';
import { unwrapFieldValueFromLocales } from '@/utilities/localizeFieldInDb';
import { up as migrateCoverUp } from '@/migrations/20261204_125559_localize_publication_cover';
import type {
  Image, PublicationDetailPage,
} from '@/payload-types';

const collection = 'publicationDetailPage';

interface InterfaceFixture {
  home: string;
  payload: Payload;
  tenant: string;
  time: number;
}

const getFixture = async (): Promise<InterfaceFixture> => {
  const payload = await getPayloadCached();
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

  return {
    home,
    payload,
    tenant,
    time,
  };
};

const createImage = ({
  payload,
  tenant,
}: {
  payload: Payload;
  tenant: string;
}): Promise<Image> => payload.create({
  collection: 'images',
  data: {
    alt: 'image',
    tenant,
  },
  filePath: 'src/seed/test-data/assets/sagw.png',
});

const createPublication = ({
  date,
  home,
  tenant,
  title,
}: {
  date?: string;
  home: string;
  tenant: string;
  title: string;
}): Promise<PublicationDetailPage> => generatePublicationDetailPage({
  date,
  locale: 'de',
  parentPage: {
    documentId: home,
    slug: 'homePage',
  },
  tenant,
  title,
});

// adds a translation (with or without its own cover) to a publication
const translatePublication = ({
  image,
  locale,
  payload,
  publication,
  title,
}: {
  image: string | null;
  locale: 'fr' | 'it';
  payload: Payload;
  publication: PublicationDetailPage;
  title: string;
}): Promise<PublicationDetailPage> => payload.update({
  collection,
  data: {
    hero: {
      title: simpleRteConfig(title),
    },
    navigationTitle: title,
    overviewPageProps: {
      date: publication.overviewPageProps.date,
      image,
    },
    ...seoData,
  },
  id: publication.id,
  locale,
});

const getCoverId = async ({
  id,
  locale,
  payload,
}: {
  id: string;
  locale: 'de' | 'fr' | 'it';
  payload: Payload;
}): Promise<string | null | undefined> => {
  const publication = await payload.findByID({
    collection,
    depth: 0,
    id,
    locale,
  });

  const {
    image,
  } = publication.overviewPageProps;

  return image
    ? extractID(image)
    : image;
};

// raw value of the cover, as stored in the document and in its versions
const getRawCovers = async ({
  id,
  payload,
}: {
  id: string;
  payload: Payload;
}): Promise<{ document: unknown; versions: unknown[] }> => {
  const rawDocument = await payload.db.collections[collection]
    .findById(id)
    .lean();

  const rawVersions = await payload.db.versions[collection]
    .find({
      parent: id,
    })
    .lean();

  // normalizes ObjectIds to strings
  const normalize = (value: unknown): unknown => JSON.parse(JSON.stringify(value ?? null));

  return {
    document: normalize((rawDocument as any)?.overviewPageProps?.image),
    versions: rawVersions.map((rawVersion) => normalize((rawVersion as any)?.version?.overviewPageProps?.image)),
  };
};

test.describe('Publication detail page: cover image', () => {
  test('is localized and falls back to the default locale', async () => {
    const {
      home,
      payload,
      tenant,
      time,
    } = await getFixture();

    const publication = await createPublication({
      home,
      tenant,
      title: `cover localized ${time}`,
    });

    const coverDe = extractID(publication.overviewPageProps.image as Image | string);
    const coverFr = await createImage({
      payload,
      tenant,
    });

    // french translation with its own cover, italian translation without
    await translatePublication({
      image: coverFr.id,
      locale: 'fr',
      payload,
      publication,
      title: `cover localized ${time} fr`,
    });

    await translatePublication({
      image: null,
      locale: 'it',
      payload,
      publication,
      title: `cover localized ${time} it`,
    });

    await expect(coverFr.id).not.toEqual(coverDe);

    await expect(await getCoverId({
      id: publication.id,
      locale: 'de',
      payload,
    }))
      .toEqual(coverDe);

    await expect(await getCoverId({
      id: publication.id,
      locale: 'fr',
      payload,
    }))
      .toEqual(coverFr.id);

    // no cover in italian: falls back to the german cover
    await expect(await getCoverId({
      id: publication.id,
      locale: 'it',
      payload,
    }))
      .toEqual(coverDe);

    // the data used by the overview and teasers on the frontend
    const getFrontendCover = async (locale: 'de' | 'fr' | 'it'): Promise<unknown> => {
      const pages = await fetchPublicationPages({
        depth: 2,
        locale,
        tenant,
      });

      return pages.find((page) => page.id === publication.id)?.overviewPageProps.image;
    };

    await expect(await getFrontendCover('de'))
      .toMatchObject({
        id: coverDe,
      });

    await expect(await getFrontendCover('fr'))
      .toMatchObject({
        id: coverFr.id,
      });

    await expect(await getFrontendCover('it'))
      .toMatchObject({
        id: coverDe,
      });
  });

  test('frontend shows the cover of the current language', async ({
    page,
  }) => {
    const {
      home,
      payload,
      tenant,
      time,
    } = await getFixture();

    const title = `cover frontend ${time}`;

    // date far in the future: first item on the overview
    const publication = await createPublication({
      date: '2099-08-01T12:00:00.000Z',
      home,
      tenant,
      title,
    });

    const coverDe = await payload.findByID({
      collection: 'images',
      id: extractID(publication.overviewPageProps.image as Image | string),
    });

    const coverFr = await createImage({
      payload,
      tenant,
    });

    await translatePublication({
      image: coverFr.id,
      locale: 'fr',
      payload,
      publication,
      title: `${title} fr`,
    });

    await translatePublication({
      image: null,
      locale: 'it',
      payload,
      publication,
      title: `${title} it`,
    });

    const overview = await generateOverviewPageInAllLocales({
      parentCollection: 'homePage',
      parentId: home,
      tenant,
      title: `cover overview ${time}`,
    });

    await payload.update({
      collection: 'overviewPage',
      data: {
        content: [
          {
            blockType: 'publicationsOverviewBlock',
            filterTitleAllPublications: simpleRteConfig('Types'),
            filterTitleAllTopics: simpleRteConfig('Topics'),
            title: simpleRteConfig('Publications'),
          },
        ],
      },
      id: overview.id,
    });

    const coverFilenameDe = coverDe.filename || '';
    const coverFilenameFr = coverFr.filename || '';

    await expect(coverFilenameDe).not.toEqual('');
    await expect(coverFilenameFr).not.toEqual('');
    await expect(coverFilenameFr).not.toEqual(coverFilenameDe);

    const expectCover = async (locale: 'de' | 'fr' | 'it', filename: string): Promise<void> => {
      const path = await getPageUrl({
        absolute: false,
        locale,
        pageId: overview.id,
        payload,
      });

      await page.goto(`http://localhost:3000${path}`);

      const cover = page.getByTestId('publicationListItem')
        .filter({
          hasText: title,
        })
        .locator('img')
        .first();

      await expect(cover)
        .toHaveAttribute('srcset', new RegExp(filename.replace(/[.*+?^${}()|[\]\\]/gu, '\\$&'), 'u'));
    };

    await expectCover('de', coverFilenameDe);
    await expectCover('fr', coverFilenameFr);

    // no cover in italian: german cover
    await expectCover('it', coverFilenameDe);
  });

  test('is required in the default locale only', async () => {
    const {
      home,
      payload,
      tenant,
      time,
    } = await getFixture();

    const title = `cover required ${time}`;
    let validationError: any;

    try {
      await payload.create({
        collection,
        data: {
          _status: 'published',
          hero: {
            colorMode: 'light',
            title: simpleRteConfig(title),
          },
          ...seoData,
          navigationTitle: title,
          overviewPageProps: {
            date: '2030-08-01T12:00:00.000Z',
          },
          parentPage: {
            documentId: home,
            slug: 'homePage',
          },
          slug: `cover-required-${time}`,
          tenant,
        },
        draft: false,
        locale: 'de',
      });
    } catch (error) {
      validationError = error;
    }

    await expect(validationError?.data?.errors?.map((error: { path: string }) => error.path))
      .toEqual(['overviewPageProps.image']);

    // other locales: can be published without a cover
    const publication = await createPublication({
      home,
      tenant,
      title: `cover optional ${time}`,
    });

    const translated = await translatePublication({
      image: null,
      locale: 'fr',
      payload,
      publication,
      title: `cover optional ${time} fr`,
    });

    await expect(translated._status)
      .toEqual('published');
  });

  test('migration moves existing covers to the default locale', async () => {
    const {
      home,
      payload,
      tenant,
      time,
    } = await getFixture();

    const publication = await createPublication({
      home,
      tenant,
      title: `cover migration ${time}`,
    });

    const coverDe = extractID(publication.overviewPageProps.image as Image | string);
    const rawDocument = await payload.db.collections[collection]
      .findById(publication.id)
      .lean();

    const documentFilter = {
      _id: (rawDocument as any)._id,
    };

    const versionsFilter = {
      parent: (rawDocument as any)._id,
    };

    // The migration's `down` would touch all publications in the database
    // (which other tests use as well). Therefore we use the helper behind it
    // and restrict it to our publication.
    const unwrap = async (): Promise<void> => {
      await unwrapFieldValueFromLocales({
        collection: payload.db.collections[collection].collection,
        filter: documentFilter,
        localeCodes: [
          'de',
          'fr',
          'it',
          'en',
        ],
        path: 'overviewPageProps.image',
      });

      await unwrapFieldValueFromLocales({
        collection: payload.db.versions[collection].collection,
        filter: versionsFilter,
        localeCodes: [
          'de',
          'fr',
          'it',
          'en',
        ],
        path: 'version.overviewPageProps.image',
      });
    };

    const migrate = async (): Promise<void> => {
      await migrateCoverUp({
        payload,
        req: await createLocalReq({}, payload),
      });
    };

    const localized = {
      de: coverDe,
    };

    await expect(await getRawCovers({
      id: publication.id,
      payload,
    }))
      .toEqual({
        document: localized,
        versions: [localized],
      });

    // 1. bring the publication into the shape it had before the cover
    // was localized: a bare id
    await unwrap();

    await expect(await getRawCovers({
      id: publication.id,
      payload,
    }))
      .toEqual({
        document: coverDe,
        versions: [coverDe],
      });

    // 2. migrate
    await migrate();

    await expect(await getRawCovers({
      id: publication.id,
      payload,
    }))
      .toEqual({
        document: localized,
        versions: [localized],
      });

    await expect(await getCoverId({
      id: publication.id,
      locale: 'de',
      payload,
    }))
      .toEqual(coverDe);

    await expect(await getCoverId({
      id: publication.id,
      locale: 'fr',
      payload,
    }))
      .toEqual(coverDe);

    // 3. running it again changes nothing
    await migrate();

    await expect(await getRawCovers({
      id: publication.id,
      payload,
    }))
      .toEqual({
        document: localized,
        versions: [localized],
      });

    // 4. rollback keeps the cover of the default locale
    const coverFr = await createImage({
      payload,
      tenant,
    });

    await translatePublication({
      image: coverFr.id,
      locale: 'fr',
      payload,
      publication,
      title: `cover migration ${time} fr`,
    });

    await expect((await getRawCovers({
      id: publication.id,
      payload,
    })).document)
      .toEqual({
        de: coverDe,
        fr: coverFr.id,
      });

    await unwrap();

    const unwrapped = await getRawCovers({
      id: publication.id,
      payload,
    });

    await expect(unwrapped.document)
      .toEqual(coverDe);

    await expect(unwrapped.versions.every((version) => version === coverDe))
      .toBe(true);

    // leave the publication in the current shape for other tests
    await migrate();
  });
});
