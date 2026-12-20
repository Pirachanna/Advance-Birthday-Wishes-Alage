import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildShuffledWishes,
  FIRST_FIXED_WISH,
  LAST_FIXED_WISHES,
  MIDDLE_WISHES,
} from './wishOrder';

test('total wish count is 49 with exact fixed first and final 5 positions', () => {
  const list = buildShuffledWishes(() => 0.42, '');
  assert.equal(list.length, 49);
  assert.equal(list[0], FIRST_FIXED_WISH);
  assert.deepEqual(list.slice(44), [...LAST_FIXED_WISHES]);
});

test('middle wishes 2-44 contain all 43 unique wishes with no loss or duplication', () => {
  const list = buildShuffledWishes(undefined, '');
  const middle = list.slice(1, 44);
  assert.equal(middle.length, MIDDLE_WISHES.length);
  assert.equal(middle.length, 43);
  assert.deepEqual([...middle].sort(), [...MIDDLE_WISHES].sort());
});

test('guaranteed different order from previous signature', () => {
  const first = buildShuffledWishes(() => 0.1, '');
  const prevSig = first.slice(1, 44).join('||');
  const second = buildShuffledWishes(() => 0.1, prevSig);
  assert.notEqual(second.slice(1, 44).join('||'), prevSig);
  assert.equal(second[0], FIRST_FIXED_WISH);
  assert.deepEqual(second.slice(44), [...LAST_FIXED_WISHES]);
});
