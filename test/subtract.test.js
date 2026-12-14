import { test } from 'node:test';
import assert from 'node:assert/strict';
import { subtract } from '../src/math.js';

// Each test names the bug it must catch:
// - positive result: implementation returns a + b (8 instead of 2) or b - a (-2 instead of 2)
// - negative result: implementation returns b - a or a + b (2 / -8 instead of -2)
// - zero result: implementation returns a + b or a constant non-zero value
// - order matters: implementation that swaps operands fails the asymmetric cases
// - negative operands: implementation that drops the sign or uses abs() fails

test('subtract returns a positive result when a > b', () => {
  assert.equal(subtract(5, 3), 2);
});

test('subtract returns a negative result when a < b', () => {
  assert.equal(subtract(3, 5), -2);
});

test('subtract returns zero when a equals b', () => {
  assert.equal(subtract(4, 4), 0);
  assert.equal(subtract(0, 0), 0);
});

test('subtract is not commutative (operand order matters)', () => {
  assert.notEqual(subtract(7, 2), subtract(2, 7));
  assert.equal(subtract(7, 2), 5);
  assert.equal(subtract(2, 7), -5);
});

test('subtract handles negative operands', () => {
  assert.equal(subtract(-2, -3), 1);
  assert.equal(subtract(-2, 3), -5);
  assert.equal(subtract(2, -3), 5);
});

test('subtract with zero operand returns the other operand', () => {
  assert.equal(subtract(6, 0), 6);
  assert.equal(subtract(0, 6), -6);
});
