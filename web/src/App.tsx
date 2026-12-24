import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Layers, Menu, Terminal } from 'lucide-react';
import { curriculumManifest, getAllLoadedLessons } from './lib/curriculumLoader';
import { PGliteSandbox } from './lib/pgliteEngine';
import {
  loadCompletedExercises,
  loadSqlDraft,
  saveCompletedExercises,
  saveSqlDraft,
} from './lib/storage';
import { LessonPane } from './components/LessonPane';
import { Sidebar } from './components/Sidebar';
import { SqlWorkspace } from './components/SqlWorkspace';
import type { GradeResult, QueryResult, TableSchemaInfo } from './types/curriculum';

export function App() {
  const lessons = useMemo(() => getAllLoadedLessons(), []);
  const [activeSlug, setActiveSlug] = useState<string>(
    lessons[0]?.meta.slug ?? '',
  );
  const [activeExerciseIdx, setActiveExerciseIdx] = useState(0);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const activeLesson = useMemo(
    () => lessons.find((l) => l.meta.slug === activeSlug) ?? lessons[0],
    [lessons, activeSlug],
  );

  const activeExercise = activeLesson?.exerciseSet.exercises[activeExerciseIdx];
  const draftKey = activeLesson && activeExercise
    ? `${activeLesson.meta.slug}:${activeExercise.id}`
    : '';

  const [code, setCode] = useState<string>(() => {
    if (!activeExercise) return '';
    return loadSqlDraft(draftKey) ?? activeExercise.starterSql;
  });

  const [completedExercises, setCompletedExercises] = useState<Set<string>>(() =>
    loadCompletedExercises(),
  );
  const [isEngineReady, setIsEngineReady] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [schema, setSchema] = useState<TableSchemaInfo[]>([]);
  const [queryResult, setQueryResult] = useState<QueryResult | null>(null);
  const [gradeResult, setGradeResult] = useState<GradeResult | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const sandboxRef = useRef<PGliteSandbox | null>(null);

  const initDatabase = useCallback(async (setupSql: string) => {
    setIsEngineReady(false);
    setErrorMessage(null);
    setQueryResult(null);
    setGradeResult(null);

    if (!sandboxRef.current) {
      sandboxRef.current = new PGliteSandbox();
    }
    try {
      await sandboxRef.current.initialize(setupSql);
      const loadedSchema = await sandboxRef.current.getSchema();
      setSchema(loadedSchema);
      setIsEngineReady(true);
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Failed to initialize PostgreSQL WASM.',
      );
    }
  }, []);

  useEffect(() => {
    if (!activeLesson) return;
    void initDatabase(activeLesson.exerciseSet.setupSql);
  }, [activeLesson, initDatabase]);

  useEffect(() => {
    return () => {
      void sandboxRef.current?.close();
    };
  }, []);

  useEffect(() => {
    if (!activeExercise || !draftKey) return;
    setCode(loadSqlDraft(draftKey) ?? activeExercise.starterSql);
    setQueryResult(null);
    setGradeResult(null);
    setErrorMessage(null);
  }, [activeExercise, draftKey]);

  const handleCodeChange = (next: string) => {
    setCode(next);
    if (draftKey) {
      saveSqlDraft(draftKey, next);
    }
  };

  const handleRunQuery = async () => {
    if (!sandboxRef.current || !isEngineReady) return;
    setIsRunning(true);
    setErrorMessage(null);
    setGradeResult(null);
    try {
      const res = await sandboxRef.current.runQuery(code);
      setQueryResult(res);
      const refreshedSchema = await sandboxRef.current.getSchema();
      setSchema(refreshedSchema);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : String(err));
    } finally {
      setIsRunning(false);
    }
  };

  const handleCheckAnswer = async () => {
    if (!sandboxRef.current || !isEngineReady || !activeExercise || !draftKey) {
      return;
    }
    setIsRunning(true);
    setErrorMessage(null);
    try {
      const verdict = await sandboxRef.current.gradeExercise(
        code,
        activeExercise.solutionSql,
        activeExercise.orderMatters,
      );
      setGradeResult(verdict);
      if (verdict.actual) {
        setQueryResult(verdict.actual);
      }
      if (verdict.passed) {
        const nextSet = new Set(completedExercises);
        nextSet.add(draftKey);
        setCompletedExercises(nextSet);
        saveCompletedExercises(nextSet);
      }
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : String(err));
    } finally {
      setIsRunning(false);
    }
  };

  const handleSelectLesson = (slug: string) => {
    setActiveSlug(slug);
    setActiveExerciseIdx(0);
  };

  const totalExercises = lessons.reduce(
    (sum, lesson) => sum + lesson.exerciseSet.exercises.length,
    0,
  );

  if (!activeLesson || !activeExercise) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-950 text-slate-300">
        No ready lessons found in curriculum manifest.
      </div>
    );
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-slate-950 text-slate-100">
      {/* Top Navigation */}
      <header className="flex h-13 shrink-0 items-center justify-between border-b border-slate-800 bg-slate-950 px-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsDrawerOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-800 bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800"
          >
            <Menu className="h-4 w-4 text-emerald-400" />
            <span>Roadmap</span>
          </button>

          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-emerald-400" />
            <span className="text-sm font-bold tracking-tight text-slate-100">
              QueryKraft
            </span>
          </div>

          <span className="hidden text-xs text-slate-500 md:inline">
            / Track {activeLesson.track.number}: {activeLesson.meta.title}
          </span>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3 py-1 font-medium text-slate-300 ring-1 ring-slate-800">
            <Layers className="h-3.5 w-3.5 text-emerald-400" />
            {completedExercises.size} / {totalExercises} solved
          </span>
        </div>
      </header>

      {/* Split-Pane Learning Workspace */}
      <main className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-2">
        <div className="min-h-0 overflow-hidden">
          <LessonPane
            lesson={activeLesson}
            activeExerciseIndex={activeExerciseIdx}
            onSelectExercise={setActiveExerciseIdx}
            completedExercises={completedExercises}
            schema={schema}
            onLoadSolution={handleCodeChange}
          />
        </div>

        <div className="min-h-0 overflow-hidden">
          <SqlWorkspace
            code={code}
            onChangeCode={handleCodeChange}
            onRunQuery={() => void handleRunQuery()}
            onCheckAnswer={() => void handleCheckAnswer()}
            onResetCode={() => handleCodeChange(activeExercise.starterSql)}
            onResetDatabase={() => void initDatabase(activeLesson.exerciseSet.setupSql)}
            isEngineReady={isEngineReady}
            isRunning={isRunning}
            queryResult={queryResult}
            gradeResult={gradeResult}
            errorMessage={errorMessage}
            datasetName={activeLesson.exerciseSet.datasetName}
          />
        </div>
      </main>

      <Sidebar
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        manifest={curriculumManifest}
        loadedLessons={lessons}
        activeLessonSlug={activeLesson.meta.slug}
        onSelectLesson={handleSelectLesson}
        completedExercises={completedExercises}
      />
    </div>
  );
}

export default App;
