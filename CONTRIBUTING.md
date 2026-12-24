# Contributing to QueryKraft

Thank you for helping make SQL education free, practical, and deeply technical!

## Curriculum-as-Code Architecture

All educational content lives outside the frontend codebase so contributors can author lessons in plain Markdown and JSON without touching React code.

### Adding a Lesson Module

1. Create a folder under the appropriate track in `curriculum/<track-slug>/<lesson-slug>/`.
2. Add three files:
   - `lesson.md` — Clear explanations, visual Mermaid diagrams, and real-world context.
   - `exercises.json` — Validated against `curriculum/schema/exercise.schema.json`. Defines setup SQL, schema tables, prompts, hints, dialect tags, and grading expectations.
   - `solutions.sql` — Clean, well-commented reference SQL solutions.
3. Register the lesson in `curriculum/manifest.json`.

### Guidelines for Great Content

- **Use realistic schemas & data** instead of single-table toy examples whenever possible.
- **Keep exercises deterministic:** Order-independent comparisons are supported via `orderMatters: false`; set `orderMatters: true` when `ORDER BY` is part of the prompt.
- **Cite your sources:** For company case studies, link directly to the original engineering blog posts. For games inspired by existing projects (such as Knight Lab's SQL Murder Mystery), include explicit attribution.

## Running Local Checks

Before opening a Pull Request, run the full check suite from `web/`:

```bash
cd web
npm ci
npm run lint
npm run typecheck
npm test
npm run build
```
