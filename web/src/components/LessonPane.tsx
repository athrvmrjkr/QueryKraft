import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  CheckCircle2,
  Database,
  FileText,
  Lightbulb,
  ListChecks,
  Eye,
} from 'lucide-react';
import type { LoadedLesson, TableSchemaInfo } from '../types/curriculum';

type LeftTab = 'lesson' | 'exercises' | 'schema';

interface LessonPaneProps {
  lesson: LoadedLesson;
  activeExerciseIndex: number;
  onSelectExercise: (index: number) => void;
  completedExercises: Set<string>;
  schema: TableSchemaInfo[];
  onLoadSolution: (sql: string) => void;
}

export function LessonPane({
  lesson,
  activeExerciseIndex,
  onSelectExercise,
  completedExercises,
  schema,
  onLoadSolution,
}: LessonPaneProps) {
  const [activeTab, setActiveTab] = useState<LeftTab>('lesson');
  const [revealedHints, setRevealedHints] = useState<number>(0);
  const [showSolution, setShowSolution] = useState(false);

  const exercises = lesson.exerciseSet.exercises;
  const activeExercise = exercises[activeExerciseIndex];

  const handleExerciseChange = (index: number) => {
    onSelectExercise(index);
    setRevealedHints(0);
    setShowSolution(false);
  };

  return (
    <div className="flex h-full flex-col border-r border-slate-800 bg-slate-950">
      {/* Pane Tabs */}
      <div className="flex items-center gap-1 border-b border-slate-800 bg-slate-900/60 px-3 pt-2">
        <button
          type="button"
          onClick={() => setActiveTab('lesson')}
          className={`flex items-center gap-1.5 border-b-2 px-3 py-2 text-xs font-medium transition ${
            activeTab === 'lesson'
              ? 'border-emerald-400 text-emerald-300'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <FileText className="h-3.5 w-3.5" />
          Lesson
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('exercises')}
          className={`flex items-center gap-1.5 border-b-2 px-3 py-2 text-xs font-medium transition ${
            activeTab === 'exercises'
              ? 'border-emerald-400 text-emerald-300'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <ListChecks className="h-3.5 w-3.5" />
          Exercises ({exercises.length})
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('schema')}
          className={`flex items-center gap-1.5 border-b-2 px-3 py-2 text-xs font-medium transition ${
            activeTab === 'schema'
              ? 'border-emerald-400 text-emerald-300'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Database className="h-3.5 w-3.5" />
          Schema ({schema.length})
        </button>
      </div>

      {/* Active Exercise Mini-Banner when reading lesson */}
      {activeTab === 'lesson' && activeExercise && (
        <div className="flex items-center justify-between border-b border-slate-800/80 bg-slate-900/40 px-4 py-2 text-xs">
          <span className="truncate text-slate-300">
            Active Challenge:{' '}
            <strong className="text-emerald-300">{activeExercise.title}</strong>
          </span>
          <button
            type="button"
            onClick={() => setActiveTab('exercises')}
            className="shrink-0 font-medium text-emerald-400 hover:text-emerald-300"
          >
            View Prompt →
          </button>
        </div>
      )}

      {/* Pane Content */}
      <div className="flex-1 overflow-y-auto p-5">
        {activeTab === 'lesson' && (
          <article className="lesson-prose max-w-none">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {lesson.markdown}
            </ReactMarkdown>
          </article>
        )}

        {activeTab === 'exercises' && activeExercise && (
          <div className="space-y-4">
            {/* Challenge Selector Pills */}
            <div className="flex flex-wrap gap-2">
              {exercises.map((ex, idx) => {
                const isDone = completedExercises.has(
                  `${lesson.meta.slug}:${ex.id}`,
                );
                const isCurrent = idx === activeExerciseIndex;
                return (
                  <button
                    key={ex.id}
                    type="button"
                    onClick={() => handleExerciseChange(idx)}
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition ${
                      isCurrent
                        ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/50'
                        : 'bg-slate-900 text-slate-300 ring-1 ring-slate-800 hover:bg-slate-800'
                    }`}
                  >
                    {isDone && (
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                    )}
                    <span>
                      {idx + 1}. {ex.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Prompt Card */}
            <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold text-slate-100">
                  {activeExercise.title}
                </h2>
                <span className="rounded bg-slate-800 px-2 py-0.5 text-[11px] font-medium capitalize text-slate-300">
                  {activeExercise.difficulty}
                </span>
              </div>

              <div className="lesson-prose">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {activeExercise.prompt}
                </ReactMarkdown>
              </div>

              <div className="text-[11px] text-slate-400">
                Grading mode:{' '}
                <span className="text-slate-300">
                  {activeExercise.orderMatters
                    ? 'Exact row order required'
                    : 'Any row order accepted'}
                </span>
              </div>
            </div>

            {/* Progressive Hints */}
            {activeExercise.hints && activeExercise.hints.length > 0 && (
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() =>
                    setRevealedHints((prev) =>
                      Math.min(prev + 1, activeExercise.hints!.length),
                    )
                  }
                  disabled={revealedHints >= activeExercise.hints.length}
                  className="inline-flex items-center gap-1.5 rounded-md border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-300 hover:bg-amber-500/20 disabled:opacity-50"
                >
                  <Lightbulb className="h-3.5 w-3.5" />
                  {revealedHints === 0
                    ? 'Show Hint'
                    : revealedHints < activeExercise.hints.length
                      ? `Next Hint (${revealedHints}/${activeExercise.hints.length})`
                      : 'All Hints Shown'}
                </button>

                {revealedHints > 0 && (
                  <div className="space-y-2">
                    {activeExercise.hints
                      .slice(0, revealedHints)
                      .map((hint, idx) => (
                        <div
                          key={idx}
                          className="rounded-md border border-amber-500/20 bg-amber-950/20 px-3 py-2 text-xs text-amber-200"
                        >
                          <strong className="mr-1.5">Hint {idx + 1}:</strong>
                          {hint}
                        </div>
                      ))}
                  </div>
                )}
              </div>
            )}

            {/* Solution Reveal */}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setShowSolution((prev) => !prev)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-slate-200"
              >
                <Eye className="h-3.5 w-3.5" />
                {showSolution ? 'Hide Reference Solution' : 'Reveal Reference Solution'}
              </button>

              {showSolution && (
                <div className="mt-2 space-y-2 rounded-lg border border-slate-800 bg-slate-900 p-3">
                  <pre className="overflow-x-auto text-xs text-emerald-300">
                    <code>{activeExercise.solutionSql}</code>
                  </pre>
                  {activeExercise.explanation && (
                    <p className="text-xs leading-relaxed text-slate-400">
                      {activeExercise.explanation}
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() => onLoadSolution(activeExercise.solutionSql)}
                    className="rounded bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-200 hover:bg-slate-700"
                  >
                    Load Into Editor
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'schema' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Dataset: <strong className="text-slate-200">{lesson.exerciseSet.datasetName}</strong></span>
              <span>Schema: <code className="text-emerald-400">public</code></span>
            </div>

            {schema.map((table) => (
              <div
                key={table.tableName}
                className="overflow-hidden rounded-lg border border-slate-800 bg-slate-900/50"
              >
                <div className="border-b border-slate-800 bg-slate-900 px-3 py-2 text-xs font-semibold text-emerald-300">
                  {table.tableName}
                </div>
                <table className="w-full text-left text-xs">
                  <tbody className="divide-y divide-slate-800/70">
                    {table.columns.map((col) => (
                      <tr key={col.columnName}>
                        <td className="px-3 py-1.5 font-mono text-slate-200">
                          {col.columnName}
                        </td>
                        <td className="px-3 py-1.5 font-mono text-slate-400">
                          {col.dataType}
                        </td>
                        <td className="px-3 py-1.5 text-right text-[11px] text-slate-500">
                          {col.isNullable ? 'NULL' : 'NOT NULL'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
