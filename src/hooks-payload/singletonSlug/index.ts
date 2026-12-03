import type { CollectionBeforeReadHook } from 'payload';
import type { Config } from '@/payload-types';

type SingletonSlugKey = 'dataPrivacy' | 'impressum';

// we can not use getTranslations... It works in Admin-Ui since
// rendered on the server. But in playwright, context strangely switches
// to client, which makes getTranslations throw an error.
const getSingletonSlugs = async (key: SingletonSlugKey): Promise<Record<Config['locale'], string>> => {
  const translationRawFileDe = (await import('../../i18n/messages/de.json', {
    with: {
      type: 'json',
    },
  })).default;
  const translationRawFileEn = (await import('../../i18n/messages/en.json', {
    with: {
      type: 'json',
    },
  })).default;
  const translationRawFileFr = (await import('../../i18n/messages/fr.json', {
    with: {
      type: 'json',
    },
  })).default;
  const translationRawFileIt = (await import('../../i18n/messages/it.json', {
    with: {
      type: 'json',
    },
  })).default;

  return {
    de: translationRawFileDe.slugs[key] || key,
    en: translationRawFileEn.slugs[key] || key,
    fr: translationRawFileFr.slugs[key] || key,
    it: translationRawFileIt.slugs[key] || key,
  };
};

// The slug of the data-privacy and impressum singletons is not editable,
// it comes from the i18n messages. We set it for all locales before payload
// processes the fields, so payload itself returns the slug of the requested
// locale (or all of them for `locale: 'all'`).
//
// Do not derive the slug from req.locale in an afterRead hook: while
// populating relationships of localized fields (e.g. internal links in rich
// text), payload overwrites req.locale with the locale it is populating.
// An afterRead hook then sees that locale instead of the requested one.
export const hookSingletonSlug = (key: SingletonSlugKey): CollectionBeforeReadHook => async ({
  doc,
}) => {
  if (!doc) {
    return doc;
  }

  return {
    ...doc,
    slug: await getSingletonSlugs(key),
  };
};
