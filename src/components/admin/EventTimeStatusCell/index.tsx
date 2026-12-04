import { Pill } from '@payloadcms/ui';
import type { I18nClient } from '@payloadcms/translations';
import type { DefaultServerCellComponentProps } from 'payload';
import React from 'react';
import type {
  AdminTranslationsKeys, AdminTranslationsObject,
} from '@/i18n/adminTranslations';
import { getEventTimeStatus } from '@/utilities/eventTimeStatus';

type InterfaceEventTimeStatusCellProps = {
  i18n: I18nClient<AdminTranslationsObject, AdminTranslationsKeys>;
} & Omit<DefaultServerCellComponentProps, 'i18n'>;

// List view cell showing whether an event is past or upcoming. The value is
// calculated from the event dates on every render: it is display-only and
// not stored, so it can not go stale. Filtering is done by the quick filters
// above the list (EventTimeFilter).
export const EventTimeStatusCell = ({
  i18n,
  rowData,
}: InterfaceEventTimeStatusCellProps): React.JSX.Element | null => {
  const status = getEventTimeStatus(rowData?.eventDetails);

  if (!status) {
    return null;
  }

  return (
    <Pill
      pillStyle={status === 'past'
        ? 'light-gray'
        : 'success'}
      size='small'
    >
      {i18n.t(status === 'past'
        ? 'custom:eventTimeStatusPast'
        : 'custom:eventTimeStatusUpcoming')}
    </Pill>
  );
};

export default EventTimeStatusCell;
