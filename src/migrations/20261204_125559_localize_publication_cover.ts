import type {
  MigrateDownArgs,
  MigrateUpArgs,
} from '@payloadcms/db-mongodb';
import {
  unwrapFieldValueFromLocales,
  wrapFieldValueInLocale,
} from '@/utilities/localizeFieldInDb';

// `overviewPageProps.image` of publication detail pages became a localized
// field (one cover per language). Existing documents store a bare image id,
// which payload can not read through a localized field.
//
// up:   image: <id>              ->  image: { de: <id> }
// down: image: { de: <id>, .. }  ->  image: <id>   (covers of the other
//                                                   languages are lost)
//
// The image moves to the default locale. All other locales fall back to it
// (`fallback: true` in src/i18n/payloadConfig.ts), so nothing changes for
// visitors and authors do not have to touch existing publications.
//
// The versions collection has to be migrated as well: the admin edit view
// reads the latest version, and restoring an old version would otherwise
// bring back the old shape.

const collectionSlug = 'publicationDetailPage';
const fieldPath = 'overviewPageProps.image';
const versionFieldPath = `version.${fieldPath}`;

const getLocaleCodes = (payload: MigrateUpArgs['payload']): { defaultLocale: string; localeCodes: string[] } => {
  const {
    localization,
  } = payload.config;

  if (!localization) {
    throw new Error('Localization is not configured.');
  }

  const {
    defaultLocale,
  } = localization;

  return {
    defaultLocale,

    // default locale first, so it wins when unwrapping
    localeCodes: [
      defaultLocale,
      ...localization.localeCodes.filter((localeCode) => localeCode !== defaultLocale),
    ],
  };
};

export const up = async ({
  payload,
  session,
}: MigrateUpArgs): Promise<void> => {
  const {
    defaultLocale,
  } = getLocaleCodes(payload);

  const documents = await wrapFieldValueInLocale({
    collection: payload.db.collections[collectionSlug].collection,
    locale: defaultLocale,
    path: fieldPath,
    session,
  });

  const versions = await wrapFieldValueInLocale({
    collection: payload.db.versions[collectionSlug].collection,
    locale: defaultLocale,
    path: versionFieldPath,
    session,
  });

  payload.logger.info(`Localized publication covers: ${documents} documents, ${versions} versions.`);
};

export const down = async ({
  payload,
  session,
}: MigrateDownArgs): Promise<void> => {
  const {
    localeCodes,
  } = getLocaleCodes(payload);

  const documents = await unwrapFieldValueFromLocales({
    collection: payload.db.collections[collectionSlug].collection,
    localeCodes,
    path: fieldPath,
    session,
  });

  const versions = await unwrapFieldValueFromLocales({
    collection: payload.db.versions[collectionSlug].collection,
    localeCodes,
    path: versionFieldPath,
    session,
  });

  payload.logger.info(`Un-localized publication covers: ${documents} documents, ${versions} versions.`);
};
