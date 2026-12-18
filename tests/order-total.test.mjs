import assert from 'node:assert/strict';
import test from 'node:test';
import { orderTotal } from '../packages/shared/src/index.ts';

test('computes integer cents with discounts and multiple quantities', () => {
  assert.equal(orderTotal([{ priceCents: 199, quantity: 3 }, { priceCents: 89, quantity: 1 }], 50), 636);
});

test('never pays out unused discounts', () => {
  assert.equal(orderTotal([]), 0);
  assert.equal(orderTotal([{ priceCents: 100, quantity: 1 }], 200), 0);
});

test('rejects bad inputs and overflow', () => {
  for (const [priceCents, quantity] of [[1.2, 2], [100, 0], [-1, 1], [Number.MAX_SAFE_INTEGER, 2]]) {
    assert.throws(() => orderTotal([{ priceCents, quantity }]), RangeError);
  }
  assert.throws(() => orderTotal([], -1), RangeError);
});
