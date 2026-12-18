import { format } from 'date-fns';
import { formatDisplayDate, parseStoredDate, toUtcIsoString } from '~/utils/dateUtils';

describe('dateUtils', () => {
  describe('parseStoredDate', () => {
    it('interprets SQLite CURRENT_TIMESTAMP (UTC without timezone) as UTC', () => {
      const date = parseStoredDate('2026-12-14 22:28:00');

      expect(date.toISOString()).toBe('2026-12-14T22:28:00.000Z');
    });

    it('parses ISO UTC strings', () => {
      const date = parseStoredDate('2026-12-14T22:28:00.000Z');

      expect(date.toISOString()).toBe('2026-12-14T22:28:00.000Z');
    });

    it('parses legacy Date.toString() values', () => {
      const legacy = new Date('2026-12-14T22:28:00.000Z').toString();
      const date = parseStoredDate(legacy);

      expect(date.toISOString()).toBe('2026-12-14T22:28:00.000Z');
    });

    it('accepts Date instances', () => {
      const value = new Date('2026-12-14T22:28:00.000Z');

      expect(parseStoredDate(value).toISOString()).toBe('2026-12-14T22:28:00.000Z');
    });
  });

  describe('toUtcIsoString', () => {
    it('returns an ISO UTC string for a Date', () => {
      expect(toUtcIsoString(new Date('2026-12-14T22:28:00.000Z'))).toBe('2026-12-14T22:28:00.000Z');
    });

    it('normalizes SQLite UTC timestamps to ISO UTC', () => {
      expect(toUtcIsoString('2026-12-14 22:28:00')).toBe('2026-12-14T22:28:00.000Z');
    });

    it('returns undefined for nullish values', () => {
      expect(toUtcIsoString(undefined)).toBeUndefined();
      expect(toUtcIsoString(null)).toBeUndefined();
    });
  });

  describe('formatDisplayDate', () => {
    it('formats a stored UTC timestamp in local device time', () => {
      const value = '2026-12-14 22:28:00';
      const expected = format(new Date('2026-12-14T22:28:00.000Z'), 'dd MMM HH:mm');

      expect(formatDisplayDate(value)).toBe(expected);
    });

    it('formats Date values in local device time', () => {
      const value = new Date('2026-12-14T22:28:00.000Z');
      const expected = format(value, 'dd MMM HH:mm');

      expect(formatDisplayDate(value)).toBe(expected);
    });

    it('supports custom patterns', () => {
      const value = '2026-12-14T22:28:00.000Z';
      const expected = format(new Date(value), 'dd MMM');

      expect(formatDisplayDate(value, 'dd MMM')).toBe(expected);
    });
  });
});
