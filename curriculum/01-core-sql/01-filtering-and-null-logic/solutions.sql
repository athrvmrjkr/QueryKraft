-- Solutions for 01-core-sql / 01-filtering-and-null-logic

-- Exercise 1: Null-safe exclusion filter
SELECT order_id, customer_email
FROM orders
WHERE status = 'paid'
  AND coupon_code IS DISTINCT FROM 'WELCOME10'
ORDER BY order_id ASC;

-- Exercise 2: Arithmetic with COALESCE
SELECT
  order_id,
  subtotal_cents - COALESCE(discount_cents, 0) AS net_cents
FROM orders
WHERE status = 'paid'
ORDER BY net_cents DESC;
