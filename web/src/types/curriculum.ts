export type SqlEngineId = 'postgres' | 'sqlite' | 'duckdb';

export type TrackStatus = 'active' | 'planned';
export type LessonStatus = 'ready' | 'planned';
export type Difficulty = 'beginner' | 'intermediate' | 'advanced';

export interface LessonMeta {
  id: string;
  slug: string;
  title: string;
  estimatedMinutes: number;
  status: LessonStatus;
}

export interface TrackMeta {
  id: string;
  number: string;
  title: string;
  description: string;
  status: TrackStatus;
  lessons: LessonMeta[];
}

export interface CurriculumManifest {
  version: string;
  tracks: TrackMeta[];
}

export interface Exercise {
  id: string;
  title: string;
  difficulty: Difficulty;
  prompt: string;
  starterSql: string;
  solutionSql: string;
  orderMatters: boolean;
  hints?: string[];
  explanation?: string;
}

export interface ExerciseSet {
  lessonId: string;
  engine: SqlEngineId;
  datasetName: string;
  setupSql: string;
  exercises: Exercise[];
}

export interface LoadedLesson {
  meta: LessonMeta;
  track: TrackMeta;
  markdown: string;
  exerciseSet: ExerciseSet;
}

export interface QueryResult {
  columns: string[];
  rows: Record<string, unknown>[];
  executionMs: number;
  rowCount: number;
}

export interface GradeResult {
  passed: boolean;
  feedback: string;
  actual?: QueryResult;
  expected?: QueryResult;
}

export interface TableColumnInfo {
  columnName: string;
  dataType: string;
  isNullable: boolean;
}

export interface TableSchemaInfo {
  tableName: string;
  columns: TableColumnInfo[];
}
