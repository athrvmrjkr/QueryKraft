# QueryKraft Roadmap & Curriculum Syllabus

QueryKraft is built **step-by-step** alongside learning each topic. Tracks combine **concepts**, **visual diagrams**, **interactive PGlite/DuckDB labs**, **real-world datasets**, and **story-driven challenges**.

---

## Platform Engineering Phases

- [x] **Phase 0 — Repository & Standards Setup:** Monorepo layout, MIT license, CI/CD workflows, Curriculum-as-Code spec.
- [x] **Phase 1 — Interactive Playground MVP:** Vite + React + TypeScript + Tailwind + CodeMirror 6 + in-browser **PGlite** (PostgreSQL WASM) runner, schema inspector, and deterministic exercise grader.
- [ ] **Phase 2 — Multi-Dialect & Diagrams Engine:** Add Mermaid.js live diagram renderer (ERDs, DFDs, Sequence diagrams), dialect comparison tabs, and lazy-loaded **DuckDB-Wasm** + **sql.js** engines.
- [ ] **Phase 3 — Normalization & Query-Plan Visualizers:** Add DDL/Foreign-Key/Lossless-Join automated grader for Normalization labs + visual `EXPLAIN (ANALYZE, BUFFERS)` plan tree.
- [ ] **Phase 4 — AI Vector & Analytics Datasets:** Bundle compressed Parquet datasets + pre-computed vector embeddings for `pgvector` hybrid search labs.
- [ ] **Phase 5 — Games Arcade UI:** Story case-file interface, evidence tracker, and unlockable clues.

---

## Learning Curriculum (Tracks 0–9)

### Track 0: The SQL Ecosystem, Dialects & Tooling Guide
- [ ] OLTP vs. OLAP vs. Embedded vs. Vector Databases
- [ ] Dialect & Engine Deep-Dive: PostgreSQL, MySQL, SQLite, DuckDB, SQL Server, Snowflake, BigQuery, ClickHouse
- [ ] Decision Matrix: Choosing the right stack for personal projects vs. startups vs. enterprise
- [ ] Tooling Ecosystem: `psql`, DBeaver, pgAdmin, Prisma/Drizzle/Alembic, `dbt`, `PgBouncer`
- [ ] Interactive Dialect Translator Cheat Sheet

### Track 1: Core SQL Foundations
- [x] `SELECT`, `WHERE`, `ORDER BY`, `LIMIT`, and Three-Valued `NULL` Logic (Starter Module)
- [ ] Filtering patterns, `DISTINCT`, string/date functions, and type casting

### Track 2: Aggregations & Relational Joins
- [ ] `GROUP BY`, `HAVING`, and conditional aggregation (`CASE WHEN` / `FILTER`)
- [x] Relational `JOIN`s (`INNER`, `LEFT`, `RIGHT`, `FULL`, `CROSS`, Self-Joins) & Row-Multiplication Traps (Starter Module)
- [ ] Set operations (`UNION`, `INTERSECT`, `EXCEPT`)

### Track 3: Advanced SQL
- [ ] Subqueries (Scalar, Correlated) vs. `EXISTS` vs. `IN` NULL traps
- [ ] Common Table Expressions (`WITH`) & **Recursive CTEs** (trees, org charts, graphs)
- [ ] **Window Functions:** `ROW_NUMBER`, `RANK`, `DENSE_RANK`, `LAG`, `LEAD`, `FIRST_VALUE`, rolling frames (`ROWS BETWEEN`)
- [ ] `LATERAL` joins, `GROUPING SETS`, `ROLLUP`, `CUBE`

### Track 4: Visual Modeling, Database Theory & Design
- [ ] **Building ERDs** (Conceptual/Logical/Physical, Crow's Foot notation, `1:1`, `1:N`, `M:N`, DBML & Mermaid)
- [ ] **Building DFDs** (Level 0 Context, Level 1/2 Data Flows, avoiding flowchart mistakes) & **Sequence / Architecture Diagrams**
- [ ] **Normalization Studio (Hands-On Mega-Table Refactoring):** `1NF`, `2NF`, `3NF`, `BCNF`, `4NF`, `5NF`, `6NF`, `DKNF` + intentional denormalization
- [ ] **ACID & Concurrency:** Transactions, Isolation Levels (Dirty/Non-Repeatable/Phantom Reads), MVCC, Locks & Deadlocks

### Track 5: Performance, Indexing & Internals
- [ ] Storage Internals: Heap pages, tuples, sequential vs. index scans
- [ ] Index Structures: B-Tree (composite column order), Hash, GIN, GiST, Partial & Covering (`INCLUDE`) indexes
- [ ] Reading `EXPLAIN (ANALYZE, BUFFERS)` + 300k-Row Slow-Query Lab
- [ ] Sargable queries, N+1 elimination, and Table Partitioning

### Track 6: Analytics with SQL
- [ ] Star & Snowflake Schemas (Fact vs. Dimension modeling)
- [ ] Cohort Retention & Churn Analysis
- [ ] Conversion Funnels & Attribution
- [ ] MoM / YoY Growth, Rolling Metrics, RFM Segmentation, and Gaps & Islands
- [ ] Analytical SQL at speed with **DuckDB**

### Track 7: Modern AI & SQL
- [ ] `JSONB` querying, indexing, and hybrid relational/document schemas
- [ ] Full-Text Search (`tsvector`, `tsquery`, ranking)
- [ ] **Vector Search (`pgvector`):** Cosine/L2/Inner Product, HNSW vs. IVFFlat, **Hybrid Search** (BM25 + Vectors + RRF)
- [ ] LLM Evaluation, Prompt Tracing & Token-Cost Observability in SQL
- [ ] Feature Engineering & Text-to-SQL Agent Guardrails

### Track 8: Real-World Company Case Studies & Large-DB Labs
- [ ] High-Scale PostgreSQL: Sharding, Read Replicas & Connection Pooling (Instagram / Discord / Notion patterns)
- [ ] Zero-Downtime Schema Migrations & Lock Contention (Figma / Stripe patterns)
- [ ] N+1 Storms & Query Tuning Under Load (Shopify / Uber patterns)
- [ ] Open-Dataset Slow-Query Diagnosis Labs

### Track 9: SQL Games Arcade
- [ ] **Midnight at Meridian Tech** — Original SQL Murder Mystery (crediting Knight Lab's original SQL Murder Mystery)
- [ ] **Follow the Ledger** — FinTech fraud & money-laundering trace
- [ ] **500 Internal Server Error** — 3 AM production outage forensics
- [ ] **Blackout on Station Kepler-9** — Sci-fi survival telemetry & gaps-and-islands mystery
- [ ] **Beat the 10ms SLA** — Index & query optimization speedrun
