import type { Where } from 'payload';

// One definition of "past" for events. It is shared by the frontend (events
// overview and teasers drop past events) and the admin (list filter and
// status column), so the two can never disagree.
//
// An event is past once its last day is over. The last day is the end date
// for multi-day events, the event date otherwise.

export type EventTimeStatus = 'past' | 'upcoming';

interface InterfaceEventDates {
  date?: string | null;
  dateEnd?: string | null;
  multipleDays?: boolean | null;
}

const fieldDate = 'eventDetails.date';
const fieldDateEnd = 'eventDetails.dateEnd';
const fieldMultipleDays = 'eventDetails.multipleDays';

const getStartOfToday = (now: Date): Date => {
  const startOfToday = new Date(now);

  startOfToday.setHours(0, 0, 0, 0);

  return startOfToday;
};

const getLastDay = (eventDetails?: InterfaceEventDates | null): Date | undefined => {
  if (!eventDetails) {
    return undefined;
  }

  const lastDayString = eventDetails.multipleDays
    ? eventDetails.dateEnd
    : eventDetails.date;

  if (!lastDayString) {
    return undefined;
  }

  const lastDay = new Date(lastDayString);

  if (Number.isNaN(lastDay.getTime())) {
    return undefined;
  }

  return lastDay;
};

// Returns undefined if the event has no usable last day: no date, or a
// multi-day event without an end date. That only happens on unfinished
// drafts (both are required to publish). Such an event is neither past nor
// upcoming.
export const getEventTimeStatus = (
  eventDetails?: InterfaceEventDates | null,
  now: Date = new Date(),
): EventTimeStatus | undefined => {
  const lastDay = getLastDay(eventDetails);

  if (!lastDay) {
    return undefined;
  }

  return lastDay < getStartOfToday(now)
    ? 'past'
    : 'upcoming';
};

// The same rule as getEventTimeStatus, expressed as a query. It is kept in
// the "or of ands" shape that the admin list filter UI can display and edit.
//
// Do not add conditions with a `false` value (e.g. `exists: false`): the
// admin list UI drops them when it rewrites the query in the URL, which
// silently widens the filter.
export const getEventTimeStatusWhere = (
  status: EventTimeStatus,
  now: Date = new Date(),
): Where => {
  const threshold = getStartOfToday(now)
    .toISOString();
  const comparison = status === 'past'
    ? {
      /* eslint-disable @typescript-eslint/naming-convention */
      less_than: threshold,
      /* eslint-enable @typescript-eslint/naming-convention */
    }
    : {
      /* eslint-disable @typescript-eslint/naming-convention */
      greater_than_equal: threshold,
      /* eslint-enable @typescript-eslint/naming-convention */
    };

  return {
    or: [
      // single day: the event date decides
      {
        and: [
          {
            [fieldMultipleDays]: {
              /* eslint-disable @typescript-eslint/naming-convention */
              not_equals: true,
              /* eslint-enable @typescript-eslint/naming-convention */
            },
          },
          {
            [fieldDate]: comparison,
          },
        ],
      },

      // multiple days: the end date decides
      {
        and: [
          {
            [fieldMultipleDays]: {
              equals: true,
            },
          },
          {
            [fieldDateEnd]: comparison,
          },
        ],
      },
    ],
  };
};

// Recognises a query produced by getEventTimeStatusWhere, so the admin can
// highlight the active quick filter. The query may come back from the URL,
// where all values are strings, so only the shape is inspected.
export const detectEventTimeStatus = (where?: Where | null): EventTimeStatus | undefined => {
  const groups = where?.or;

  if (!Array.isArray(groups)) {
    return undefined;
  }

  for (const group of groups) {
    const conditions = Array.isArray(group?.and)
      ? group.and
      : [];
    const hasMultipleDaysCondition = conditions.some((condition) => fieldMultipleDays in condition);
    const dateCondition = conditions.find((condition) => fieldDate in condition)?.[fieldDate];

    if (hasMultipleDaysCondition && typeof dateCondition === 'object' && dateCondition !== null) {
      if ('less_than' in dateCondition) {
        return 'past';
      }

      if ('greater_than_equal' in dateCondition) {
        return 'upcoming';
      }
    }
  }

  return undefined;
};
