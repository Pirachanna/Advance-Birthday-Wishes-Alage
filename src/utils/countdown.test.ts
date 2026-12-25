import test from 'node:test';
import assert from 'node:assert/strict';
import {
  TARGET_TIME,
  MS_DAY,
  MS_HOUR,
  MS_MINUTE,
  MS_SECOND,
  computeCountdownUnits,
  computeRingFractions,
  getRemainingMs,
} from './countdown';

test('TARGET_TIME matches exact 3 February 2027 12:00 AM IST timestamp', () => {
  assert.equal(TARGET_TIME, Date.parse('2027-02-02T18:30:00Z'));
});

test('getRemainingMs clamps past dates cleanly at zero', () => {
  assert.equal(getRemainingMs(TARGET_TIME + 5000), 0);
  assert.equal(getRemainingMs(TARGET_TIME), 0);
  assert.equal(getRemainingMs(TARGET_TIME - 1500), 1500);
});

test('computeCountdownUnits calculates days, hours, minutes, and seconds accurately', () => {
  const delta = 12 * MS_DAY + 7 * MS_HOUR + 43 * MS_MINUTE + 19 * MS_SECOND + 650;
  assert.deepEqual(computeCountdownUnits(delta), {
    days: 12,
    hours: 7,
    minutes: 43,
    seconds: 19,
  });
  assert.deepEqual(computeCountdownUnits(0), {
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
});

test('computeRingFractions returns normalized 0..1 values', () => {
  const fractions = computeRingFractions(30 * MS_SECOND);
  assert.equal(fractions.seconds, 0.5);
  assert.ok(fractions.days > 0 && fractions.days < 1);
  assert.deepEqual(computeRingFractions(0), {
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
});
