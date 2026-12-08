import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MAX_TRANSACTION_AMOUNT,
  hasAtMostTwoDecimalPlaces,
  roundMoney,
} from '../backend/utils/money.js';

test('money validation accepts signed amounts with at most two decimal places', () => {
  for (const value of [0, 1, -1, 12.3, -12.34, MAX_TRANSACTION_AMOUNT, -MAX_TRANSACTION_AMOUNT]) {
    assert.equal(hasAtMostTwoDecimalPlaces(value), true, `expected ${value} to be accepted`);
  }
});

test('money validation rejects non-finite and fractional-cent values', () => {
  for (const value of [NaN, Infinity, -Infinity, 1.005, -1.005, 0.001]) {
    assert.equal(hasAtMostTwoDecimalPlaces(value), false, `expected ${value} to be rejected`);
  }
});

test('roundMoney limits aggregate display values to cents', () => {
  assert.equal(roundMoney(0.1 + 0.2), 0.3);
  assert.equal(roundMoney(123.456), 123.46);
  assert.equal(roundMoney(-5.556), -5.56);
});
