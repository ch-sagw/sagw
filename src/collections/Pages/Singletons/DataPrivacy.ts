import { CollectionConfig } from 'payload';
import { fieldsTabMeta } from '@/field-templates/meta';
import { fieldsHero } from '@/field-templates/hero';
import { fieldLinkablePage } from '@/field-templates/linkablePage';
import {
  fieldAdminTitleDefaultValue, fieldAdminTitleFieldName,
} from '@/field-templates/adminTitle';
import {
  blocks, BlockSlug,
} from '@/blocks';
import { versions } from '@/field-templates/versions';
import { lockDocuments } from '@/field-templates/lockDocuments';
import { pageAccess } from '@/access/pages';
import { hookPreventBlockStructureChangesForTranslators } from '@/hooks-payload/preventBlockStructureChangesForTranslators';
import { allBlocksButTranslator } from '@/access/blocks';
import { hookPreventBulkPublishForTranslators } from '@/hooks-payload/preventBulkPublishForTranslators';
import { hookSingletonSlug } from '@/hooks-payload/singletonSlug';
import { pagePreviewEditComponents } from '@/field-templates/pagePreviewEditComponents';
import { preview as resolvePreviewUrl } from '@/utilities/previewUrl';
import {
  hookInvalidateTenantCache, hookInvalidateTenantCacheOnDelete,
} from '@/hooks-payload/invalidateTenantCache';

const contentBlocks: BlockSlug[] = ['textBlock'];

const pageCollectionSlug = 'dataPrivacyPage';

export const DataPrivacyPage: CollectionConfig = {
  access: pageAccess,
  admin: {
    components: {
      edit: pagePreviewEditComponents,
    },
    group: 'Pages',
    hideAPIURL: process.env.ENV === 'prod',
    preview: (
      doc,
      options,
    ) => resolvePreviewUrl(doc, {
      ...options,
      collection: pageCollectionSlug,
      draft: true,
    }),
    useAsTitle: fieldAdminTitleFieldName,
  },
  fields: [
    {
      admin: {
        hidden: true,
        readOnly: true,
      },
      localized: true,
      name: 'slug',
      required: false,
      type: 'text',
    },
    fieldLinkablePage,
    fieldAdminTitleDefaultValue('Data Privacy'),
    {
      tabs: [

        // Content Tab
        {
          fields: [
            fieldsHero(),

            // Content Blocks
            {
              blocks: blocks(contentBlocks),
              filterOptions: ({
                req,
              }): BlockSlug[] => allBlocksButTranslator({
                allBlocks: contentBlocks,
                req,
              }),
              label: 'Content',
              name: 'content',
              type: 'blocks',
            },
          ],
          label: 'Content',
        },

        // Meta Tab
        fieldsTabMeta,
      ],
      type: 'tabs',
    },
  ],
  hooks: {
    afterChange: [hookInvalidateTenantCache],
    afterDelete: [hookInvalidateTenantCacheOnDelete],
    beforeChange: [hookPreventBulkPublishForTranslators],
    beforeRead: [hookSingletonSlug('dataPrivacy')],
    beforeValidate: [hookPreventBlockStructureChangesForTranslators()],
  },
  labels: {
    plural: 'Data Privacy',
    singular: 'Data Privacy',
  },
  lockDocuments,
  slug: pageCollectionSlug,
  versions,
};
