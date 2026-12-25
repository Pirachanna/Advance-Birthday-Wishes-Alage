/**
 * Preserved exact target date & time: 3 February 2027, 12:00 AM IST (UTC+05:30).
 */
export const TARGET_TIME = Date.parse('2027-02-02T18:30:00Z');

export const MS_SECOND = 1000;
export const MS_MINUTE = 60 * MS_SECOND;
export const MS_HOUR = 60 * MS_MINUTE;
export const MS_DAY = 24 * MS_HOUR;
export const MS_YEAR = 365 * MS_DAY;

export interface CountdownUnits {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export interface RingFractions {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

/**
 * Computes remaining milliseconds clamped at zero.
 */
export function getRemainingMs(nowMs: number = Date.now(), targetMs: number = TARGET_TIME): number {
  return Math.max(0, targetMs - nowMs);
}

/**
 * Breaks remaining milliseconds into exact days, hours, minutes, and seconds.
 */
export function computeCountdownUnits(remainingMs: number): CountdownUnits {
  const safeMs = Math.max(0, remainingMs);
  const totalSeconds = Math.floor(safeMs / MS_SECOND);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

/**
 * Computes smooth remaining progress fractions (0..1) for all four countdown dials.
 */
export function computeRingFractions(remainingMs: number): RingFractions {
  if (remainingMs <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    days: Math.min(1, remainingMs / MS_YEAR),
    hours: (remainingMs % MS_DAY) / MS_DAY,
    minutes: (remainingMs % MS_HOUR) / MS_HOUR,
    seconds: (remainingMs % MS_MINUTE) / MS_MINUTE,
  };
}
