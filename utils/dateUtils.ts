import { format } from 'date-fns';

const SQLITE_UTC_NO_TZ = /^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?$/;

function parseSqliteUtc(value: string): Date | null {
  const match = SQLITE_UTC_NO_TZ.exec(value.trim());
  if (!match) return null;

  const [, year, month, day, hour, minute, second, fraction] = match;
  const milliseconds = fraction ? Number(fraction.padEnd(3, '0').slice(0, 3)) : 0;
  const date = new Date(
    Date.UTC(
      Number(year),
      Number(month) - 1,
      Number(day),
      Number(hour),
      Number(minute),
      Number(second),
      milliseconds
    )
  );

  return Number.isNaN(date.getTime()) ? null : date;
}

export function parseStoredDate(value: string | Date): Date {
  if (value instanceof Date) return value;

  const trimmed = value.trim();
  const sqliteUtc = parseSqliteUtc(trimmed);
  if (sqliteUtc) return sqliteUtc;

  return new Date(trimmed);
}

export function toUtcIsoString(value: string | Date | null | undefined): string | undefined {
  if (value == null) return undefined;
  if (typeof value === 'string' && value.trim() === '') return undefined;

  const date = parseStoredDate(value);
  if (Number.isNaN(date.getTime())) return undefined;

  return date.toISOString();
}

export function formatDisplayDate(value: string | Date, pattern = 'dd MMM HH:mm'): string {
  return format(parseStoredDate(value), pattern);
}
