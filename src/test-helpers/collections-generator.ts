/* eslint-disable @typescript-eslint/naming-convention */

import { simpleRteConfig } from '@/utilities/simpleRteConfig';
import {
  Config as ConfigFromTypes,
  Consent,
  DataPrivacyPage,
  DetailPage,
  Document,
  EventCategory,
  EventDetailPage,
  Footer,
  Form,
  Header,
  HomePage,
  I18NGlobal,
  Image,
  ImpressumPage,
  InstituteDetailPage,
  MagazineDetailPage,
  NationalDictionaryDetailPage,
  NetworkCategory,
  NewsDetailPage,
  OverviewPage,
  Person,
  Project,
  ProjectDetailPage,
  PublicationDetailPage,
  PublicationTopic,
  PublicationType,
  Team,
  Video,
  ZenodoDocument,
} from '@/payload-types';

import {
  getTenant, getTenantId,
} from '@/test-helpers/tenant-generator';
import slugify from 'slugify';
import { getPayloadCached } from '@/utilities/getPayloadCached';
import { seoData } from '@/seed/test-data/seoData';
import {
  addPlaywrightErrorPage,
  addPlaywrightFooterData, addPlaywrightHeaderData,
} from '@/seed/test-data/tenantDataPlaywright';

interface InterfacePageProps {
  title: string;
  navigationTitle?: string;
  parentPage?: {
    slug: string,
    documentId: string;
  };
  tenant?: string;
  locale?: ConfigFromTypes['locale'];
  content?: any[];
  draft?: boolean;
  context?: {
    logCacheInvalidation?: boolean;
  };
}

type InterfaceProjectPageProps = {
  date?: string;
  project?: string;
} & InterfacePageProps;

type InterfacePublicationPageProps = {
  date?: string;
  topic?: string;
  type?: string;
  project?: string;
} & InterfacePageProps;

type InterfaceEventPageProps = {
  date?: string;
  dateEnd?: string;
  category?: string;
  project?: string;
  hideLanguage?: boolean;
  hideLocation?: boolean;
  time?: string;
} & InterfacePageProps;

type InterfaceNewsPageProps = {
  date?: string;
  project?: string;
} & InterfacePageProps;

type InterfaceMagazinePageProps = {
  date?: string;
} & InterfacePageProps;

interface InterfaceGenerateHomePageProps {
  title: string;
  navigationTitle?: string;
  sideTitle: string;
  tenant?: string;
  locale?: ConfigFromTypes['locale'];
}

export const generateHomePage = async ({
  title,
  sideTitle,
  tenant: propsTenant,
  locale,
}: InterfaceGenerateHomePageProps): Promise<HomePage> => {
  const payload = await getPayloadCached();

  let tenant;

  if (propsTenant) {
    tenant = propsTenant;
  } else {
    tenant = await getTenant();
  }

  const homeDocs = await payload.find({
    collection: 'homePage',
    where: {
      tenant: {
        equals: tenant,
      },
    },
  });

  let homePage;

  if (homeDocs.docs.length < 1) {
    homePage = await payload.create({
      collection: 'homePage',
      data: {
        _status: 'published',
        hero: {
          sideTitle: simpleRteConfig(sideTitle),
          title: simpleRteConfig(title),
        },
        ...seoData,
        tenant,
      },
      locale: locale || 'de',
    });
  } else {
    /* eslint-disable prefer-destructuring */
    homePage = homeDocs.docs[0];
    /* eslint-enable prefer-destructuring */
  }

  return homePage;
};

export const generateHomePageInAllLocales = async ({
  tenant,
}: {
  tenant:string;
}): Promise<HomePage> => {
  const payload = await getPayloadCached();

  const home = await generateHomePage({
    locale: 'de',
    sideTitle: 'Side',
    tenant,
    title: 'Home',
  });

  await payload.update({
    collection: 'homePage',
    data: {
      hero: {
        sideTitle: simpleRteConfig('side fr'),
        title: simpleRteConfig('home fr'),
      },
      ...seoData,
    },
    id: home.id,
    locale: 'fr',
  });

  await payload.update({
    collection: 'homePage',
    data: {
      hero: {
        sideTitle: simpleRteConfig('side it'),
        title: simpleRteConfig('home it'),
      },
      ...seoData,
    },
    id: home.id,
    locale: 'it',
  });

  await payload.update({
    collection: 'homePage',
    data: {
      hero: {
        sideTitle: simpleRteConfig('side en'),
        title: simpleRteConfig('home en'),
      },
      ...seoData,
    },
    id: home.id,
    locale: 'en',
  });

  const updatedHome = await payload.findByID({
    collection: 'homePage',
    id: home.id,
  });

  return updatedHome;
};

const getEnsuredParentPage = async ({
  locale,
  tenant,
  parentPage,
}: {
  locale?: ConfigFromTypes['locale'];
  tenant: string | null;
  parentPage: {
    slug: string,
    documentId: string;
  } | undefined;
}): Promise<{
  slug: string,
  documentId: string;
}> => {
  if (!tenant) {
    throw new Error('No tenant found in collections-generator');
  }

  let ensuredParentPage = parentPage;

  if (!parentPage) {
    const homeId = (await generateHomePage({
      locale: locale || 'de',
      sideTitle: 'Side',
      tenant,
      title: 'Home',
    })).id;

    ensuredParentPage = {
      documentId: homeId,
      slug: 'homePage',
    };
  }

  return ensuredParentPage as {
    slug: string,
    documentId: string;
  };
};

const generatePage = async ({
  title,
  navigationTitle,
  parentPage,
  type,
  tenant: propsTenant,
  locale,
  content,
  draft,
  context,
}: {
  type: 'overviewPage' | 'detailPage';
} & InterfacePageProps): Promise<OverviewPage | DetailPage> => {
  let tenant;

  if (propsTenant) {
    tenant = propsTenant;
  } else {
    tenant = await getTenant();
  }

  const ensuredParentPage = await getEnsuredParentPage({
    locale,
    parentPage,
    tenant,
  });

  const payload = await getPayloadCached();

  if (!tenant) {
    throw new Error('Tenant is not defined.');
  }

  const document = await payload.create({
    collection: type,
    context,
    data: {
      _status: draft
        ? 'draft'
        : 'published',
      content,
      hero: {
        colorMode: 'light',
        title: simpleRteConfig(title),
      },
      ...seoData,
      navigationTitle: navigationTitle || 'some navigation title',
      parentPage: ensuredParentPage,
      slug: slugify(title, {
        lower: true,
        strict: true,
        trim: true,
      }),
      tenant,
    },
    draft: false,
    locale: locale || 'de',
  });

  return document;
};

export const generateOverviewPage = async (props: InterfacePageProps): Promise<OverviewPage> => (await generatePage({
  ...props,
  type: 'overviewPage',
})) as OverviewPage;

export const generateOverviewPageInAllLocales = async ({
  tenant,
  parentId,
  parentCollection,
  title,
}: {
  tenant:string;
  parentId: string;
  parentCollection: string;
  title: string;
}): Promise<OverviewPage> => {
  const payload = await getPayloadCached();

  const overview = await generateOverviewPage({
    parentPage: {
      documentId: parentId,
      slug: parentCollection,
    },
    tenant,
    title: `${title} de`,
  });

  await payload.update({
    collection: 'overviewPage',
    data: {
      hero: {
        title: simpleRteConfig(`${title} fr`),
      },
      navigationTitle: 'title',
      ...seoData,
    },
    id: overview.id,
    locale: 'fr',
  });

  await payload.update({
    collection: 'overviewPage',
    data: {
      hero: {
        title: simpleRteConfig(`${title} it`),
      },
      navigationTitle: 'title',
      ...seoData,
    },
    id: overview.id,
    locale: 'it',
  });

  await payload.update({
    collection: 'overviewPage',
    data: {
      hero: {
        title: simpleRteConfig(`${title} en`),
      },
      navigationTitle: 'title',
      ...seoData,
    },
    id: overview.id,
    locale: 'en',
  });

  const updatedOverview = await payload.findByID({
    collection: 'overviewPage',
    id: overview.id,
  });

  return updatedOverview;
};

export const generateDetailPage = async (props: InterfacePageProps): Promise<DetailPage> => (await generatePage({
  ...props,
  type: 'detailPage',
})) as DetailPage;

export const generateDetailPageInAllLocales = async ({
  tenant,
  parentId,
  parentCollection,
  title,
}: {
  tenant:string;
  parentId: string;
  parentCollection: string;
  title: string;
}): Promise<DetailPage> => {
  const payload = await getPayloadCached();

  const detail = await generateDetailPage({
    parentPage: {
      documentId: parentId,
      slug: parentCollection,
    },
    tenant,
    title: `${title} de`,
  });

  await payload.update({
    collection: 'detailPage',
    data: {
      hero: {
        title: simpleRteConfig(`${title} fr`),
      },
      navigationTitle: 'title',
      ...seoData,
    },
    id: detail.id,
    locale: 'fr',
  });

  await payload.update({
    collection: 'detailPage',
    data: {
      hero: {
        title: simpleRteConfig(`${title} it`),
      },
      navigationTitle: 'title',
      ...seoData,
    },
    id: detail.id,
    locale: 'it',
  });

  await payload.update({
    collection: 'detailPage',
    data: {
      hero: {
        title: simpleRteConfig(`${title} en`),
      },
      navigationTitle: 'title',
      ...seoData,
    },
    id: detail.id,
    locale: 'en',
  });

  const updatedDetail = await payload.findByID({
    collection: 'detailPage',
    id: detail.id,
  });

  return updatedDetail;
};

export const generateEventDetailPage = async (props: InterfaceEventPageProps): Promise<EventDetailPage> => {
  let tenant;

  if (props.tenant) {
    // eslint-disable-next-line prefer-destructuring
    tenant = props.tenant;
  } else {
    tenant = await getTenant();
  }

  const payload = await getPayloadCached();

  if (!tenant) {
    throw new Error('Tenant is not defined.');
  }

  let {
    project,
  } = props;

  if (!project) {
    const projectItem = await payload.create({
      collection: 'projects',
      data: {
        name: simpleRteConfig(`Project ${(new Date())
          .getTime()}`),
        tenant,
      },
      locale: props.locale || 'de',
    });

    project = projectItem.id;
  }

  let {
    category,
  } = props;

  if (!category) {
    const categoryItem = await payload.create({
      collection: 'eventCategory',
      data: {
        eventCategory: simpleRteConfig(`Category ${(new Date())
          .getTime()}`),
        tenant,
      },
      locale: props.locale || 'de',
    });

    category = categoryItem.id;
  }

  const ensuredParentPage = await getEnsuredParentPage({
    locale: props.locale,
    parentPage: props.parentPage,
    tenant,
  });

  const document = await payload.create({
    collection: 'eventDetailPage',
    data: {
      _status: 'published',
      eventDetails: {
        category,
        date: props.date
          ? props.date
          : '2030-08-01T12:00:00.000Z',
        dateEnd: props.dateEnd
          ? props.dateEnd
          : undefined,
        language: props.hideLanguage
          ? undefined
          : simpleRteConfig('Deutsch'),
        location: props.hideLocation
          ? undefined
          : simpleRteConfig('ETH Zürich'),
        multipleDays: Boolean(props.dateEnd),
        project,
        time: props.time
          ? props.time
          : '2025-08-31T12:00:00.000Z',
        title: simpleRteConfig(props.title),
      },
      ...seoData,
      navigationTitle: props.navigationTitle || 'some navigation title',
      parentPage: ensuredParentPage,
      showDetailPage: 'true',
      slug: slugify(props.title, {
        lower: true,
        strict: true,
        trim: true,
      }),
      tenant,
    },
    draft: false,
    locale: props.locale || 'de',
  });

  return document;
};

export const generateEventDetailPageInAllLocales = async ({
  tenant,
  parentId,
  parentCollection,
  title,
}: {
  tenant:string;
  parentId: string;
  parentCollection: string;
  title: string;
}): Promise<EventDetailPage> => {
  const payload = await getPayloadCached();

  const event = await generateEventDetailPage({
    parentPage: {
      documentId: parentId,
      slug: parentCollection,
    },
    tenant,
    title: `${title} de`,
  });

  await payload.update({
    collection: 'eventDetailPage',
    data: {
      eventDetails: {
        title: simpleRteConfig(`${title} fr`),
      },
      navigationTitle: 'title',
      ...seoData,
    },
    id: event.id,
    locale: 'fr',
  });

  await payload.update({
    collection: 'eventDetailPage',
    data: {
      eventDetails: {
        title: simpleRteConfig(`${title} it`),
      },
      navigationTitle: 'title',
      ...seoData,
    },
    id: event.id,
    locale: 'it',
  });

  await payload.update({
    collection: 'eventDetailPage',
    data: {
      eventDetails: {
        title: simpleRteConfig(`${title} en`),
      },
      navigationTitle: 'title',
      ...seoData,
    },
    id: event.id,
    locale: 'en',
  });

  const updatedEvent = await payload.findByID({
    collection: 'eventDetailPage',
    id: event.id,
  });

  return updatedEvent;
};

export const generateInstituteDetailPage = async (props: InterfacePageProps): Promise<InstituteDetailPage> => {
  let tenant;

  if (props.tenant) {
    // eslint-disable-next-line prefer-destructuring
    tenant = props.tenant;
  } else {
    tenant = await getTenant();
  }

  const payload = await getPayloadCached();

  if (!tenant) {
    throw new Error('Tenant is not defined.');
  }

  const image = await payload.create({
    collection: 'images',
    data: {
      alt: 'image',
      tenant,
    },
    filePath: 'src/seed/test-data/assets/sagw.png',
    locale: props.locale || 'de',
  });

  const ensuredParentPage = await getEnsuredParentPage({
    locale: props.locale,
    parentPage: props.parentPage,
    tenant,
  });

  const document = await payload.create({
    collection: 'instituteDetailPage',
    data: {
      _status: 'published',
      hero: {
        colorMode: 'light',
        title: simpleRteConfig(props.title),
      },
      navigationTitle: props.navigationTitle || 'some navigation title',
      overviewPageProps: {
        image: image.id,
        teaserText: simpleRteConfig('some text'),
      },
      ...seoData,
      parentPage: ensuredParentPage,
      slug: slugify(props.title, {
        lower: true,
        strict: true,
        trim: true,
      }),
      tenant,
    },
    draft: false,
    locale: props.locale || 'de',
  });

  return document;
};

export const generateMagazineDetailPage = async (props: InterfaceMagazinePageProps): Promise<MagazineDetailPage> => {
  let tenant;

  if (props.tenant) {
    // eslint-disable-next-line prefer-destructuring
    tenant = props.tenant;
  } else {
    tenant = await getTenant();
  }

  const payload = await getPayloadCached();

  if (!tenant) {
    throw new Error('Tenant is not defined.');
  }

  const ensuredParentPage = await getEnsuredParentPage({
    locale: props.locale,
    parentPage: props.parentPage,
    tenant,
  });

  const document = await payload.create({
    collection: 'magazineDetailPage',
    data: {
      _status: 'published',
      hero: {
        author: simpleRteConfig('author'),
        colorMode: 'light',
        date: props.date
          ? props.date
          : '2030-08-01T12:00:00.000Z',
        title: simpleRteConfig(props.title),
      },
      ...seoData,
      navigationTitle: props.navigationTitle || 'some navigation title',
      overviewPageProps: {
        teaserText: simpleRteConfig('some text'),
      },
      parentPage: ensuredParentPage,
      slug: slugify(props.title, {
        lower: true,
        strict: true,
        trim: true,
      }),
      tenant,
    },
    draft: false,
    locale: props.locale || 'de',
  });

  return document;
};

export const generateNationalDictionaryDetailPage = async (props: InterfacePageProps): Promise<NationalDictionaryDetailPage> => {
  let tenant;

  if (props.tenant) {
    // eslint-disable-next-line prefer-destructuring
    tenant = props.tenant;
  } else {
    tenant = await getTenant();
  }

  const payload = await getPayloadCached();

  if (!tenant) {
    throw new Error('Tenant is not defined.');
  }

  const ensuredParentPage = await getEnsuredParentPage({
    locale: props.locale,
    parentPage: props.parentPage,
    tenant,
  });

  const document = await payload.create({
    collection: 'nationalDictionaryDetailPage',
    data: {
      _status: 'published',
      hero: {
        colorMode: 'light',
        title: simpleRteConfig(props.title),
      },
      navigationTitle: props.navigationTitle || 'some navigation title',
      overviewPageProps: {
        teaserText: simpleRteConfig('some text'),
      },
      ...seoData,
      parentPage: ensuredParentPage,
      slug: slugify(props.title, {
        lower: true,
        strict: true,
        trim: true,
      }),
      tenant,
    },
    draft: false,
    locale: props.locale || 'de',
  });

  return document;
};

export const generateNewsDetailPage = async (props: InterfaceNewsPageProps): Promise<NewsDetailPage> => {
  let tenant;

  if (props.tenant) {
    // eslint-disable-next-line prefer-destructuring
    tenant = props.tenant;
  } else {
    tenant = await getTenant();
  }

  const payload = await getPayloadCached();

  if (!tenant) {
    throw new Error('Tenant is not defined.');
  }

  const ensuredParentPage = await getEnsuredParentPage({
    locale: props.locale,
    parentPage: props.parentPage,
    tenant,
  });

  const document = await payload.create({
    collection: 'newsDetailPage',
    data: {
      _status: props.draft
        ? 'draft'
        : 'published',
      hero: {
        colorMode: 'light',
        date: props.date
          ? props.date
          : '2030-08-01T12:00:00.000Z',
        title: simpleRteConfig(props.title),
      },
      navigationTitle: props.navigationTitle || 'some navigation title',
      overviewPageProps: {
        teaserText: simpleRteConfig('some text'),
      },
      ...seoData,
      parentPage: ensuredParentPage,
      project: props.project,
      slug: slugify(props.title, {
        lower: true,
        strict: true,
        trim: true,
      }),
      tenant,
    },
    draft: false,
    locale: props.locale || 'de',
  });

  return document;
};

export const generateNewsDetailPageInAllLocales = async ({
  tenant,
  parentCollection,
  parentId,
  title,
}: {
  tenant:string;
  parentId: string;
  parentCollection: string;
  title: string;
}): Promise<NewsDetailPage> => {
  const payload = await getPayloadCached();

  const news = await generateNewsDetailPage({
    parentPage: {
      documentId: parentId,
      slug: parentCollection,
    },
    tenant,
    title: `${title} de`,
  });

  await payload.update({
    collection: 'newsDetailPage',
    data: {
      hero: {
        title: simpleRteConfig(`${title} fr`),
      },
      navigationTitle: 'title',
      overviewPageProps: news.overviewPageProps,
      ...seoData,
    },
    id: news.id,
    locale: 'fr',
  });

  await payload.update({
    collection: 'newsDetailPage',
    data: {
      hero: {
        title: simpleRteConfig(`${title} it`),
      },
      navigationTitle: 'title',
      overviewPageProps: news.overviewPageProps,
      ...seoData,
    },
    id: news.id,
    locale: 'it',
  });

  await payload.update({
    collection: 'newsDetailPage',
    data: {
      hero: {
        title: simpleRteConfig(`${title} en`),
      },
      navigationTitle: 'title',
      overviewPageProps: news.overviewPageProps,
      ...seoData,
    },
    id: news.id,
    locale: 'en',
  });

  const updatedNews = await payload.findByID({
    collection: 'newsDetailPage',
    id: news.id,
  });

  return updatedNews;
};

export const generateProjectDetailPage = async (props: InterfaceProjectPageProps): Promise<ProjectDetailPage> => {
  let tenant;

  if (props.tenant) {
    // eslint-disable-next-line prefer-destructuring
    tenant = props.tenant;
  } else {
    tenant = await getTenant();
  }

  const payload = await getPayloadCached();

  if (!tenant) {
    throw new Error('Tenant is not defined.');
  }

  let {
    project,
  } = props;

  if (!project) {
    const projectItem = await payload.create({
      collection: 'projects',
      data: {
        name: simpleRteConfig(`Project ${(new Date())
          .getTime()}`),
        tenant,
      },
      locale: 'de',
    });

    project = projectItem.id;
  }

  const ensuredParentPage = await getEnsuredParentPage({
    locale: props.locale,
    parentPage: props.parentPage,
    tenant,
  });

  const document = await payload.create({
    collection: 'projectDetailPage',
    data: {
      _status: 'published',
      hero: {
        colorMode: 'light',
        title: simpleRteConfig(props.title),
      },
      ...seoData,
      navigationTitle: props.navigationTitle || 'some navigation title',
      overviewPageProps: {
        linkText: simpleRteConfig('some text'),
        teaserText: simpleRteConfig('some text'),
      },
      parentPage: ensuredParentPage,
      project,
      slug: slugify(props.title, {
        lower: true,
        strict: true,
        trim: true,
      }),
      tenant,
    },
    draft: false,
    locale: props.locale || 'de',
  });

  return document;
};

export const generatePublicationDetailPage = async (props: InterfacePublicationPageProps): Promise<PublicationDetailPage> => {
  let tenant;

  if (props.tenant) {
    // eslint-disable-next-line prefer-destructuring
    tenant = props.tenant;
  } else {
    tenant = await getTenant();
  }

  const payload = await getPayloadCached();

  if (!tenant) {
    throw new Error('Tenant is not defined.');
  }

  const image = await payload.create({
    collection: 'images',
    data: {
      alt: 'image',
      tenant,
    },
    filePath: 'src/seed/test-data/assets/sagw.png',
  });

  const ensuredParentPage = await getEnsuredParentPage({
    locale: props.locale,
    parentPage: props.parentPage,
    tenant,
  });

  const document = await payload.create({
    collection: 'publicationDetailPage',
    data: {
      _status: 'published',
      categorization: {
        project: props.project,
        topic: props.topic,
        type: props.type,
      },
      hero: {
        colorMode: 'light',
        title: simpleRteConfig(props.title),
      },
      ...seoData,
      navigationTitle: props.navigationTitle || 'some navigation title',
      overviewPageProps: {
        date: props.date || '2030-08-01T12:00:00.000Z',
        image: image.id,
      },
      parentPage: ensuredParentPage,
      slug: slugify(props.title, {
        lower: true,
        strict: true,
        trim: true,
      }),
      tenant,
    },
    draft: false,
    locale: props.locale || 'de',
  });

  return document;
};

export const generateFooterData = async ({
  tenant,
}: {
  tenant: string;
}): Promise<Footer> => {
  const payload = await getPayloadCached();

  const footerPage = await payload.create({
    collection: 'footer',
    data: {
      contact: {
        address1: simpleRteConfig('Haus der Akademien'),
        address2: simpleRteConfig('Laupenstrasse 7'),
        city: simpleRteConfig('Bern'),
        countryCode: simpleRteConfig('CH'),
        mail: simpleRteConfig('sagw@sagw.ch'),
        phone: simpleRteConfig('+41 31 306 92 50'),
        poBox: simpleRteConfig('Postfach'),
        title: simpleRteConfig('SAGW Schweizerische Akademie der Geistes- und Sozialwissenschaften'),
        zipCode: simpleRteConfig('3001'),
      },
      legal: {
        cookieSettings: simpleRteConfig('Cookie-Einstellungen'),
        copyright: simpleRteConfig('Copyright'),
        dataPrivacy: simpleRteConfig('Legal'),
        impressum: simpleRteConfig('Impressum'),
      },
      socialLinks: {
        items: [
          {
            externalLink: 'https://www.foo.bar',
            icon: 'instagram',
          },
          {
            externalLink: 'https://www.foo.bar',
            icon: 'facebook',
          },
          {
            externalLink: 'https://www.foo.bar',
            icon: 'twitter',
          },
          {
            externalLink: 'https://www.foo.bar',
            icon: 'linkedIn',
          },
        ],
      },
      tenant,
    },
  });

  return footerPage;
};

export const generateI18nData = async ({
  tenant,
}: {
  tenant: string;
}): Promise<I18NGlobal> => {
  const payload = await getPayloadCached();
  const i18nData = await payload.create({
    collection: 'i18nGlobals',
    data: {
      bibliographicReference: {
        copyButtonText: simpleRteConfig('Copy button text'),
        title: simpleRteConfig('Title'),
      },
      forms: {
        dataPrivacyCheckbox: {
          dataPrivacyCheckboxText: simpleRteConfig('Data privacy checkbox'),
          errorMessage: simpleRteConfig('Bitte akzeptieren sie die allgemeinen Geschäftsbedingungen'),
        },
      },
      generic: {
        downloadTitle: simpleRteConfig('Download title'),
        exportArticleButtonText: simpleRteConfig('Export article button text'),
        linksTitle: simpleRteConfig('Links'),
        time: simpleRteConfig('Uhr'),
        writeEmailButtonText: simpleRteConfig('Write email button text'),
      },
      tenant,
    },

  });

  return i18nData;
};

export const generateConsentData = async ({
  tenant,
}: {
  tenant: string;
}): Promise<Consent> => {
  const payload = await getPayloadCached();

  const consentData = await payload.create({
    collection: 'consent',
    data: {
      banner: {
        buttonAcceptAll: simpleRteConfig('Alle zulassen'),
        buttonCustomizeSelection: simpleRteConfig('Auswahl anpassen'),
        buttonDeclineAll: simpleRteConfig('Alle ablehnen'),
        text: simpleRteConfig('Banner text'),
        title: simpleRteConfig('Diese Webseite verwendet Cookies'),
      },
      overlay: {
        analyticsPerformance: {
          text: simpleRteConfig('Diese Gruppe beinhaltet alle Cookies von Skripts für analytisches Tracking. Die Analysen helfen uns, die Nutzer*innenerfahrung der Website zu verbessern.'),
          title: simpleRteConfig('Analytics und Performance'),
          toggleDefault: 'off',
          toggleLabelOff: simpleRteConfig('Aus'),
          toggleLabelOn: simpleRteConfig('An'),
        },
        buttonAcceptAll: simpleRteConfig('Alle zulassen'),
        buttonAcceptSelection: simpleRteConfig('Auswahl zulassen'),
        externalContent: {
          text: simpleRteConfig('Externe Inhalte umfassen Cookies, die von Drittanbietern gesetzt werden, damit wir auf unserer Website Inhalte von deren Plattform bereitstellen können (wie z.B. Videos oder Social Media Feeds).'),
          title: simpleRteConfig('Externe Inhalte'),
          toggleDefault: 'off',
          toggleLabelOff: simpleRteConfig('Aus'),
          toggleLabelOn: simpleRteConfig('An'),
        },
        necessaryCookies: {
          text: simpleRteConfig('Diese Cookies sind notwendig für die grundlegenden Funktionen der Website. Ohne sie ist nicht gewährleistet, dass die Website einwandfrei funktioniert.'),
          title: simpleRteConfig('Notwendige Cookies'),
          toggleLabel: simpleRteConfig('Immer an'),
        },
        text: simpleRteConfig('Sie haben die volle Kontrolle über Ihre Privatsphäre und entscheiden selbst, welche Cookies wir verwenden dürfen und welche nicht.'),
        title: simpleRteConfig('Cookies Einstellungen'),
      },
      tenant,
    },
  });

  return consentData;
};

export const generateDataPrivacyPage = async ({
  tenant,
}: {
  tenant: string;
}): Promise<DataPrivacyPage> => {
  const payload = await getPayloadCached();

  const dataPrivacyPage = await payload.create({
    collection: 'dataPrivacyPage',
    data: {
      _status: 'published',
      content: [
        {
          blockType: 'textBlock',
          text: simpleRteConfig('some data privacy content'),
        },
      ],
      hero: {
        colorMode: 'dark',
        title: simpleRteConfig('Data privacy page'),
      },
      ...seoData,
      tenant,
    },
  });

  return dataPrivacyPage;
};

export const generateDataPrivacyPageInAllLocales = async ({
  tenant,
}: {
  tenant:string;
}): Promise<DataPrivacyPage> => {
  const payload = await getPayloadCached();

  const dataPrivacy = await generateDataPrivacyPage({
    tenant,
  });

  await payload.update({
    collection: 'dataPrivacyPage',
    data: {
      hero: {
        title: simpleRteConfig('data privacy fr'),
      },
      ...seoData,
      content: dataPrivacy.content,
    },
    id: dataPrivacy.id,
    locale: 'fr',
  });

  await payload.update({
    collection: 'dataPrivacyPage',
    data: {
      hero: {
        title: simpleRteConfig('data privacy it'),
      },
      ...seoData,
      content: dataPrivacy.content,
    },
    id: dataPrivacy.id,
    locale: 'it',
  });

  await payload.update({
    collection: 'dataPrivacyPage',
    data: {
      hero: {
        title: simpleRteConfig('data privacy en'),
      },
      ...seoData,
      content: dataPrivacy.content,
    },
    id: dataPrivacy.id,
    locale: 'en',
  });

  const updatedDataPrivacy = await payload.findByID({
    collection: 'dataPrivacyPage',
    id: dataPrivacy.id,
  });

  return updatedDataPrivacy;
};

export const generateImpressumPage = async ({
  tenant,
}: {
  tenant: string;
}): Promise<ImpressumPage> => {
  const payload = await getPayloadCached();

  const impressumPage = await payload.create({
    collection: 'impressumPage',
    data: {
      _status: 'published',
      content: [
        {
          blockType: 'textBlock',
          text: simpleRteConfig('some impressum content'),
        },
      ],
      hero: {
        colorMode: 'dark',
        title: simpleRteConfig('Impressum page'),
      },
      ...seoData,
      tenant,
    },
  });

  return impressumPage;
};

export const generateImpressumPageInAllLocales = async ({
  tenant,
}: {
  tenant:string;
}): Promise<ImpressumPage> => {
  const payload = await getPayloadCached();

  const impressum = await generateImpressumPage({
    tenant,
  });

  await payload.update({
    collection: 'impressumPage',
    data: {
      content: impressum.content,
      hero: {
        title: simpleRteConfig('impressum fr'),
      },
      ...seoData,
    },
    id: impressum.id,
    locale: 'fr',
  });

  await payload.update({
    collection: 'impressumPage',
    data: {
      content: impressum.content,
      hero: {
        title: simpleRteConfig('impressum it'),
      },
      ...seoData,
    },
    id: impressum.id,
    locale: 'it',
  });

  await payload.update({
    collection: 'impressumPage',
    data: {
      content: impressum.content,
      hero: {
        title: simpleRteConfig('impressum en'),
      },
      ...seoData,
    },
    id: impressum.id,
    locale: 'en',
  });

  const updatedImpressum = await payload.findByID({
    collection: 'impressumPage',
    id: impressum.id,
  });

  return updatedImpressum;
};

export const generateHeaderData = async ({
  tenant,
}: {
  tenant: string;
}): Promise<Header> => {
  const payload = await getPayloadCached();
  const time = (new Date())
    .getTime();

  const detailPage = await generateDetailPage({
    tenant,
    title: `generated-detail-${time}`,
  });

  const headerData = await payload.create({
    collection: 'header',
    data: {
      metanavigation: {
        metaLinks: [
          {
            linkExternal: {
              externalLink: 'https://www.foo.bar',
              externalLinkText: simpleRteConfig('Brand Guidelines'),
            },
            linkType: 'external',
          },
        ],
      },
      navigation: {
        navItems: [
          {
            description: simpleRteConfig(''),
            navItemLink: {
              documentId: detailPage.id,
              slug: 'detailPage',
            },
            navItemText: simpleRteConfig('Home'),
          },
        ],
      },
      tenant,
    },
  });

  return headerData;
};

export const getHomeId = async ({
  isSagw,
  tenant,
}: {
  isSagw: boolean;
  tenant: string;
}): Promise<string> => {
  const payload = await getPayloadCached();
  let home;

  if (isSagw) {
    const homeDocs = await payload.find({
      collection: 'homePage',
      where: {
        tenant: {
          equals: tenant,
        },
      },
    });

    home = homeDocs.docs[0].id;

    await payload.update({
      collection: 'homePage',
      data: {
        content: [],
      },
      id: home,
    });

  } else {
    home = (await generateHomePage({
      locale: 'de',
      sideTitle: 'Side',
      tenant,
      title: 'Home',
    })).id;

    // add remainig home data
    await generateFooterData({
      tenant,
    });

    await generateI18nData({
      tenant,
    });

    await generateConsentData({
      tenant,
    });

    await generateImpressumPage({
      tenant,
    });

    await generateDataPrivacyPage({
      tenant,
    });

    await generateHeaderData({
      tenant,
    });
  }

  return home;
};

// #########################################
// generate collections except pages
// #########################################
interface InterfaceGenerateCollectionsExceptPages {
  document: Document;
  zenodoDocument: ZenodoDocument;
  eventCategory: EventCategory;
  image: Image;
  networkCategory: NetworkCategory;
  newsletterForm: Form;
  person: Person;
  project: Project;
  publicationTopic: PublicationTopic;
  publicationType: PublicationType;
  team: Team;
  video: Video;
  form: Form;
}

export const generateCollectionsExceptPages = async ({
  tenant,
  isSagw = true,
  addRedirects = false,
}: {
  tenant: string;
  isSagw?: boolean;
  addRedirects?: boolean,
}): Promise<InterfaceGenerateCollectionsExceptPages> => {
  const payload = await getPayloadCached();

  const image = await payload.create({
    collection: 'images',
    data: {
      alt: `image ${isSagw
        ? 'sagw'
        : 'non-sagw'}`,
      tenant,
    },
    filePath: `src/seed/test-data/assets/${isSagw
      ? 'sagw'
      : 'not-sagw'}.png`,
  });

  const video = await payload.create({
    collection: 'videos',
    context: {
      skipGumletSync: true,
    },
    data: {
      tenant,
      title: `video ${isSagw
        ? 'sagw'
        : 'non-sagw'}`,
    },
    filePath: `src/seed/test-data/assets/${isSagw
      ? 'sagw'
      : 'not-sagw'}.mp4`,
  });

  const document = await payload.create({
    collection: 'documents',
    data: {
      date: '2025-10-30',
      tenant,
      title: simpleRteConfig('document'),
    },
    filePath: `src/seed/test-data/assets/${isSagw
      ? 'sagw'
      : 'not-sagw'}.pdf`,
  });

  const zenodoDocument = await payload.create({
    collection: 'zenodoDocuments',
    data: {
      files: [
        {
          format: 'pdf',
          id: 'someid',
          link: 'https://foo.bar',
          size: 0.26,
        },
        {
          format: 'zip',
          id: 'someotherid',
          link: 'https://foo.bar',
          size: 1.54,
        },
      ],
      publicationDate: '1919-05-01',
      tenant,
      title: `Sample Zenodo Document ${isSagw
        ? 'sagw'
        : 'non-sagw'}`,
      zenodoId: '1512691',
    },
  });

  const publicationTopic = await payload.create({
    collection: 'publicationTopics',
    data: {
      publicationTopic: simpleRteConfig(`Publication Topic ${isSagw
        ? 'sagw'
        : 'non-sagw'}`),
      tenant,
    },
  });

  const publicationType = await payload.create({
    collection: 'publicationTypes',
    data: {
      publicationType: simpleRteConfig(`Publication Type ${isSagw
        ? 'sagw'
        : 'non-sagw'}`),
      tenant,
    },
  });

  const networkCategory = await payload.create({
    collection: 'networkCategories',
    data: {
      name: simpleRteConfig(`Network Category ${isSagw
        ? 'sagw'
        : 'non-sagw'}`),
      tenant,
    },
  });

  const project = await payload.create({
    collection: 'projects',
    data: {
      name: simpleRteConfig(`Project ${isSagw
        ? 'sagw'
        : 'non-sagw'}`),
      tenant,
    },
    locale: 'de',
  });

  const person = await payload.create({
    collection: 'people',
    data: {
      firstname: simpleRteConfig(`Firstname ${isSagw
        ? 'sagw'
        : 'non-sagw'}`),
      function: simpleRteConfig('Some function'),
      image,
      lastname: simpleRteConfig(`Lastname ${isSagw
        ? 'sagw'
        : 'non-sagw'}`),
      mail: 'foo@bar.com',
      phone: '031 123 45 67',
      tenant,
    },
  });

  const team = await payload.create({
    collection: 'teams',
    data: {
      name: simpleRteConfig(`Team ${isSagw
        ? 'sagw'
        : 'non-sagw'}`),
      people: [person.id],
      tenant,
    },
  });

  const eventCategory = await payload.create({
    collection: 'eventCategory',
    data: {
      eventCategory: simpleRteConfig(`Event Category ${isSagw
        ? 'sagw'
        : 'non-sagw'}`),
      tenant,
    },
  });

  if (addRedirects) {
    await payload.create({
      collection: 'redirects',
      data: {
        from: 'de/some-random-redirect-source-page',
        tenant,
        to: 'de/some-random-redirect-target-page',
      },
    });
  }

  const form = await payload.create({
    collection: 'forms',
    data: {
      colorMode: 'dark',
      fields: [
        {
          blockType: 'textBlockForm',
          fieldError: simpleRteConfig('Geben Sie Ihren Namen an.'),
          fieldWidth: 'half',
          label: simpleRteConfig('Name'),
          name: 'name',
          placeholder: 'Ihr Name',
          required: true,
        },
        {
          blockType: 'emailBlock',
          fieldError: simpleRteConfig('Geben Sie ihre E-Mail-Adresse an.'),
          fieldWidth: 'half',
          label: simpleRteConfig('E-Mail'),
          name: 'email',
          placeholder: 'Ihre E-Mail Adresse',
          required: true,
        },
        {
          blockType: 'textareaBlock',
          fieldError: simpleRteConfig('Geben Sie ihren Kommentar an.'),
          fieldWidth: 'full',
          label: simpleRteConfig('Kommentar'),
          name: 'comment',
          placeholder: 'Ihr Kommentar',
          required: true,
        },
        {
          blockType: 'checkboxBlock',
          fieldError: simpleRteConfig('Bitte akzeptieren Sie die Hinweise zum Datenschutz.'),
          fieldWidth: 'full',
          label: simpleRteConfig('Ich habe die Hinweise zum Datenschutz gelesen und akzeptiere sie.'),
          name: 'checkbox-custom',
          required: true,
        },
        {
          blockType: 'radioBlock',
          fieldError: simpleRteConfig('Sie müssen eine Auswahl treffen'),
          fieldWidth: 'full',
          items: [
            {
              label: simpleRteConfig('Deutsch'),
              value: 'deutsch',
            },
            {
              label: simpleRteConfig('Französisch'),
              value: 'french',
            },
          ],
          label: simpleRteConfig('In welcher Sprache möchten Sie den Newsletter erhalten?'),
          name: 'language-select',
          required: true,
        },
      ],
      isNewsletterForm: 'custom',
      mailSubject: 'Form submission on SAGW',
      recipientMail: 'delivered@resend.dev',
      senderMail: 'sagw@sagw.ch',
      showPrivacyCheckbox: false,
      submitButtonLabel: 'Abschicken',
      submitError: {
        text: simpleRteConfig('Submit text error'),
        title: simpleRteConfig('Submit title error'),
      },
      submitSuccess: {
        text: simpleRteConfig('Submit text success'),
        title: simpleRteConfig('Submit title success'),
      },
      subtitle: simpleRteConfig('Subtitle for contact Form'),
      tenant,
      title: simpleRteConfig(`Contact Form ${isSagw
        ? 'sagw'
        : 'non-sagw'}`),
    },
  });

  // add newsletter form
  const newsletterForm = await payload.create({
    collection: 'forms',
    data: {
      colorMode: 'dark',
      isNewsletterForm: 'newsletter',
      newsletterFields: {
        actionText: 'Erneut senden',
        email: {
          fieldError: simpleRteConfig('Bitte geben Sie die E-Mail Adresse an.'),
          fieldWidth: 'full',
          label: simpleRteConfig('E-Mail'),
          placeholder: 'Ihre E-Mail Adresse',
        },
        firstName: {
          fieldError: simpleRteConfig('Bitte geben Sie Ihren Vornamen an.'),
          fieldWidth: 'half',
          label: simpleRteConfig('Vorname'),
          placeholder: 'Ihr Vorname',
        },
        includeLanguageSelection: 'yes',
        lastName: {
          fieldError: simpleRteConfig('Bitte geben Sie Ihren Nachnamen an.'),
          fieldWidth: 'half',
          label: simpleRteConfig('Nachname'),
          placeholder: 'Ihr Nachname',
        },

        // must match list id's in brevo
        newsletterListIdDe: 12,
        newsletterListIdFr: 17,
        newsletterTemporaryListIdDe: 11,
        newsletterTemporaryListIdFr: 16,
      },
      recipientMail: 'delivered@resend.dev',
      showPrivacyCheckbox: true,
      submitButtonLabel: 'Abschicken',
      submitError: {
        text: simpleRteConfig('Newsletter Submit text error'),
        title: simpleRteConfig('Newsletter Submit title error'),
      },
      submitSuccess: {
        text: simpleRteConfig('Newsletter Submit text success'),
        title: simpleRteConfig('Newsletter Submit title success'),
      },
      subtitle: simpleRteConfig('Subtitle for Newsletter Form'),
      tenant,
      title: simpleRteConfig(`Newsletter Form ${isSagw
        ? 'sagw'
        : 'non-sagw'}`),
    },
  });

  return {
    document,
    eventCategory,
    form,
    image,
    networkCategory,
    newsletterForm,
    person,
    project,
    publicationTopic,
    publicationType,
    team,
    video,
    zenodoDocument,
  };
};

// #########################################
// generate collections for publication
// topics and types
// #########################################
interface InterfaceGeneratePublicationTopicsAndTypes {
  publicationTopic: PublicationTopic;
  publicationType: PublicationType;
}

export const generatePublicationTopicsAndTypes = async ({
  tenant,
  isSagw,
}: {
  tenant: string;
  isSagw: boolean;
}): Promise<InterfaceGeneratePublicationTopicsAndTypes> => {
  const payload = await getPayloadCached();

  const publicationTopic = await payload.create({
    collection: 'publicationTopics',
    data: {
      publicationTopic: simpleRteConfig(`Publication Topic ${isSagw
        ? 'sagw'
        : 'non-sagw'}`),
      tenant,
    },
  });

  const publicationType = await payload.create({
    collection: 'publicationTypes',
    data: {
      publicationType: simpleRteConfig(`Publication Type ${isSagw
        ? 'sagw'
        : 'non-sagw'}`),
      tenant,
    },
  });

  return {
    publicationTopic,
    publicationType,
  };
};

// #########################################
// generate a page of all types
// #########################################

interface InterfaceGeneratePageTypes {
  detailPage: DetailPage;
  eventDetailPage: EventDetailPage;
  instituteDetailPage: InstituteDetailPage;
  magazineDetailPage: MagazineDetailPage;
  nationalDictionaryDetailPage: NationalDictionaryDetailPage;
  newsDetailPage: NewsDetailPage;
  overviewPage: OverviewPage;
  projectDetailPage: ProjectDetailPage;
  publicationDetailPage: PublicationDetailPage;
}

export const generateAllPageTypes = async ({
  home,
  iterator,
  tenant,
  time,
}: {
  home: string;
  iterator: number;
  tenant: string;
  time: number;
}): Promise<InterfaceGeneratePageTypes> => {
  const overview = await generateOverviewPage({
    navigationTitle: `overview ${iterator} ${time}`,
    parentPage: {
      documentId: home,
      slug: 'homePage',
    },
    tenant,
    title: `overview ${iterator} ${time}`,
  });

  const detail = await generateDetailPage({
    navigationTitle: `detail ${iterator} ${time}`,
    parentPage: {
      documentId: overview.id,
      slug: 'overviewPage',
    },
    tenant,
    title: `detail ${iterator} ${time}`,
  });

  const event = await generateEventDetailPage({
    date: '2029-08-03T12:00:00.000Z',
    navigationTitle: `event ${iterator} ${time}`,
    parentPage: {
      documentId: overview.id,
      slug: 'overviewPage',
    },
    tenant,
    title: `event ${iterator} ${time}`,
  });

  const news = await generateNewsDetailPage({
    date: '2031-08-02T12:00:00.000Z',
    navigationTitle: `news ${iterator} ${time}`,
    parentPage: {
      documentId: overview.id,
      slug: 'overviewPage',
    },
    tenant,
    title: `news ${iterator} ${time}`,
  });

  const project = await generateProjectDetailPage({
    locale: 'de',
    navigationTitle: `project ${iterator} ${time}`,
    parentPage: {
      documentId: overview.id,
      slug: 'overviewPage',
    },
    tenant,
    title: `project ${iterator} ${time}`,
  });

  const magazine = await generateMagazineDetailPage({
    date: '2031-08-01T12:00:00.000Z',
    locale: 'de',
    navigationTitle: `magazine ${iterator} ${time}`,
    parentPage: {
      documentId: overview.id,
      slug: 'overviewPage',
    },
    tenant,
    title: `magazine ${iterator} ${time}`,
  });

  const institute = await generateInstituteDetailPage({
    locale: 'de',
    navigationTitle: `institute ${iterator} ${time}`,
    parentPage: {
      documentId: overview.id,
      slug: 'overviewPage',
    },
    tenant,
    title: `institute ${iterator} ${time}`,
  });

  const nationalDictionary = await generateNationalDictionaryDetailPage({
    locale: 'de',
    navigationTitle: `national dictionary ${iterator} ${time}`,
    parentPage: {
      documentId: overview.id,
      slug: 'overviewPage',
    },
    tenant,
    title: `national dictionary ${iterator} ${time}`,
  });

  const publication = await generatePublicationDetailPage({
    locale: 'de',
    navigationTitle: `publication ${iterator} ${time}`,
    parentPage: {
      documentId: overview.id,
      slug: 'overviewPage',
    },
    tenant,
    title: `publication ${iterator} ${time}`,
  });

  // translations
  const payload = await getPayloadCached();

  await payload.update({
    collection: 'overviewPage',
    data: {
      hero: {
        title: simpleRteConfig(`overview ${iterator} ${time} it`),
      },
      ...seoData,
      navigationTitle: `overview ${iterator} ${time} it`,
    },
    id: overview.id,
    locale: 'it',
  });

  await payload.update({
    collection: 'detailPage',
    data: {
      hero: {
        title: simpleRteConfig(`detail ${iterator} ${time} it`),
      },
      navigationTitle: `detail ${iterator} ${time} it`,
      ...seoData,
    },
    id: detail.id,
    locale: 'it',
  });

  await payload.update({
    collection: 'eventDetailPage',
    data: {
      eventDetails: {
        title: simpleRteConfig(`event ${iterator} ${time} it`),
      },
      navigationTitle: `event ${iterator} ${time} it`,
      ...seoData,
    },
    id: event.id,
    locale: 'it',
  });

  await payload.update({
    collection: 'newsDetailPage',
    data: {
      hero: {
        title: simpleRteConfig(`news ${iterator} ${time} it`),
      },
      navigationTitle: `news ${iterator} ${time} it`,
      overviewPageProps: news.overviewPageProps,
      ...seoData,
    },
    id: news.id,
    locale: 'it',
  });

  await payload.update({
    collection: 'projectDetailPage',
    data: {
      hero: {
        title: simpleRteConfig(`project ${iterator} ${time} it`),
      },
      navigationTitle: `project ${iterator} ${time} it`,
      overviewPageProps: project.overviewPageProps,
      ...seoData,
    },
    id: project.id,
    locale: 'it',
  });

  await payload.update({
    collection: 'magazineDetailPage',
    data: {
      hero: {
        author: magazine.hero.author,
        title: simpleRteConfig(`magazine ${iterator} ${time} it`),
      },
      navigationTitle: `magazine ${iterator} ${time} it`,
      overviewPageProps: magazine.overviewPageProps,
      ...seoData,
    },
    id: magazine.id,
    locale: 'it',
  });

  await payload.update({
    collection: 'instituteDetailPage',
    data: {
      hero: {
        title: simpleRteConfig(`institute ${iterator} ${time} it`),
      },
      navigationTitle: `institute ${iterator} ${time} it`,
      overviewPageProps: institute.overviewPageProps,
      ...seoData,
    },
    id: institute.id,
    locale: 'it',
  });

  await payload.update({
    collection: 'nationalDictionaryDetailPage',
    data: {
      hero: {
        title: simpleRteConfig(`national dictionary ${iterator} ${time} it`),
      },
      navigationTitle: `national dictionary ${iterator} ${time} it`,
      overviewPageProps: nationalDictionary.overviewPageProps,
      ...seoData,
    },
    id: nationalDictionary.id,
    locale: 'it',
  });

  await payload.update({
    collection: 'publicationDetailPage',
    data: {
      hero: {
        title: simpleRteConfig(`publication ${iterator} ${time} it`),
      },
      navigationTitle: `publication ${iterator} ${time} it`,
      overviewPageProps: publication.overviewPageProps,
      ...seoData,
    },
    id: publication.id,
    locale: 'it',
  });

  return {
    detailPage: detail,
    eventDetailPage: event,
    instituteDetailPage: institute,
    magazineDetailPage: magazine,
    nationalDictionaryDetailPage: nationalDictionary,
    newsDetailPage: news,
    overviewPage: overview,
    projectDetailPage: project,
    publicationDetailPage: publication,
  };
};

// #########################################
// other collections
// #########################################

export const generateForm = async (tenant: string): Promise<string> => {
  const payload = await getPayloadCached();
  const form = await payload.create({
    collection: 'forms',
    data: {
      colorMode: 'dark',
      fields: [
        {
          blockType: 'textBlockForm',
          fieldError: simpleRteConfig('Geben Sie Ihren Namen an.'),
          fieldWidth: 'half',
          label: simpleRteConfig('Name'),
          name: 'name',
          placeholder: 'Ihr Name',
          required: true,
        },
      ],
      isNewsletterForm: 'custom',
      mailSubject: 'Form submission on SAGW',
      recipientMail: 'delivered@resend.dev',
      senderMail: 'sagw@sagw.ch',
      showPrivacyCheckbox: false,
      submitButtonLabel: 'Abschicken',
      submitError: {
        text: simpleRteConfig('Submit text error'),
        title: simpleRteConfig('Submit title error'),
      },
      submitSuccess: {
        text: simpleRteConfig('Submit text success'),
        title: simpleRteConfig('Submit title success'),
      },
      subtitle: simpleRteConfig('Subtitle for contact Form'),
      tenant,
      title: simpleRteConfig('Contact Form'),
    },
  });

  return form.id;
};

export const generateRegularForm = async (tenant: string, omitTitle?: boolean): Promise<string> => {
  const payload = await getPayloadCached();
  const form = await payload.create({
    collection: 'forms',
    data: {
      colorMode: 'dark',
      fields: [
        {
          blockType: 'textBlockForm',
          fieldError: simpleRteConfig('Geben Sie Ihren Nachnamen an.'),
          fieldWidth: 'half',
          label: simpleRteConfig('Nachname'),
          name: 'nachname',
          placeholder: 'Ihr Nachname',
          required: true,
        },
        {
          blockType: 'textBlockForm',
          fieldError: simpleRteConfig('Geben Sie Ihren Vornamen an.'),
          fieldWidth: 'half',
          label: simpleRteConfig('Vorname'),
          name: 'vorname',
          placeholder: 'Ihr Vornaname',
          required: true,
        },
        {
          blockType: 'textareaBlock',
          fieldError: simpleRteConfig('Geben Sie ihren Kommentar an.'),
          fieldWidth: 'full',
          label: simpleRteConfig('Kommentar'),
          name: 'comment',
          placeholder: 'Ihr Kommentar',
          required: true,
        },
        {
          blockType: 'checkboxBlock',
          fieldError: simpleRteConfig('Bitte akzeptieren Sie die Hinweise zum Datenschutz.'),
          fieldWidth: 'full',
          label: simpleRteConfig('Ich habe die Hinweise zum Datenschutz gelesen und akzeptiere sie.'),
          name: 'checkbox-custom',
          required: true,
        },
        {
          blockType: 'radioBlock',
          fieldError: simpleRteConfig('Sie müssen eine Auswahl treffen'),
          fieldWidth: 'full',
          items: [
            {
              label: simpleRteConfig('Deutsch'),
              value: 'deutsch',
            },
            {
              label: simpleRteConfig('Französisch'),
              value: 'french',
            },
          ],
          label: simpleRteConfig('In welcher Sprache möchten Sie den Newsletter erhalten?'),
          name: 'language-select',
          required: true,
        },
      ],
      isNewsletterForm: 'custom',
      mailSubject: 'Form submission on SAGW',
      recipientMail: 'delivered@resend.dev',
      senderMail: 'sagw@sagw.ch',
      showPrivacyCheckbox: false,
      submitButtonLabel: 'Abschicken',
      submitError: {
        text: simpleRteConfig('Submit text error'),
        title: simpleRteConfig('Submit title error'),
      },
      submitSuccess: {
        text: simpleRteConfig('Submit text success'),
        title: simpleRteConfig('Submit title success'),
      },
      subtitle: omitTitle
        ? undefined
        : simpleRteConfig('Subtitle for contact Form'),
      tenant,
      title: omitTitle
        ? undefined
        : simpleRteConfig('Contact Form'),
    },
  });

  return form.id;
};

export const generateDocument = async (tenant: string, project?: string, title?: string): Promise<string> => {
  const payload = await getPayloadCached();
  const document = await payload.create({
    collection: 'documents',
    data: {
      date: '2025-10-30',
      project,
      tenant,
      title: simpleRteConfig(title || 'Document'),
    },
    filePath: 'src/seed/test-data/assets/sagw.pdf',
  });

  return document.id;
};

export const generateZenodoDocument = async (tenant: string, project?: string, title?: string): Promise<string> => {
  const payload = await getPayloadCached();
  const zenodoDocument = await payload.create({
    collection: 'zenodoDocuments',
    data: {
      files: [
        {
          format: 'pdf',
          id: 'someid',
          link: 'https://foo.bar',
          size: 0.26,
        },
        {
          format: 'zip',
          id: 'someotherid',
          link: 'https://foo.bar',
          size: 1.54,
        },
      ],
      project,
      publicationDate: '1919-05-01',
      tenant,
      title: title || 'Sample Zenodo Document',
      zenodoId: '1512691',
    },
  });

  return zenodoDocument.id;
};

export const generateImage = async (tenant: string): Promise<string> => {
  const payload = await getPayloadCached();
  const image = await payload.create({
    collection: 'images',
    data: {
      alt: 'image',
      tenant,
    },
    filePath: 'src/seed/test-data/assets/sagw.png',
  });

  return image.id;
};

export const generateVideo = async (tenant: string): Promise<string> => {
  const payload = await getPayloadCached();
  const video = await payload.create({
    collection: 'videos',
    context: {
      skipGumletSync: true,
    },
    data: {
      tenant,
      title: 'video',
    },
    filePath: 'src/seed/test-data/assets/sagw.mp4',
  });

  return video.id;
};

export const regenerateI18nData = async (): Promise<void> => {
  const tenant = await getTenantId({
    isSagw: true,
    time: 0,
  });
  const payload = await getPayloadCached();
  const currentI18n = await payload.find({
    collection: 'i18nGlobals',
    where: {
      tenant: {
        equals: tenant,
      },
    },
  });

  if (currentI18n.docs.length > 0) {
    await payload.delete({
      collection: 'i18nGlobals',
      id: currentI18n.docs[0].id,
    });
  }

  await generateI18nData({
    tenant,
  });
};

export const regenerateFooterData = async (): Promise<void> => {
  const tenant = await getTenantId({
    isSagw: true,
    time: 0,
  });
  const payload = await getPayloadCached();
  const currentFooter = await payload.find({
    collection: 'footer',
    where: {
      tenant: {
        equals: tenant,
      },
    },
  });

  if (currentFooter.docs.length > 0) {
    await payload.delete({
      collection: 'footer',
      id: currentFooter.docs[0].id,
    });
  }

  await addPlaywrightFooterData({
    payload,
    tenant,
    tenantName: 'sagw',
  });
};

export const regenerateConsentData = async (): Promise<void> => {
  const tenant = await getTenantId({
    isSagw: true,
    time: 0,
  });
  const payload = await getPayloadCached();
  const currentConsent = await payload.find({
    collection: 'consent',
    where: {
      tenant: {
        equals: tenant,
      },
    },
  });

  if (currentConsent.docs.length > 0) {
    await payload.delete({
      collection: 'consent',
      id: currentConsent.docs[0].id,
    });
  }

  await generateConsentData({
    tenant,
  });
};

export const regenerateHeaderData = async (): Promise<void> => {
  const tenant = await getTenantId({
    isSagw: true,
    time: 0,
  });
  const payload = await getPayloadCached();
  const currentHeader = await payload.find({
    collection: 'header',
    where: {
      tenant: {
        equals: tenant,
      },
    },
  });

  if (currentHeader.docs.length > 0) {
    await payload.delete({
      collection: 'header',
      id: currentHeader.docs[0].id,
    });
  }

  const time = (new Date())
    .getTime();

  const detailPage = await generateDetailPage({
    tenant,
    title: `detail-${time}`,
  });

  const homePages = await payload.find({
    collection: 'homePage',
    depth: 0,
    limit: 1,
    where: {
      tenant: {
        equals: tenant,
      },
    },
  });

  await addPlaywrightHeaderData({
    detail1: detailPage.id,
    detail2: detailPage.id,
    detail3: detailPage.id,
    home: homePages.docs[0].id,
    payload,
    tenant,
  });
};

export const regenerateImpressumPage = async (): Promise<void> => {
  const tenant = await getTenantId({
    isSagw: true,
    time: 0,
  });
  const payload = await getPayloadCached();
  const currentImpressum = await payload.find({
    collection: 'impressumPage',
    where: {
      tenant: {
        equals: tenant,
      },
    },
  });

  if (currentImpressum.docs.length > 0) {
    await payload.delete({
      collection: 'impressumPage',
      id: currentImpressum.docs[0].id,
    });
  }

  await generateImpressumPage({
    tenant,
  });
};

export const regenerateDataPrivacyPage = async (): Promise<void> => {
  const tenant = await getTenantId({
    isSagw: true,
    time: 0,
  });
  const payload = await getPayloadCached();
  const currentDataPrivacy = await payload.find({
    collection: 'dataPrivacyPage',
    where: {
      tenant: {
        equals: tenant,
      },
    },
  });

  if (currentDataPrivacy.docs.length > 0) {
    await payload.delete({
      collection: 'dataPrivacyPage',
      id: currentDataPrivacy.docs[0].id,
    });
  }

  await generateDataPrivacyPage({
    tenant,
  });
};

export const regenerateErrorPage = async (): Promise<void> => {
  const tenant = await getTenantId({
    isSagw: true,
    time: 0,
  });
  const payload = await getPayloadCached();
  const currentErrorPage = await payload.find({
    collection: 'errorPage',
    where: {
      tenant: {
        equals: tenant,
      },
    },
  });

  if (currentErrorPage.docs.length > 0) {
    await payload.delete({
      collection: 'errorPage',
      id: currentErrorPage.docs[0].id,
    });
  }

  await addPlaywrightErrorPage({
    payload,
    tenant,
    tenantName: 'sagw',
  });
};

export const regenerateAllGenericData = async (): Promise<void> => {
  await regenerateI18nData();
  await regenerateFooterData();
  await regenerateConsentData();
  await regenerateHeaderData();
  await regenerateImpressumPage();
  await regenerateDataPrivacyPage();
  await regenerateErrorPage();
};
