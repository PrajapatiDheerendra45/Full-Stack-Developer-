-- Create database (run this separately if needed)
-- CREATE DATABASE catalog_db;

-- Product Types table
CREATE TABLE IF NOT EXISTS product_types (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Products table
CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    product_type_id INTEGER REFERENCES product_types(id) ON DELETE CASCADE,
    images TEXT[], -- Array of image URLs
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Variants table
CREATE TABLE IF NOT EXISTS variants (
    id SERIAL PRIMARY KEY,
    product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
    sku VARCHAR(100) UNIQUE NOT NULL,
    size VARCHAR(50),
    color VARCHAR(50),
    price DECIMAL(10,2) NOT NULL,
    stock INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Add-ons table (for food items only)
CREATE TABLE IF NOT EXISTS add_ons (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    product_type_id INTEGER REFERENCES product_types(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert default product types
INSERT INTO product_types (name, description) VALUES
    ('Food', 'Food and beverage items with customizable add-ons'),
    ('Apparel', 'Clothing and fashion items'),
    ('Electronics', 'Electronic devices and accessories')
ON CONFLICT (name) DO NOTHING;

-- Insert sample add-ons for Food type
INSERT INTO add_ons (name, description, price, product_type_id) VALUES
    ('Extra Cheese', 'Additional cheese topping', 2.50, 1),
    ('Double Toppings', 'Double portion of toppings', 3.00, 1),
    ('Special Sauce', 'Premium sauce selection', 1.50, 1),
    ('Extra Large Size', 'Upgrade to extra large', 4.00, 1),
    ('Gluten Free', 'Gluten free option', 1.00, 1)
ON CONFLICT DO NOTHING;

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_products_type_id ON products(product_type_id);
CREATE INDEX IF NOT EXISTS idx_variants_product_id ON variants(product_id);
CREATE INDEX IF NOT EXISTS idx_addons_type_id ON add_ons(product_type_id); 