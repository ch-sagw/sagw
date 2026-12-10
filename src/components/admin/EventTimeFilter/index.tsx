'use client';

import {
  useListQuery,
  useTranslation,
} from '@payloadcms/ui';
import React from 'react';
import type {
  AdminTranslationsKeys, AdminTranslationsObject,
} from '@/i18n/adminTranslations';
import {
  detectEventTimeStatus,
  type EventTimeStatus,
  getEventTimeStatusWhere,
} from '@/utilities/eventTimeStatus';
import '@/components/admin/EventTimeFilter/styles.scss';

export const eventTimeFilterId = 'event-time-filter';

type FilterOption = EventTimeStatus | 'all';

const options: {
  labelKey: AdminTranslationsKeys;
  value: FilterOption;
}[] = [
  {
    labelKey: 'custom:eventTimeFilterAll',
    value: 'all',
  },
  {
    labelKey: 'custom:eventTimeFilterUpcoming',
    value: 'upcoming',
  },
  {
    labelKey: 'custom:eventTimeFilterPast',
    value: 'past',
  },
];

// Quick filters above the events list. "Upcoming" and "Past" set a regular
// list filter on the event dates, calculated at the moment of the click, so
// the result is always based on today's date and nothing has to be stored
// on the events.
export const EventTimeFilter: React.FunctionComponent = () => {
  const {
    query,
    refineListData,
  } = useListQuery();

  const {
    t,
  } = useTranslation<AdminTranslationsObject, AdminTranslationsKeys>();

  const activeStatus = detectEventTimeStatus(query?.where);
  const activeOption: FilterOption = activeStatus ?? 'all';

  const handleClick = async (option: FilterOption): Promise<void> => {
    if (option !== 'all') {
      await refineListData({
        where: getEventTimeStatusWhere(option),
      });

      return;
    }

    // "All" only removes our own filter. Filters the author has set by hand
    // are left alone.
    if (activeStatus) {
      await refineListData({
        where: undefined,
      });
    }
  };

  return (
    <div
      aria-label={t('custom:eventTimeFilterLabel')}
      className='event-time-filter'
      id={eventTimeFilterId}
      role='group'
    >
      <span className='event-time-filter__label'>{t('custom:eventTimeFilterLabel')}</span>
      {options.map((option) => (
        <button
          aria-pressed={activeOption === option.value}
          className='event-time-filter__button'
          id={`${eventTimeFilterId}-${option.value}`}
          key={option.value}
          onClick={() => {
            handleClick(option.value)
              .catch(() => undefined);
          }}
          type='button'
        >
          {t(option.labelKey)}
        </button>
      ))}
    </div>
  );
};

export default EventTimeFilter;
