import { BookOpen, CheckCircle2, Lock, X } from 'lucide-react';
import type { CurriculumManifest, LoadedLesson } from '../types/curriculum';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  manifest: CurriculumManifest;
  loadedLessons: LoadedLesson[];
  activeLessonSlug: string;
  onSelectLesson: (lessonSlug: string) => void;
  completedExercises: Set<string>;
}

export function Sidebar({
  isOpen,
  onClose,
  manifest,
  loadedLessons,
  activeLessonSlug,
  onSelectLesson,
  completedExercises,
}: SidebarProps) {
  if (!isOpen) return null;

  const lessonMap = new Map(loadedLessons.map((l) => [l.meta.slug, l]));

  return (
    <div className="fixed inset-0 z-40 flex">
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className="relative z-50 flex h-full w-80 max-w-[85vw] flex-col border-r border-slate-800 bg-slate-950 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3.5">
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-emerald-400" />
            <span className="text-sm font-semibold tracking-tight text-slate-100">
              Curriculum Roadmap
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-slate-400 hover:bg-slate-800 hover:text-slate-100"
            aria-label="Close curriculum drawer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-4">
          {manifest.tracks.map((track) => {
            const isPlanned = track.status === 'planned' && track.lessons.length === 0;
            return (
              <div key={track.id} className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Track {track.number} · {track.title}
                  </span>
                  {isPlanned && (
                    <span className="inline-flex items-center gap-1 rounded bg-slate-900 px-1.5 py-0.5 text-[10px] font-medium text-slate-500 ring-1 ring-slate-800">
                      <Lock className="h-2.5 w-2.5" />
                      Planned
                    </span>
                  )}
                </div>

                {track.lessons.length === 0 ? (
                  <p className="text-xs leading-relaxed text-slate-500">
                    {track.description}
                  </p>
                ) : (
                  <div className="space-y-1">
                    {track.lessons.map((lesson) => {
                      const loaded = lessonMap.get(lesson.slug);
                      const isActive = loaded?.meta.slug === activeLessonSlug;
                      const totalEx = loaded?.exerciseSet.exercises.length ?? 0;
                      const doneEx = loaded
                        ? loaded.exerciseSet.exercises.filter((ex) =>
                            completedExercises.has(`${loaded.meta.slug}:${ex.id}`),
                          ).length
                        : 0;

                      return (
                        <button
                          key={lesson.slug}
                          type="button"
                          disabled={!loaded}
                          onClick={() => {
                            if (loaded) {
                              onSelectLesson(loaded.meta.slug);
                              onClose();
                            }
                          }}
                          className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition ${
                            isActive
                              ? 'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/40'
                              : loaded
                                ? 'text-slate-300 hover:bg-slate-900 hover:text-slate-100'
                                : 'cursor-not-allowed text-slate-600'
                          }`}
                        >
                          <span className="truncate pr-2 font-medium">
                            {lesson.title}
                          </span>
                          {loaded && (
                            <span className="flex shrink-0 items-center gap-1 text-xs text-slate-400">
                              {doneEx === totalEx && totalEx > 0 && (
                                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                              )}
                              {doneEx}/{totalEx}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </aside>
    </div>
  );
}
