import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildShuffledWishes,
  FIRST_FIXED_WISH,
  LAST_FIXED_WISHES,
  MIDDLE_WISHES,
} from './wishOrder';

test('total wish count is 52 with exact fixed first and final 5 positions', () => {
  const list = buildShuffledWishes(() => 0.42, '');
  assert.equal(list.length, 52);
  assert.equal(list[0], FIRST_FIXED_WISH);
  assert.deepEqual(list.slice(47), [...LAST_FIXED_WISHES]);
});

test('middle wishes 2-47 contain all 46 unique wishes including the 3 newly added wishes', () => {
  const list = buildShuffledWishes(undefined, '');
  const middle = list.slice(1, 47);
  assert.equal(middle.length, MIDDLE_WISHES.length);
  assert.equal(middle.length, 46);
  assert.deepEqual([...middle].sort(), [...MIDDLE_WISHES].sort());
  assert.ok(middle.includes('Advance Happy Birthday Di En Alagu Chamathu Kutty'));
  assert.ok(middle.includes('Advance Happy Birthday Chamathu Kutty'));
  assert.ok(middle.includes('Advance Happy Birthday Kutty Alagi'));
});

test('guaranteed different order from previous signature', () => {
  const first = buildShuffledWishes(() => 0.1, '');
  const prevSig = first.slice(1, 47).join('||');
  const second = buildShuffledWishes(() => 0.1, prevSig);
  assert.notEqual(second.slice(1, 47).join('||'), prevSig);
  assert.equal(second[0], FIRST_FIXED_WISH);
  assert.deepEqual(second.slice(47), [...LAST_FIXED_WISHES]);
});
