# Case Study: [Company / System Name]

- **Primary Technology:** PostgreSQL / DuckDB / Vitess / etc.
- **Core Problem:** (e.g., Write amplification, lock contention during migrations, N+1 query storm)
- **Original Engineering Source:** [Link to official blog post / talk]

## 1. Context & Scale
Describe traffic volume, data size, and why the naive SQL approach started failing.

## 2. Root Cause (SQL & Internals)
Explain the underlying database mechanics (locks, B-Tree bloat, sequential scans, connection limits).

## 3. How They Solved It
Break down the trade-offs, schema changes, and architecture shifts.

## 4. Interactive Lab Connection
Link or describe the matching QueryKraft sandbox exercise that lets learners reproduce the bottleneck locally.
