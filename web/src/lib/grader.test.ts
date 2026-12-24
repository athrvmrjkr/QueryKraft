import { describe, expect, it } from 'vitest';
import { compareQueryResults } from './grader';
import type { QueryResult } from '../types/curriculum';

function makeResult(
  columns: string[],
  rows: Record<string, unknown>[],
): QueryResult {
  return {
    columns,
    rows,
    executionMs: 2.5,
    rowCount: rows.length,
  };
}

describe('compareQueryResults', () => {
  it('passes on exact ordered match and normalizes numeric strings vs numbers', () => {
    const expected = makeResult(['customer_id', 'paid_order_count'], [
      { customer_id: 1, paid_order_count: 2 },
      { customer_id: 2, paid_order_count: 0 },
    ]);
    const actual = makeResult(['customer_id', 'paid_order_count'], [
      { customer_id: 1, paid_order_count: '2' },
      { customer_id: 2, paid_order_count: 0n },
    ]);

    const verdict = compareQueryResults(actual, expected, true);
    expect(verdict.passed).toBe(true);
  });

  it('fails when orderMatters is true and row order differs', () => {
    const expected = makeResult(['id'], [{ id: 1 }, { id: 2 }]);
    const actual = makeResult(['id'], [{ id: 2 }, { id: 1 }]);

    const verdict = compareQueryResults(actual, expected, true);
    expect(verdict.passed).toBe(false);
    expect(verdict.feedback).toContain('row 1');
  });

  it('passes when orderMatters is false and row order differs', () => {
    const expected = makeResult(['id'], [{ id: 1 }, { id: 2 }]);
    const actual = makeResult(['id'], [{ id: 2 }, { id: 1 }]);

    const verdict = compareQueryResults(actual, expected, false);
    expect(verdict.passed).toBe(true);
  });

  it('fails on column mismatch', () => {
    const expected = makeResult(['order_id', 'net_cents'], [
      { order_id: 1, net_cents: 100 },
    ]);
    const actual = makeResult(['order_id', 'subtotal'], [
      { order_id: 1, subtotal: 100 },
    ]);

    const verdict = compareQueryResults(actual, expected, true);
    expect(verdict.passed).toBe(false);
    expect(verdict.feedback).toContain('Column mismatch');
  });

  it('handles NULL values accurately without confusing them with empty strings', () => {
    const expected = makeResult(['coupon_code'], [{ coupon_code: null }]);
    const actualNull = makeResult(['coupon_code'], [{ coupon_code: null }]);
    const actualEmpty = makeResult(['coupon_code'], [{ coupon_code: '' }]);

    expect(compareQueryResults(actualNull, expected, true).passed).toBe(true);
    expect(compareQueryResults(actualEmpty, expected, true).passed).toBe(false);
  });
});
