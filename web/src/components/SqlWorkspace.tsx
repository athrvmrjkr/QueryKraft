import CodeMirror from '@uiw/react-codemirror';
import { PostgreSQL, sql as sqlLanguage } from '@codemirror/lang-sql';
import { oneDark } from '@codemirror/theme-one-dark';
import { keymap } from '@codemirror/view';
import {
  AlertCircle,
  CheckCircle2,
  Play,
  RotateCcw,
  ShieldCheck,
  RefreshCw,
} from 'lucide-react';
import type { GradeResult, QueryResult } from '../types/curriculum';

interface SqlWorkspaceProps {
  code: string;
  onChangeCode: (next: string) => void;
  onRunQuery: () => void;
  onCheckAnswer: () => void;
  onResetCode: () => void;
  onResetDatabase: () => void;
  isEngineReady: boolean;
  isRunning: boolean;
  queryResult: QueryResult | null;
  gradeResult: GradeResult | null;
  errorMessage: string | null;
  datasetName: string;
}

function formatCell(val: unknown): string {
  if (val === null || val === undefined) return 'NULL';
  if (val instanceof Date) return val.toISOString();
  if (typeof val === 'object') return JSON.stringify(val);
  return String(val);
}

export function SqlWorkspace({
  code,
  onChangeCode,
  onRunQuery,
  onCheckAnswer,
  onResetCode,
  onResetDatabase,
  isEngineReady,
  isRunning,
  queryResult,
  gradeResult,
  errorMessage,
  datasetName,
}: SqlWorkspaceProps) {
  const runShortcut = keymap.of([
    {
      key: 'Mod-Enter',
      run: () => {
        onRunQuery();
        return true;
      },
    },
  ]);

  return (
    <div className="flex h-full flex-col bg-slate-950">
      {/* Editor Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/60 px-4 py-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500/10 px-2 py-1 text-xs font-medium text-emerald-300 ring-1 ring-emerald-500/30">
            <span
              className={`h-2 w-2 rounded-full ${
                isEngineReady ? 'bg-emerald-400' : 'animate-pulse bg-amber-400'
              }`}
            />
            PostgreSQL (PGlite WASM)
          </span>
          <span className="hidden text-xs text-slate-400 sm:inline">
            DB: <code className="text-slate-200">{datasetName}</code>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onResetCode}
            title="Reset editor to starter SQL"
            className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset SQL
          </button>

          <button
            type="button"
            onClick={onResetDatabase}
            disabled={!isEngineReady || isRunning}
            title="Re-seed tables in PGlite"
            className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-800 disabled:opacity-50"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Reset DB
          </button>

          <button
            type="button"
            onClick={onRunQuery}
            disabled={!isEngineReady || isRunning}
            className="inline-flex items-center gap-1.5 rounded-md bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-100 ring-1 ring-slate-700 hover:bg-slate-700 disabled:opacity-50"
          >
            <Play className="h-3.5 w-3.5 text-emerald-400" />
            Run (Ctrl+Enter)
          </button>

          <button
            type="button"
            onClick={onCheckAnswer}
            disabled={!isEngineReady || isRunning}
            className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-slate-950 hover:bg-emerald-400 disabled:opacity-50"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            Check Answer
          </button>
        </div>
      </div>

      {/* CodeMirror Editor */}
      <div className="min-h-[220px] flex-1 overflow-hidden border-b border-slate-800">
        <CodeMirror
          value={code}
          height="100%"
          theme={oneDark}
          extensions={[sqlLanguage({ dialect: PostgreSQL }), runShortcut]}
          onChange={(value) => onChangeCode(value)}
          className="h-full text-sm"
        />
      </div>

      {/* Feedback Banner */}
      {errorMessage && (
        <div className="flex items-start gap-2 border-b border-rose-500/30 bg-rose-950/40 px-4 py-2.5 text-xs text-rose-200">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
          <pre className="whitespace-pre-wrap font-mono">{errorMessage}</pre>
        </div>
      )}

      {gradeResult && !errorMessage && (
        <div
          className={`flex items-center gap-2 border-b px-4 py-2.5 text-xs font-medium ${
            gradeResult.passed
              ? 'border-emerald-500/30 bg-emerald-950/40 text-emerald-200'
              : 'border-amber-500/30 bg-amber-950/40 text-amber-200'
          }`}
        >
          {gradeResult.passed ? (
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0 text-amber-400" />
          )}
          <span>{gradeResult.feedback}</span>
        </div>
      )}

      {/* Results Table */}
      <div className="flex h-64 flex-col overflow-hidden bg-slate-950">
        <div className="flex items-center justify-between border-b border-slate-800/80 bg-slate-900/40 px-4 py-1.5 text-xs text-slate-400">
          <span>Query Output</span>
          {queryResult && (
            <span>
              {queryResult.rowCount} row(s) · {queryResult.executionMs.toFixed(1)} ms
            </span>
          )}
        </div>

        <div className="flex-1 overflow-auto">
          {!queryResult ? (
            <div className="flex h-full items-center justify-center text-xs text-slate-500">
              Run a query or click &ldquo;Check Answer&rdquo; to inspect results.
            </div>
          ) : queryResult.columns.length === 0 ? (
            <div className="flex h-full items-center justify-center text-xs text-slate-400">
              Statement executed successfully (no rows returned).
            </div>
          ) : (
            <table className="w-full border-collapse text-left text-xs">
              <thead className="sticky top-0 bg-slate-900 text-slate-300">
                <tr>
                  {queryResult.columns.map((col) => (
                    <th
                      key={col}
                      className="border-b border-slate-800 px-3 py-2 font-mono font-semibold"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {queryResult.rows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-900/50">
                    {queryResult.columns.map((col) => {
                      const val = row[col];
                      const isNull = val === null || val === undefined;
                      return (
                        <td
                          key={col}
                          className={`px-3 py-1.5 font-mono ${
                            isNull ? 'italic text-slate-500' : 'text-slate-200'
                          }`}
                        >
                          {formatCell(val)}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
