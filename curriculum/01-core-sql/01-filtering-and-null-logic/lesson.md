# Filtering & Three-Valued `NULL` Logic

Most SQL bugs in production aren't syntax errors—they are **silent logic bugs** caused by misunderstanding how `NULL` behaves.

In PostgreSQL (and standard SQL), comparisons don't return `TRUE` or `FALSE`. They return **three-valued logic**: `TRUE`, `FALSE`, or `UNKNOWN`.

---

## 1. Why `= NULL` Never Works

In SQL, `NULL` does not mean `0` or `""` (empty string). It means **"missing or unknown value"**.

If you ask PostgreSQL:
- `NULL = NULL` $\rightarrow$ `UNKNOWN` (treated as false in `WHERE`)
- `NULL != 'paid'` $\rightarrow$ `UNKNOWN` (also treated as false in `WHERE`!)

```sql
-- WRONG: Returns 0 rows!
SELECT * FROM orders WHERE coupon_code = NULL;

-- RIGHT: Always use IS NULL / IS NOT NULL
SELECT * FROM orders WHERE coupon_code IS NULL;
```

---

## 2. The Silent `!=` Exclusion Trap

Suppose you want every order whose `coupon_code` is **not** `'WELCOME10'`.

If you write:

```sql
SELECT order_id, coupon_code
FROM orders
WHERE coupon_code != 'WELCOME10';
```

PostgreSQL **quietly drops** every order where `coupon_code IS NULL`! Because `NULL != 'WELCOME10'` evaluates to `UNKNOWN`.

### Two Clean Fixes in PostgreSQL:
1. Explicit check: `WHERE coupon_code != 'WELCOME10' OR coupon_code IS NULL`
2. Standard SQL null-safe comparison: `WHERE coupon_code IS DISTINCT FROM 'WELCOME10'`

---

## 3. Turning `NULL` into Safe Defaults with `COALESCE`

`COALESCE(val1, val2, ...)` returns the first non-`NULL` argument. It is essential for calculations—because `100 - NULL` equals `NULL`!

```sql
SELECT
  order_id,
  subtotal_cents - COALESCE(discount_cents, 0) AS net_cents
FROM orders;
```

---

## Try the Exercises

Switch to the interactive PostgreSQL sandbox on the right to inspect the `orders` table and solve both challenges.
