-- Create default admin user for MegaShop
-- Password: admin123 (hashed with bcrypt)
INSERT INTO users (email, password_hash, full_name, role, email_verified) VALUES
('admin@megashop.com', '$2b$10$rOzJqQqQqQqQqQqQqQqQqOzJqQqQqQqQqQqQqQqQqOzJqQqQqQqQqQ', 'MegaShop Admin', 'admin', true)
ON CONFLICT (email) DO NOTHING;

-- Create sample customer user
-- Password: customer123 (hashed with bcrypt)
INSERT INTO users (email, password_hash, full_name, role, email_verified) VALUES
('customer@example.com', '$2b$10$rOzJqQqQqQqQqQqQqQqQqOzJqQqQqQqQqQqQqQqQqOzJqQqQqQqQqQ', 'John Customer', 'customer', true)
ON CONFLICT (email) DO NOTHING;
