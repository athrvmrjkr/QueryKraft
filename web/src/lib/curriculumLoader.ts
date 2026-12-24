import manifestJson from '../../../curriculum/manifest.json';
import type {
  CurriculumManifest,
  ExerciseSet,
  LoadedLesson,
} from '../types/curriculum';

const lessonMarkdownModules = import.meta.glob<string>(
  '../../../curriculum/**/lesson.md',
  {
    query: '?raw',
    import: 'default',
    eager: true,
  },
);

const exerciseJsonModules = import.meta.glob<ExerciseSet>(
  '../../../curriculum/**/exercises.json',
  {
    import: 'default',
    eager: true,
  },
);

export const curriculumManifest = manifestJson as CurriculumManifest;

function normalizePath(path: string): string {
  return path.replace(/\\/g, '/');
}

function findModuleBySlug<T>(
  modules: Record<string, T>,
  slug: string,
  fileName: string,
): T | undefined {
  const targetSuffix = `/curriculum/${slug}/${fileName}`;
  for (const [key, value] of Object.entries(modules)) {
    if (normalizePath(key).endsWith(targetSuffix)) {
      return value;
    }
  }
  return undefined;
}

export function getAllLoadedLessons(): LoadedLesson[] {
  const lessons: LoadedLesson[] = [];

  for (const track of curriculumManifest.tracks) {
    for (const meta of track.lessons) {
      if (meta.status !== 'ready') continue;
      const markdown = findModuleBySlug(lessonMarkdownModules, meta.slug, 'lesson.md');
      const exerciseSet = findModuleBySlug(
        exerciseJsonModules,
        meta.slug,
        'exercises.json',
      );
      if (markdown && exerciseSet) {
        lessons.push({ meta, track, markdown, exerciseSet });
      }
    }
  }

  return lessons;
}
