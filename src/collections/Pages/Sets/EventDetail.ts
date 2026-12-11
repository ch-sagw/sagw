import {
  CollectionConfig, Field,
} from 'payload';
import { fieldsTabMeta } from '@/field-templates/meta';
import { fieldAdminTitleFieldName } from '@/field-templates/adminTitle';
import {
  blocks, BlockSlug,
} from '@/blocks';
import { fieldsLinkExternal } from '@/field-templates/links';
import { versions } from '@/field-templates/versions';
import { lockDocuments } from '@/field-templates/lockDocuments';
import {
  rte1, rte2,
} from '@/field-templates/rte';
import { excludeBlocksFilterSingle } from '@/utilities/blockFilters';
import { validateUniqueBlocksSingle } from '@/hooks-payload/validateUniqueBlocks';
import { genericPageHooks } from '@/hooks-payload/genericPageHooks';
import { genericPageFields } from '@/field-templates/genericPageFields';
import { pageAccess } from '@/access/pages';
import { allBlocksButTranslator } from '@/access/blocks';
import { fieldAccessNonLocalizableField } from '@/access/fields/localizedFields';
import { pagePreviewEditComponents } from '@/field-templates/pagePreviewEditComponents';
import { preview as resolvePreviewUrl } from '@/utilities/previewUrl';

const contentBlocks: BlockSlug[] = [
  'textBlock',
  'ctaLinkBlock',
  'downloadsBlock',
  'imageBlock',
  'formBlock',
  'notificationBlock',
];

type ContentBlock = typeof contentBlocks[number];

const uniqueBlocks: ContentBlock[] = ['downloadsBlock'];

const fieldsForDetailPage: Field[] = [
  {
    admin: {
      condition: (_, siblingsData) => siblingsData.showDetailPage === 'true',
    },
    fields: [
      {
        blocks: blocks(contentBlocks),
        filterOptions: ({
          siblingData, req,
        }): BlockSlug[] => {
          const onlyOnceBlockFilter = excludeBlocksFilterSingle({
            allBlockTypes: contentBlocks,
            onlyAllowedOnceBlockTypes: uniqueBlocks,
          })({
            siblingData,
          });

          return allBlocksButTranslator({
            allBlocks: onlyOnceBlockFilter,
            req,
          });
        },
        label: 'Content',
        name: 'content',
        type: 'blocks',
        validate: validateUniqueBlocksSingle({
          onlyAllowedOnceBlockTypes: uniqueBlocks,
        }),
      },
    ],
    label: '',
    name: 'blocks',
    type: 'group',
  },
];

const fieldsForNoDetailPage: Field[] = [
  {
    admin: {
      condition: (_, siblingsData) => siblingsData.showDetailPage === 'false',
    },
    fields: fieldsLinkExternal({
      hideLinkText: true,
    }),
    name: 'link',
    type: 'group',
  },
];

const pageCollectionSlug = 'eventDetailPage';
const eventTimeStatusFieldName = 'eventTimeStatus';

export const EventDetailPage: CollectionConfig = {
  access: pageAccess,
  admin: {
    components: {
      // quick filters: all / upcoming / past
      beforeListTable: ['@/components/admin/EventTimeFilter'],
      edit: pagePreviewEditComponents,
    },
    defaultColumns: [
      'adminTitle',
      'slug',
      'eventDetails.date',
      eventTimeStatusFieldName,
      'updatedAt',
      '_status',
    ],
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
    ...genericPageFields(),

    // List view column only: shows if the event is past or upcoming. It is
    // calculated from the event dates when the list is rendered and holds
    // no data. There is no Field component, so nothing shows in the edit
    // view.
    {
      admin: {
        components: {
          Cell: '@/components/admin/EventTimeStatusCell',
        },
        disableBulkEdit: true,
      },
      label: {
        de: 'Vergangen / kommend',
        en: 'Past / upcoming',
        fr: 'Passé / à venir',
      },
      name: eventTimeStatusFieldName,
      type: 'ui',
    },
    {
      tabs: [

        // Content Tab
        {
          fields: [
            {
              fields: [
                rte2({
                  name: 'title',
                }),
                {
                  admin: {
                    width: '50%',
                  },
                  fields: [
                    {
                      access: fieldAccessNonLocalizableField,
                      name: 'date',
                      required: true,
                      type: 'date',
                    },
                    {
                      access: fieldAccessNonLocalizableField,
                      admin: {
                        date: {
                          displayFormat: 'HH:mm',
                          pickerAppearance: 'timeOnly',
                          timeFormat: 'HH:mm',
                          timeIntervals: 5,
                        },
                      },
                      name: 'time',
                      required: false,
                      type: 'date',
                    },
                  ],
                  type: 'row',
                },
                rte1({
                  name: 'location',
                  notRequired: true,
                }),
                rte1({
                  name: 'language',
                  notRequired: true,
                }),
                {
                  admin: {
                    width: '50%',
                  },
                  fields: [
                    {
                      access: fieldAccessNonLocalizableField,
                      admin: {
                        description: 'Choose the event format: workshop, talk, panel etc.',
                      },
                      name: 'category',
                      relationTo: 'eventCategory',
                      type: 'relationship',
                    },
                    {
                      access: fieldAccessNonLocalizableField,
                      admin: {
                        description: 'If the event belongs to a project, add the project.',
                      },
                      name: 'project',
                      relationTo: 'projects',
                      required: false,
                      type: 'relationship',
                    },
                  ],
                  type: 'row',
                },
                {
                  access: fieldAccessNonLocalizableField,
                  defaultValue: false,
                  name: 'multipleDays',
                  type: 'checkbox',
                },
                {
                  access: fieldAccessNonLocalizableField,
                  admin: {
                    condition: (_, siblingData) => siblingData.multipleDays,
                  },
                  name: 'dateEnd',
                  required: true,
                  type: 'date',
                },
              ],
              name: 'eventDetails',
              type: 'group',
            },
            {
              access: fieldAccessNonLocalizableField,
              defaultValue: 'false',
              label: 'Do you want to have a detail page for this event or should the event link to an external page?',
              name: 'showDetailPage',
              options: [
                {
                  label: 'Show Detail page',
                  value: 'true',
                },
                {
                  label: 'Link to an external page',
                  value: 'false',
                },

              ],
              type: 'radio',
            },
            ...fieldsForDetailPage,
            ...fieldsForNoDetailPage,
          ],
          label: 'Content',
        },

        // Meta Tab
        fieldsTabMeta,
      ],
      type: 'tabs',
    },
  ],
  hooks: genericPageHooks({
    afterChange: [],
  }),
  labels: {
    plural: 'Event Detail Pages',
    singular: 'Event Detail Detail',
  },
  lockDocuments,
  slug: pageCollectionSlug,
  versions,
};
