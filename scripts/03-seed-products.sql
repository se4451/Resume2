-- Seed products for MegaShop
WITH category_ids AS (
  SELECT name, id FROM categories
)
INSERT INTO products (
  name, slug, description, short_description, sku, price, compare_price, 
  category_id, brand, stock_quantity, is_active, is_featured, images, specifications
) VALUES
-- Smartphones
(
  'Samsung Galaxy S24 Ultra', 'samsung-galaxy-s24-ultra',
  'The most advanced Galaxy smartphone with AI-powered features, professional-grade camera system, and S Pen integration.',
  'Premium flagship smartphone with 200MP camera and S Pen',
  'SAMS24U-256-BLK', 1199.99, 1299.99,
  (SELECT id FROM category_ids WHERE name = 'Smartphones'),
  'Samsung', 50, true, true,
  '["/samsung-galaxy-s24-ultra.png"]',
  '{"display": "6.8 inch Dynamic AMOLED", "storage": "256GB", "ram": "12GB", "camera": "200MP + 50MP + 12MP + 10MP", "battery": "5000mAh"}'
),
(
  'iPhone 15 Pro Max', 'iphone-15-pro-max',
  'The ultimate iPhone with titanium design, A17 Pro chip, and advanced camera system with 5x telephoto zoom.',
  'Premium iPhone with titanium build and A17 Pro chip',
  'APPL15PM-256-TIT', 1199.99, 1299.99,
  (SELECT id FROM category_ids WHERE name = 'Smartphones'),
  'Apple', 45, true, true,
  '["/placeholder.svg?height=400&width=400"]',
  '{"display": "6.7 inch Super Retina XDR", "storage": "256GB", "chip": "A17 Pro", "camera": "48MP + 12MP + 12MP", "battery": "Up to 29 hours video"}'
),

-- Laptops
(
  'MacBook Pro 16-inch M3 Max', 'macbook-pro-16-m3-max',
  'The most powerful MacBook Pro ever with M3 Max chip, stunning Liquid Retina XDR display, and all-day battery life.',
  'Professional laptop with M3 Max chip and 16-inch display',
  'APPLMBP16-M3MAX-1TB', 3999.99, 4299.99,
  (SELECT id FROM category_ids WHERE name = 'Laptops'),
  'Apple', 25, true, true,
  '["/placeholder.svg?height=400&width=400"]',
  '{"display": "16.2 inch Liquid Retina XDR", "processor": "Apple M3 Max", "memory": "36GB", "storage": "1TB SSD", "battery": "Up to 22 hours"}'
),
(
  'Dell XPS 15 OLED', 'dell-xps-15-oled',
  'Premium laptop with stunning 15.6-inch OLED display, Intel Core i7 processor, and NVIDIA RTX graphics.',
  'Premium laptop with OLED display and RTX graphics',
  'DELLXPS15-OLED-1TB', 2499.99, 2699.99,
  (SELECT id FROM category_ids WHERE name = 'Laptops'),
  'Dell', 30, true, true,
  '["/placeholder.svg?height=400&width=400"]',
  '{"display": "15.6 inch OLED 3.5K", "processor": "Intel Core i7-13700H", "memory": "32GB", "storage": "1TB SSD", "graphics": "NVIDIA RTX 4060"}'
),

-- Gaming
(
  'PlayStation 5 Pro', 'playstation-5-pro',
  'The most advanced PlayStation console with enhanced performance, ray tracing, and 8K gaming support.',
  'Next-gen gaming console with enhanced performance',
  'SONYPS5PRO-1TB', 699.99, 799.99,
  (SELECT id FROM category_ids WHERE name = 'Gaming'),
  'Sony', 40, true, true,
  '["/placeholder.svg?height=400&width=400"]',
  '{"cpu": "AMD Zen 2", "gpu": "AMD RDNA 3", "memory": "16GB GDDR6", "storage": "1TB SSD", "resolution": "Up to 8K"}'
),
(
  'Xbox Series X', 'xbox-series-x',
  'The fastest, most powerful Xbox ever with 12 teraflops of processing power and Quick Resume technology.',
  'Powerful gaming console with 12 teraflops GPU',
  'MSFTXBX-1TB-BLK', 499.99, 599.99,
  (SELECT id FROM category_ids WHERE name = 'Gaming'),
  'Microsoft', 35, true, true,
  '["/placeholder.svg?height=400&width=400"]',
  '{"cpu": "AMD Zen 2", "gpu": "12 teraflops RDNA 2", "memory": "16GB GDDR6", "storage": "1TB SSD", "resolution": "Up to 4K 120fps"}'
),

-- Audio
(
  'Sony WH-1000XM5', 'sony-wh-1000xm5',
  'Industry-leading noise canceling headphones with exceptional sound quality and 30-hour battery life.',
  'Premium noise-canceling headphones',
  'SONYWH1000XM5-BLK', 399.99, 449.99,
  (SELECT id FROM category_ids WHERE name = 'Audio'),
  'Sony', 60, true, true,
  '["/placeholder.svg?height=400&width=400"]',
  '{"type": "Over-ear", "noise_canceling": "Yes", "battery": "30 hours", "connectivity": "Bluetooth 5.2", "weight": "250g"}'
),
(
  'AirPods Pro 2nd Gen', 'airpods-pro-2nd-gen',
  'Advanced noise cancellation, Adaptive Transparency, and personalized Spatial Audio with MagSafe charging.',
  'Premium wireless earbuds with noise cancellation',
  'APPLAPRO2-WHT', 249.99, 279.99,
  (SELECT id FROM category_ids WHERE name = 'Audio'),
  'Apple', 80, true, true,
  '["/placeholder.svg?height=400&width=400"]',
  '{"type": "In-ear", "noise_canceling": "Yes", "battery": "6 hours + 24 hours case", "connectivity": "Bluetooth", "features": "Spatial Audio"}'
)
ON CONFLICT (slug) DO NOTHING;
