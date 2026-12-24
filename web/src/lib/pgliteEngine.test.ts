import { afterEach, describe, expect, it } from 'vitest';
import { PGliteSandbox } from './pgliteEngine';
import lessonOne from '../../../curriculum/01-core-sql/01-filtering-and-null-logic/exercises.json';
import lessonTwo from '../../../curriculum/02-aggregations-and-joins/01-relational-joins-and-traps/exercises.json';

describe('PGliteSandbox integration', () => {
  const sandboxes: PGliteSandbox[] = [];

  afterEach(async () => {
    while (sandboxes.length > 0) {
      const sb = sandboxes.pop();
      await sb?.close();
    }
  });

  it('loads schema and grades all exercises in Lesson 1', async () => {
    const sandbox = new PGliteSandbox();
    sandboxes.push(sandbox);

    await sandbox.initialize(lessonOne.setupSql);
    const schema = await sandbox.getSchema();
    expect(schema.map((t) => t.tableName)).toContain('orders');

    for (const exercise of lessonOne.exercises) {
      const pass = await sandbox.gradeExercise(
        exercise.solutionSql,
        exercise.solutionSql,
        exercise.orderMatters,
      );
      expect(pass.passed).toBe(true);

      const fail = await sandbox.gradeExercise(
        exercise.starterSql,
        exercise.solutionSql,
        exercise.orderMatters,
      );
      expect(fail.passed).toBe(false);
    }
  }, 20000);

  it('grades all exercises in Lesson 2 including LEFT JOIN trap', async () => {
    const sandbox = new PGliteSandbox();
    sandboxes.push(sandbox);

    await sandbox.initialize(lessonTwo.setupSql);
    for (const exercise of lessonTwo.exercises) {
      const pass = await sandbox.gradeExercise(
        exercise.solutionSql,
        exercise.solutionSql,
        exercise.orderMatters,
      );
      expect(pass.passed).toBe(true);

      const fail = await sandbox.gradeExercise(
        exercise.starterSql,
        exercise.solutionSql,
        exercise.orderMatters,
      );
      expect(fail.passed).toBe(false);
    }
  }, 20000);
});
