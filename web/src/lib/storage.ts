const PROGRESS_KEY = 'querykraft.completed_exercises.v1';
const DRAFTS_KEY = 'querykraft.sql_drafts.v1';

export function loadCompletedExercises(): Set<string> {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed) : new Set();
  } catch {
    return new Set();
  }
}

export function saveCompletedExercises(ids: Set<string>): void {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(Array.from(ids)));
  } catch {
    // Ignore storage quota issues in restricted browser contexts.
  }
}

export function loadSqlDraft(exerciseKey: string): string | null {
  try {
    const raw = localStorage.getItem(DRAFTS_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Record<string, string>;
    return parsed[exerciseKey] ?? null;
  } catch {
    return null;
  }
}

export function saveSqlDraft(exerciseKey: string, sql: string): void {
  try {
    const raw = localStorage.getItem(DRAFTS_KEY);
    const parsed: Record<string, string> = raw ? JSON.parse(raw) : {};
    parsed[exerciseKey] = sql;
    localStorage.setItem(DRAFTS_KEY, JSON.stringify(parsed));
  } catch {
    // Ignore storage quota issues.
  }
}
