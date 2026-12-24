# QueryKraft

**A free, open-source, interactive SQL learning platform, ecosystem guide, and engineering lab—powered by real databases running directly in your browser.**

> Zero backend costs. Zero setup. Learn core SQL, advanced analytics, database theory (ACID, Normalization, ERDs/DFDs), query optimization, AI/vector SQL, real-world company scaling case studies, and story-driven SQL mystery games.

---

## Why QueryKraft?

Most free SQL tutorials stop at basic `JOIN`s on 10-row toy tables, while deeper platforms sit behind paywalls. **QueryKraft** brings everything together in one open-source repository:

- **100% Browser-Based Multi-Dialect Sandbox:** Powered by WebAssembly (**PGlite** for PostgreSQL, with **DuckDB-Wasm** & **sql.js** planned for multi-engine switching)—zero server costs, deployable free on Cloudflare Pages or GitHub Pages.
- **Curriculum-as-Code:** Every lesson lives in clean Markdown (`lesson.md`) and structured exercises (`exercises.json`) inside `curriculum/`, so you can read on GitHub *or* practice interactively on the web app.
- **SQL Ecosystem & Decision Guide:** Clear comparisons across PostgreSQL, MySQL, SQLite, DuckDB, Snowflake, BigQuery, and ClickHouse—plus when to pick what for personal vs. company projects.
- **Theory + Visual Diagrams:** Hands-on Normalization refactoring labs (`1NF` through `6NF`, `BCNF`, `DKNF`), `ACID` & Isolation Level simulations, plus lessons on building **ERDs**, **DFDs**, **Star Schemas**, and **Sequence Diagrams**.
- **Analytics & Modern AI Engineering:** Cohort retention, funnels, gaps & islands, `JSONB`, `pgvector` hybrid search, and LLM evaluation analytics.
- **Real Company Case Studies & Large-DB Labs:** Architectural breakdowns of how engineering teams scale SQL, paired with large-dataset slow-query labs using `EXPLAIN (ANALYZE, BUFFERS)`.
- **SQL Games Arcade:** Original story-driven SQL mysteries, fraud investigations, outage simulations, and index speedruns.

---

## Repository Structure

```text
QueryKraft/
├── .github/workflows/     # CI checks (lint, typecheck, test, build) & GitHub Pages deploy
├── curriculum/            # Curriculum-as-Code: tracks, Markdown lessons, exercises, solutions
├── datasets/              # Reusable real-world & deterministic SQL/Parquet datasets
├── case-studies/          # Real-world company scaling analyses & slow-query labs
├── games/                 # Story-driven SQL mysteries & arcade challenges
├── web/                   # Interactive Vite + React + TypeScript + PGlite web app
├── ROADMAP.md             # Full 9-track curriculum & step-by-step build milestones
├── CONTRIBUTING.md        # Guide for authoring lessons, datasets, case studies & games
└── LICENSE                # MIT License
```

---

## Quick Start (Local Development)

### Prerequisites
- **Node.js** `>= 20`
- **npm** `>= 10`

### Run the Web Playground

```bash
cd web
npm install
npm run dev
```

### Run Quality Checks

```bash
cd web
npm run lint
npm run typecheck
npm test
npm run build
```

---

## Learning & Build Philosophy

QueryKraft is built step-by-step using a **"learn in public"** workflow. Check [ROADMAP.md](./ROADMAP.md) to track completed modules and upcoming tracks.

## Acknowledgments

- Our original SQL Murder Mystery game is inspired by the classic open-source [SQL Murder Mystery](https://mystery.knightlab.com/) created by Joon Park and Cathy He at Northwestern University's Knight Lab.

## License

MIT — see [LICENSE](./LICENSE).
