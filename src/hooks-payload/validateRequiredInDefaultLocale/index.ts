/*
Validation for a localized relationship which only has to be set in the
default locale.

Payload falls back to the default locale when a localized field is empty
in another locale (`fallback: true` in src/i18n/payloadConfig.ts). The
admin edit view does not apply this fallback: in a non-default locale the
field is shown empty. With a plain `required: true`, authors would have
to fill in the field in every locale before they can publish.

With this validation, the field is required in the default locale and
optional in all other locales. Do not set `required: true` on the field
itself.
*/

import type { RelationshipFieldSingleValidation } from 'payload';
import { relationship } from 'payload/shared';

export const validateRelationshipRequiredInDefaultLocale: RelationshipFieldSingleValidation = (value, options) => {
  const {
    localization,
  } = options.req.payload.config;

  const isDefaultLocale = !localization || !options.req.locale || options.req.locale === localization.defaultLocale;

  return relationship(value, {
    ...options,
    required: isDefaultLocale,
  });
};
