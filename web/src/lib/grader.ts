import type { GradeResult, QueryResult } from '../types/curriculum';

/**
 * Normalizes a cell value from WASM SQL drivers into a deterministic comparable token.
 */
export function normalizeCellValue(value: unknown): string {
  if (value === null || value === undefined) {
    return 'NULL';
  }
  if (typeof value === 'bigint') {
    return `num:${value.toString()}`;
  }
  if (typeof value === 'number') {
    if (Number.isNaN(value)) return 'NaN';
    return `num:${Object.is(value, -0) ? 0 : value}`;
  }
  if (typeof value === 'boolean') {
    return `bool:${value}`;
  }
  if (value instanceof Date) {
    return `date:${value.toISOString()}`;
  }
  if (typeof value === 'string') {
    // Postgres aggregates like COUNT(*) often come back as numeric strings in JS drivers.
    if (/^-?\d+(\.\d+)?$/.test(value)) {
      return `num:${Number(value)}`;
    }
    return `str:${value}`;
  }
  return `json:${JSON.stringify(value)}`;
}

function serializeRow(
  row: Record<string, unknown>,
  columns: string[],
): string {
  return JSON.stringify(
    columns.map((col) => normalizeCellValue(row[col])),
  );
}

/**
 * Compares a learner's SQL query result against the expected reference result.
 */
export function compareQueryResults(
  actual: QueryResult,
  expected: QueryResult,
  orderMatters: boolean,
): GradeResult {
  const actualCols = actual.columns;
  const expectedCols = expected.columns;

  if (
    actualCols.length !== expectedCols.length ||
    actualCols.some((col, idx) => col.toLowerCase() !== expectedCols[idx].toLowerCase())
  ) {
    return {
      passed: false,
      feedback: `Column mismatch. Expected [${expectedCols.join(', ')}], got [${actualCols.join(', ') || 'none'}].`,
      actual,
      expected,
    };
  }

  if (actual.rows.length !== expected.rows.length) {
    return {
      passed: false,
      feedback: `Row count mismatch: expected ${expected.rows.length} row(s), but your query returned ${actual.rows.length}.`,
      actual,
      expected,
    };
  }

  // Map actual rows using exact expected column key lookup (case-insensitive fallback).
  const remapRow = (row: Record<string, unknown>): Record<string, unknown> => {
    const mapped: Record<string, unknown> = {};
    const lowerLookup = new Map(
      Object.keys(row).map((k) => [k.toLowerCase(), row[k]]),
    );
    for (const col of expectedCols) {
      mapped[col] = col in row ? row[col] : lowerLookup.get(col.toLowerCase());
    }
    return mapped;
  };

  const actualSerialized = actual.rows.map((r) =>
    serializeRow(remapRow(r), expectedCols),
  );
  const expectedSerialized = expected.rows.map((r) =>
    serializeRow(r, expectedCols),
  );

  if (orderMatters) {
    for (let i = 0; i < expectedSerialized.length; i += 1) {
      if (actualSerialized[i] !== expectedSerialized[i]) {
        return {
          passed: false,
          feedback: `Mismatch at row ${i + 1}. Double-check your filter logic, values, or ORDER BY clause.`,
          actual,
          expected,
        };
      }
    }
    return {
      passed: true,
      feedback: `Passed! Returned all ${expected.rows.length} row(s) in exact order (${actual.executionMs.toFixed(1)} ms).`,
      actual,
      expected,
    };
  }

  const sortedActual = [...actualSerialized].sort();
  const sortedExpected = [...expectedSerialized].sort();

  for (let i = 0; i < sortedExpected.length; i += 1) {
    if (sortedActual[i] !== sortedExpected[i]) {
      return {
        passed: false,
        feedback: 'Row values do not match the expected output. Check your filters, joins, or aggregations.',
        actual,
        expected,
      };
    }
  }

  return {
    passed: true,
    feedback: `Passed! All ${expected.rows.length} row(s) match (${actual.executionMs.toFixed(1)} ms).`,
    actual,
    expected,
  };
}
