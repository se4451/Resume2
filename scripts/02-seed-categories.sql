-- Seed categories for MegaShop
INSERT INTO categories (name, slug, description, image_url, sort_order) VALUES
('Electronics', 'electronics', 'Latest electronic devices and gadgets', '/placeholder.svg?height=200&width=300', 1),
('Smartphones', 'smartphones', 'Latest smartphones and mobile devices', '/placeholder.svg?height=200&width=300', 2),
('Laptops', 'laptops', 'High-performance laptops and notebooks', '/placeholder.svg?height=200&width=300', 3),
('Gaming', 'gaming', 'Gaming consoles, accessories, and peripherals', '/placeholder.svg?height=200&width=300', 4),
('Audio', 'audio', 'Headphones, speakers, and audio equipment', '/placeholder.svg?height=200&width=300', 5),
('Wearables', 'wearables', 'Smartwatches and fitness trackers', '/placeholder.svg?height=200&width=300', 6),
('Home & Garden', 'home-garden', 'Home appliances and garden equipment', '/placeholder.svg?height=200&width=300', 7),
('Fashion', 'fashion', 'Clothing, shoes, and accessories', '/placeholder.svg?height=200&width=300', 8)
ON CONFLICT (slug) DO NOTHING;
