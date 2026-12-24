# Relational `JOIN`s & Anti-Join Traps

Knowing `INNER JOIN` vs `LEFT JOIN` syntax is easy. Avoiding **accidental row multiplication** and **broken `LEFT JOIN` filters** is what separates production-ready SQL from buggy dashboards.

---

## 1. The Anti-Join Pattern (`LEFT JOIN` + `IS NULL`)

How do you find customers who have **never** placed an order?

1. Start from `customers` with a `LEFT JOIN` to `orders`.
2. Any customer with zero orders gets `NULL` in every column of `orders`.
3. Filter with `WHERE o.order_id IS NULL`.

```sql
SELECT c.customer_id, c.full_name
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.customer_id
WHERE o.order_id IS NULL;
```

---

## 2. The Classic `LEFT JOIN` + `WHERE` Trap

Suppose you want **all customers**, alongside their count of `'paid'` orders (showing `0` if they have none).

**The bug:** putting `o.status = 'paid'` inside the `WHERE` clause:

```sql
-- WRONG: Turns your LEFT JOIN into an INNER JOIN!
SELECT c.full_name, COUNT(o.order_id) AS paid_orders
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.customer_id
WHERE o.status = 'paid'
GROUP BY c.customer_id, c.full_name;
```

Why? Because customers with no orders have `o.status = NULL`, and `WHERE NULL = 'paid'` eliminates them!

**The fix:** Put the filter on the joined table inside the **`ON` clause**:

```sql
SELECT c.full_name, COUNT(o.order_id) AS paid_orders
FROM customers c
LEFT JOIN orders o
  ON o.customer_id = c.customer_id
  AND o.status = 'paid'
GROUP BY c.customer_id, c.full_name;
```

---

## Try the Exercises

Practice both patterns on the `customers`, `orders`, and `order_items` tables on the right.
