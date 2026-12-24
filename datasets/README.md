# QueryKraft Datasets

Shared, realistic, open-license datasets live here so multiple modules, case studies, and tuning labs can reuse them without inflating bundle sizes.

## Planned Datasets

| Dataset | Format | Target Track | Notes |
| :--- | :--- | :--- | :--- |
| `saas-orders-mini` | Inline SQL | Track 1–2 | Starter schema for Core SQL & Joins |
| `olist-ecommerce` | Parquet / SQL | Track 4, 6 | 8 normalized tables (cohorts, funnels, normalization) |
| `nyc-trips-300k` | Deterministic `generate_series` | Track 5, 8 | Large-table B-Tree & `EXPLAIN ANALYZE` lab |
| `hn-threads` | SQL / JSONB | Track 3, 7 | Recursive CTEs & Full-Text Search |
| `ai-docs-vectors` | Parquet + precomputed embeddings | Track 7 | `pgvector` hybrid search & LLM evals |
