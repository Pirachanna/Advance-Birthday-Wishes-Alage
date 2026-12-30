import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildShuffledWishes,
  FIRST_FIXED_WISH,
  LAST_FIXED_WISHES,
  MIDDLE_WISHES,
} from './wishOrder';

test('total wish count is 62 with exact fixed first and final 5 positions', () => {
  const list = buildShuffledWishes(() => 0.42, '');
  assert.equal(list.length, 62);
  assert.equal(list[0], FIRST_FIXED_WISH);
  assert.deepEqual(list.slice(57), [...LAST_FIXED_WISHES]);
});

test('middle wishes 2-57 contain all 56 unique wishes with no Alageswari entries', () => {
  const list = buildShuffledWishes(undefined, '');
  const middle = list.slice(1, 57);
  assert.equal(middle.length, MIDDLE_WISHES.length);
  assert.equal(middle.length, 56);
  assert.equal(new Set(middle).size, 56);
  assert.deepEqual([...middle].sort(), [...MIDDLE_WISHES].sort());
  assert.ok(middle.includes('Advance Happy Birthday Papu Kutty'));
  assert.ok(middle.includes('Advance Happy Birthday Di En Alagu Papu Kutty'));
  assert.ok(middle.includes('Advance Happy Birthday Bablu'));
  assert.ok(middle.includes('Advance Happy Birthday Bablu Kutty'));
  assert.ok(middle.includes('Advance Happy Birthday Bablu Baby'));
  assert.ok(middle.includes('Advance Happy Birthday Di En Alagu Bablu'));
  assert.ok(middle.includes('Advance Happy Birthday Di En Alagu Chamathu Kutty'));
  assert.ok(middle.includes('Advance Happy Birthday Chamathu Kutty'));
  assert.ok(middle.includes('Advance Happy Birthday Kutty Alagi'));
  assert.ok(middle.includes('Advance Happy Birthday Anbe'));
  assert.ok(middle.includes('Advance Happy Birthday En Anbe'));
  assert.ok(middle.includes('Ammadi Advance Happy Birthday Di Ma'));
  assert.ok(middle.includes('Advance Happy Birthday Bommu Kutty'));
  assert.ok(middle.includes('Advance Happy Birthday Di En Alagu Bommu Kutty'));
  assert.ok(middle.every((wish) => !/alageswari/i.test(wish)));
});

test('guaranteed different order from previous signature', () => {
  const first = buildShuffledWishes(() => 0.1, '');
  const prevSig = first.slice(1, 57).join('||');
  const second = buildShuffledWishes(() => 0.1, prevSig);
  assert.notEqual(second.slice(1, 57).join('||'), prevSig);
  assert.equal(second[0], FIRST_FIXED_WISH);
  assert.deepEqual(second.slice(57), [...LAST_FIXED_WISHES]);
});
