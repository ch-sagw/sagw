import type { MigrateUpArgs } from '@payloadcms/db-mongodb';
import type { Payload } from 'payload';

// ########################################################################
// Helpers for migrations which change a field from non-localized to
// localized (and back).
//
// MongoDB stores a non-localized value as is:
//   image: <id>
// and a localized value as an object keyed by locale code:
//   image: { de: <id>, fr: <id> }
//
// Payload can not read the first shape through a localized field, so
// existing documents have to be rewritten once. These helpers do that
// directly on the MongoDB collection: no payload hooks or validation
// run, and `updatedAt` is not touched.
//
// Both helpers are safe to run multiple times: they only touch documents
// which are still in the "other" shape.
// ########################################################################

type RawCollection = Payload['db']['collections'][string]['collection'];

interface InterfaceBaseArgs {
  collection: RawCollection;

  // Dot-notation path of the field in the raw document, e.g.
  // `overviewPageProps.image` (or `version.overviewPageProps.image` for a
  // versions collection).
  path: string;

  // Restricts the documents to rewrite. Defaults to all documents.
  filter?: Record<string, unknown>;
  session?: MigrateUpArgs['session'];
}

interface InterfaceWrapArgs extends InterfaceBaseArgs {
  locale: string;
}

interface InterfaceUnwrapArgs extends InterfaceBaseArgs {

  // The first locale which holds a value wins. Put the default locale
  // first.
  localeCodes: string[];
}

// <value> -> { [locale]: <value> }
// Only bare ids are wrapped. Values which already are an object (i.e.
// already localized) and empty values are left alone.
export const wrapFieldValueInLocale = async ({
  collection,
  filter = {},
  locale,
  path,
  session,
}: InterfaceWrapArgs): Promise<number> => {
  const result = await collection.updateMany(
    {
      ...filter,
      [path]: {
        $type: [
          'objectId',
          'string',
        ],
      },
    },
    [
      {
        $set: {
          [path]: {
            [locale]: `$${path}`,
          },
        },
      },
    ],
    {
      session,
    },
  );

  return result.modifiedCount;
};

// { de: <value>, fr: <value> } -> <value>
// Lossy: only the value of the first locale which has one is kept.
export const unwrapFieldValueFromLocales = async ({
  collection,
  filter = {},
  localeCodes,
  path,
  session,
}: InterfaceUnwrapArgs): Promise<number> => {
  const firstValue = localeCodes.reduceRight<unknown>((fallback, localeCode) => ({
    $ifNull: [
      `$${path}.${localeCode}`,
      fallback,
    ],
  }), null);

  const result = await collection.updateMany(
    {
      ...filter,
      [path]: {
        $type: 'object',
      },
    },
    [
      {
        $set: {
          [path]: firstValue,
        },
      },
    ],
    {
      session,
    },
  );

  return result.modifiedCount;
};
