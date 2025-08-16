-- Create sample orders for demonstration
WITH sample_user AS (
  SELECT id FROM users WHERE email = 'customer@example.com' LIMIT 1
),
sample_products AS (
  SELECT id, name, price FROM products LIMIT 3
)
INSERT INTO orders (
  order_number, user_id, status, payment_status, payment_method,
  subtotal, tax_amount, shipping_amount, total_amount,
  shipping_address, billing_address, shipping_method
)
SELECT 
  'ORD-' || LPAD((ROW_NUMBER() OVER())::text, 6, '0'),
  sample_user.id,
  CASE (ROW_NUMBER() OVER()) % 4
    WHEN 0 THEN 'delivered'
    WHEN 1 THEN 'shipped'
    WHEN 2 THEN 'processing'
    ELSE 'confirmed'
  END,
  'paid',
  'stripe',
  1299.99,
  104.00,
  15.99,
  1419.98,
  '{"first_name": "John", "last_name": "Customer", "address_line_1": "123 Main St", "city": "New York", "state": "NY", "postal_code": "10001", "country": "United States"}',
  '{"first_name": "John", "last_name": "Customer", "address_line_1": "123 Main St", "city": "New York", "state": "NY", "postal_code": "10001", "country": "United States"}',
  'standard'
FROM sample_user, generate_series(1, 5)
ON CONFLICT (order_number) DO NOTHING;
