import assert from 'node:assert/strict';
import test from 'node:test';
import { amountToCents } from './amount-to-cents.mjs';

// Run locally with: node --test money-parser-test.mjs
// Place the implementation exporting amountToCents in the same directory.

const validAmounts = [
  ['0', 0],
  ['000', 0],
  ['12', 1200],
  ['12.30', 1230],
  ['000.5', 50],
  ['0.01', 1],
  ['90071992547409.90', 9007199254740990],
  ['90071992547409.91', Number.MAX_SAFE_INTEGER],
];

for (const [input, expected] of validAmounts) {
  test(`converts ${JSON.stringify(input)} to ${expected} integer cents`, () => {
    const actual = amountToCents(input);
    assert.ok(Number.isSafeInteger(actual));
    assert.equal(actual, expected);
  });
}

const invalidAmounts = [
  '12.345', '12.', '.5', '-1', '+1', '1e3', '', ' 12', '12 ',
  '12\n', '12\r\n', '１.２', '90071992547409.92', 12, null,
];

for (const input of invalidAmounts) {
  test(`rejects ${typeof input} ${JSON.stringify(input)}`, () => {
    assert.throws(() => amountToCents(input));
  });
}
