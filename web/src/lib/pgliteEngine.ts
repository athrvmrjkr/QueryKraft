import { PGlite } from '@electric-sql/pglite';
import type {
  GradeResult,
  QueryResult,
  TableSchemaInfo,
} from '../types/curriculum';
import { compareQueryResults } from './grader';

export class PGliteSandbox {
  private db: PGlite | null = null;
  private currentSetupSql = '';
  private expectedCache = new Map<string, QueryResult>();

  async initialize(setupSql: string): Promise<void> {
    if (this.db) {
      await this.db.close();
    }
    this.db = new PGlite();
    this.currentSetupSql = setupSql;
    await this.db.exec(setupSql);
  }

  async reset(): Promise<void> {
    await this.initialize(this.currentSetupSql);
  }

  async runQuery(sql: string): Promise<QueryResult> {
    if (!this.db) {
      throw new Error('PostgreSQL sandbox is not initialized.');
    }
    const trimmed = sql.trim();
    if (!trimmed) {
      throw new Error('Enter a SQL query before running.');
    }

    const start = performance.now();
    const results = await this.db.exec(trimmed);
    const executionMs = performance.now() - start;

    // Pick the last statement that returned rows/fields (supports multi-statement scripts).
    const lastWithFields =
      [...results].reverse().find((r) => r.fields.length > 0) ?? results[results.length - 1];

    if (!lastWithFields) {
      return {
        columns: [],
        rows: [],
        executionMs,
        rowCount: 0,
      };
    }

    const columns = lastWithFields.fields.map((f) => f.name);
    const rows = lastWithFields.rows as Record<string, unknown>[];

    return {
      columns,
      rows,
      executionMs,
      rowCount: rows.length,
    };
  }

  async gradeExercise(
    userSql: string,
    solutionSql: string,
    orderMatters: boolean,
  ): Promise<GradeResult> {
    const actual = await this.runQuery(userSql);
    const cacheKey = `${this.currentSetupSql}::${solutionSql}`;
    let expected = this.expectedCache.get(cacheKey);

    if (!expected) {
      // Run reference solution on a clean isolated PGlite instance so mutations never leak.
      const referenceDb = new PGlite();
      try {
        await referenceDb.exec(this.currentSetupSql);
        const start = performance.now();
        const refResults = await referenceDb.exec(solutionSql);
        const executionMs = performance.now() - start;
        const last =
          [...refResults].reverse().find((r) => r.fields.length > 0) ??
          refResults[refResults.length - 1];

        expected = {
          columns: last ? last.fields.map((f) => f.name) : [],
          rows: last ? (last.rows as Record<string, unknown>[]) : [],
          executionMs,
          rowCount: last ? last.rows.length : 0,
        };
        this.expectedCache.set(cacheKey, expected);
      } finally {
        await referenceDb.close();
      }
    }

    return compareQueryResults(actual, expected, orderMatters);
  }

  async getSchema(): Promise<TableSchemaInfo[]> {
    if (!this.db) return [];
    const res = await this.db.query<{
      table_name: string;
      column_name: string;
      data_type: string;
      is_nullable: string;
    }>(`
      SELECT table_name, column_name, data_type, is_nullable
      FROM information_schema.columns
      WHERE table_schema = 'public'
      ORDER BY table_name, ordinal_position;
    `);

    const grouped = new Map<string, TableSchemaInfo>();
    for (const row of res.rows) {
      let table = grouped.get(row.table_name);
      if (!table) {
        table = { tableName: row.table_name, columns: [] };
        grouped.set(row.table_name, table);
      }
      table.columns.push({
        columnName: row.column_name,
        dataType: row.data_type,
        isNullable: row.is_nullable === 'YES',
      });
    }

    return Array.from(grouped.values());
  }

  async close(): Promise<void> {
    if (this.db) {
      await this.db.close();
      this.db = null;
    }
  }
}
