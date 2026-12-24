-- Solutions for 02-aggregations-and-joins / 01-relational-joins-and-traps

-- Exercise 1: Anti-join
SELECT c.customer_id, c.full_name
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.customer_id
WHERE o.order_id IS NULL
ORDER BY c.customer_id ASC;

-- Exercise 2: Preserve LEFT JOIN while filtering right table
SELECT
  c.customer_id,
  c.full_name,
  COUNT(o.order_id) AS paid_order_count
FROM customers c
LEFT JOIN orders o
  ON o.customer_id = c.customer_id
  AND o.status = 'paid'
GROUP BY c.customer_id, c.full_name
ORDER BY c.customer_id ASC;
