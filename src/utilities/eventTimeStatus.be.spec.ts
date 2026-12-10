import {
  expect,
  test,
} from '@playwright/test';
import {
  detectEventTimeStatus,
  getEventTimeStatus,
  getEventTimeStatusWhere,
} from '@/utilities/eventTimeStatus';

// All dates are built in local time, so the tests do not depend on the
// timezone they run in.
const now = new Date(2026, 5, 15, 10, 0, 0, 0);
const startOfToday = new Date(2026, 5, 15, 0, 0, 0, 0);
const endOfYesterday = new Date(2026, 5, 14, 23, 59, 59, 999);
const yesterdayNoon = new Date(2026, 5, 14, 12, 0, 0, 0);
const todayNoon = new Date(2026, 5, 15, 12, 0, 0, 0);
const tomorrowNoon = new Date(2026, 5, 16, 12, 0, 0, 0);
const lastWeekNoon = new Date(2026, 5, 8, 12, 0, 0, 0);

test.describe('getEventTimeStatus', () => {
  test('single day event', () => {
    expect(getEventTimeStatus({
      date: yesterdayNoon.toISOString(),
    }, now))
      .toBe('past');

    expect(getEventTimeStatus({
      date: tomorrowNoon.toISOString(),
    }, now))
      .toBe('upcoming');
  });

  test('an event stays upcoming for the whole day it takes place', () => {
    // later today
    expect(getEventTimeStatus({
      date: todayNoon.toISOString(),
    }, now))
      .toBe('upcoming');

    // earlier today
    expect(getEventTimeStatus({
      date: startOfToday.toISOString(),
    }, now))
      .toBe('upcoming');

    expect(getEventTimeStatus({
      date: endOfYesterday.toISOString(),
    }, now))
      .toBe('past');
  });

  test('multi-day event: the end date decides', () => {
    // started in the past, still running
    expect(getEventTimeStatus({
      date: lastWeekNoon.toISOString(),
      dateEnd: tomorrowNoon.toISOString(),
      multipleDays: true,
    }, now))
      .toBe('upcoming');

    // last day is today
    expect(getEventTimeStatus({
      date: lastWeekNoon.toISOString(),
      dateEnd: todayNoon.toISOString(),
      multipleDays: true,
    }, now))
      .toBe('upcoming');

    // ended
    expect(getEventTimeStatus({
      date: lastWeekNoon.toISOString(),
      dateEnd: yesterdayNoon.toISOString(),
      multipleDays: true,
    }, now))
      .toBe('past');
  });

  test('ignores a left-over end date if the event is not multi-day', () => {
    expect(getEventTimeStatus({
      date: tomorrowNoon.toISOString(),
      dateEnd: lastWeekNoon.toISOString(),
      multipleDays: false,
    }, now))
      .toBe('upcoming');

    expect(getEventTimeStatus({
      date: yesterdayNoon.toISOString(),
      dateEnd: tomorrowNoon.toISOString(),
      multipleDays: false,
    }, now))
      .toBe('past');
  });

  test('is undefined without a usable last day', () => {
    expect(getEventTimeStatus(undefined, now))
      .toBeUndefined();

    expect(getEventTimeStatus({}, now))
      .toBeUndefined();

    expect(getEventTimeStatus({
      date: 'not a date',
    }, now))
      .toBeUndefined();

    // multi-day without end date
    expect(getEventTimeStatus({
      date: yesterdayNoon.toISOString(),
      multipleDays: true,
    }, now))
      .toBeUndefined();
  });
});

test.describe('getEventTimeStatusWhere', () => {
  test('past', () => {
    expect(getEventTimeStatusWhere('past', now))
      .toEqual({
        or: [
          {
            and: [
              {
                'eventDetails.multipleDays': {
                  /* eslint-disable @typescript-eslint/naming-convention */
                  not_equals: true,
                  /* eslint-enable @typescript-eslint/naming-convention */
                },
              },
              {
                'eventDetails.date': {
                  /* eslint-disable @typescript-eslint/naming-convention */
                  less_than: startOfToday.toISOString(),
                  /* eslint-enable @typescript-eslint/naming-convention */
                },
              },
            ],
          },
          {
            and: [
              {
                'eventDetails.multipleDays': {
                  equals: true,
                },
              },
              {
                'eventDetails.dateEnd': {
                  /* eslint-disable @typescript-eslint/naming-convention */
                  less_than: startOfToday.toISOString(),
                  /* eslint-enable @typescript-eslint/naming-convention */
                },
              },
            ],
          },
        ],
      });
  });

  test('upcoming', () => {
    expect(getEventTimeStatusWhere('upcoming', now))
      .toEqual({
        or: [
          {
            and: [
              {
                'eventDetails.multipleDays': {
                  /* eslint-disable @typescript-eslint/naming-convention */
                  not_equals: true,
                  /* eslint-enable @typescript-eslint/naming-convention */
                },
              },
              {
                'eventDetails.date': {
                  /* eslint-disable @typescript-eslint/naming-convention */
                  greater_than_equal: startOfToday.toISOString(),
                  /* eslint-enable @typescript-eslint/naming-convention */
                },
              },
            ],
          },
          {
            and: [
              {
                'eventDetails.multipleDays': {
                  equals: true,
                },
              },
              {
                'eventDetails.dateEnd': {
                  /* eslint-disable @typescript-eslint/naming-convention */
                  greater_than_equal: startOfToday.toISOString(),
                  /* eslint-enable @typescript-eslint/naming-convention */
                },
              },
            ],
          },
        ],
      });
  });
});

test.describe('detectEventTimeStatus', () => {
  test('recognises its own queries', () => {
    expect(detectEventTimeStatus(getEventTimeStatusWhere('past', now)))
      .toBe('past');

    expect(detectEventTimeStatus(getEventTimeStatusWhere('upcoming', now)))
      .toBe('upcoming');
  });

  test('recognises a query that was read back from the URL (string values)', () => {
    expect(detectEventTimeStatus({
      or: [
        {
          and: [
            {
              'eventDetails.multipleDays': {
                /* eslint-disable @typescript-eslint/naming-convention */
                not_equals: 'true',
                /* eslint-enable @typescript-eslint/naming-convention */
              },
            },
            {
              'eventDetails.date': {
                /* eslint-disable @typescript-eslint/naming-convention */
                less_than: '2026-06-14T22:00:00.000Z',
                /* eslint-enable @typescript-eslint/naming-convention */
              },
            },
          ],
        },
      ],
    }))
      .toBe('past');
  });

  test('ignores other queries', () => {
    expect(detectEventTimeStatus(undefined))
      .toBeUndefined();

    expect(detectEventTimeStatus({}))
      .toBeUndefined();

    // a date filter set by hand
    expect(detectEventTimeStatus({
      or: [
        {
          and: [
            {
              'eventDetails.date': {
                /* eslint-disable @typescript-eslint/naming-convention */
                less_than: '2026-06-14T22:00:00.000Z',
                /* eslint-enable @typescript-eslint/naming-convention */
              },
            },
          ],
        },
      ],
    }))
      .toBeUndefined();

    expect(detectEventTimeStatus({
      slug: {
        equals: 'some-slug',
      },
    }))
      .toBeUndefined();
  });
});
