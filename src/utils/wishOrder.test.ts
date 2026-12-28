import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildShuffledWishes,
  FIRST_FIXED_WISH,
  LAST_FIXED_WISHES,
  MIDDLE_WISHES,
} from './wishOrder';

test('total wish count is 60 with exact fixed first and final 5 positions', () => {
  const list = buildShuffledWishes(() => 0.42, '');
  assert.equal(list.length, 60);
  assert.equal(list[0], FIRST_FIXED_WISH);
  assert.deepEqual(list.slice(55), [...LAST_FIXED_WISHES]);
});

test('middle wishes 2-55 contain all 54 unique wishes including the newly added wishes', () => {
  const list = buildShuffledWishes(undefined, '');
  const middle = list.slice(1, 55);
  assert.equal(middle.length, MIDDLE_WISHES.length);
  assert.equal(middle.length, 54);
  assert.deepEqual([...middle].sort(), [...MIDDLE_WISHES].sort());
  assert.ok(middle.includes('Advance Happy Birthday Di En Alagu Chamathu Kutty'));
  assert.ok(middle.includes('Advance Happy Birthday Chamathu Kutty'));
  assert.ok(middle.includes('Advance Happy Birthday Kutty Alagi'));
  assert.ok(middle.includes('Advance Happy Birthday Anbe'));
  assert.ok(middle.includes('Advance Happy Birthday En Anbe'));
  assert.ok(middle.includes('Ammadi Advance Happy Birthday Di Ma'));
  assert.ok(middle.includes('Advance Happy Birthday Bablu Kutty'));
  assert.ok(middle.includes('Advance Happy Birthday Bommu Kutty'));
  assert.ok(middle.includes('Advance Happy Birthday Di En Alagu Bommu Kutty'));
  assert.ok(middle.includes('Advance Happy Birthday Alageswari'));
  assert.ok(middle.includes('Advance Happy Birthday Di En Alageswariiii ehhh'));
});

test('guaranteed different order from previous signature', () => {
  const first = buildShuffledWishes(() => 0.1, '');
  const prevSig = first.slice(1, 55).join('||');
  const second = buildShuffledWishes(() => 0.1, prevSig);
  assert.notEqual(second.slice(1, 55).join('||'), prevSig);
  assert.equal(second[0], FIRST_FIXED_WISH);
  assert.deepEqual(second.slice(55), [...LAST_FIXED_WISHES]);
});
