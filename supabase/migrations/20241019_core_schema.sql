-- =====================================================
-- NOVAIMPACTENERGY E-COMMERCE DATABASE SCHEMA
-- Apple-Style Inverter Platform with Complete Checkout Flow
-- Using gen_random_uuid() for PostgreSQL 13+
-- =====================================================

-- =====================================================
-- CORE PRODUCT MANAGEMENT TABLES
-- =====================================================

-- CATEGORIES: Product categorization (extensible)
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) NOT NULL,
  slug VARCHAR(100) UNIQUE NOT NULL,
  description TEXT,
  parent_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  image_url TEXT,
  sort_order INT DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  meta_title VARCHAR(255),
  meta_description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- BRANDS: Product brands (extensible)
CREATE TABLE brands (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) NOT NULL,
  slug VARCHAR(100) UNIQUE NOT NULL,
  description TEXT,
  logo_url TEXT,
  website_url TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- PRODUCTS: Base product information (highly extensible)
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sku VARCHAR(100) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  description TEXT,
  short_description TEXT,
  base_price DECIMAL(12,2) NOT NULL,
  compare_at_price DECIMAL(12,2),
  cost_price DECIMAL(12,2),
  currency VARCHAR(3) DEFAULT 'NGN',
  
  -- Product Images & Media
  featured_image TEXT,
  gallery_images TEXT[],
  video_url TEXT,
  datasheet_url TEXT,
  manual_url TEXT,
  
  -- Categorization
  category_id UUID REFERENCES categories(id),
  brand_id UUID REFERENCES brands(id),
  product_type VARCHAR(50) DEFAULT 'configurable',
  
  -- Inventory & Stock
  track_inventory BOOLEAN DEFAULT true,
  stock_quantity INT DEFAULT 0,
  low_stock_threshold INT DEFAULT 5,
  allow_backorders BOOLEAN DEFAULT false,
  
  -- Physical Properties
  weight DECIMAL(8,3),
  dimensions JSONB,
  
  -- SEO & Marketing
  meta_title VARCHAR(255),
  meta_description TEXT,
  search_keywords TEXT[],
  tags TEXT[],
  
  -- Product Status
  is_active BOOLEAN DEFAULT true,
  is_featured BOOLEAN DEFAULT false,
  is_digital BOOLEAN DEFAULT false,
  requires_shipping BOOLEAN DEFAULT true,
  
  -- Extensible metadata
  custom_fields JSONB DEFAULT '{}',
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- CONFIG GROUPS: 8-step configuration system (extensible)
CREATE TABLE config_groups (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  name VARCHAR(100) NOT NULL,
  slug VARCHAR(100) NOT NULL,
  description TEXT,
  display_order INT NOT NULL,
  selection_type VARCHAR(20) NOT NULL DEFAULT 'radio',
  is_required BOOLEAN DEFAULT true,
  min_selections INT DEFAULT 1,
  max_selections INT DEFAULT 1,
  
  -- Help System
  help_text TEXT,
  help_video_url TEXT,
  
  -- Display Configuration
  display_style VARCHAR(20) DEFAULT 'tiles',
  columns_per_row INT DEFAULT 4,
  
  -- Conditional Logic
  show_conditions JSONB DEFAULT '{}',
  
  -- Extensible
  custom_fields JSONB DEFAULT '{}',
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- CONFIG OPTIONS: Individual configuration choices (extensible)
CREATE TABLE config_options (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  group_id UUID REFERENCES config_groups(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price_delta DECIMAL(10,2) DEFAULT 0,
  sku VARCHAR(50),
  
  -- Visual Elements
  image_url TEXT,
  icon_name VARCHAR(50),
  color_hex VARCHAR(7),
  
  -- Stock & Availability
  stock_quantity INT,
  is_available BOOLEAN DEFAULT true,
  availability_text VARCHAR(100),
  
  -- Display
  display_order INT NOT NULL,
  is_recommended BOOLEAN DEFAULT false,
  is_popular BOOLEAN DEFAULT false,
  badge_text VARCHAR(50),
  
  -- Specifications
  specifications JSONB DEFAULT '{}',
  metadata JSONB DEFAULT '{}',
  
  -- Extensible
  custom_fields JSONB DEFAULT '{}',
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- COMPATIBILITY RULES: Smart configuration logic
CREATE TABLE compatibility_rules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id),
  name VARCHAR(100) NOT NULL,
  description TEXT,
  
  -- Rule Logic
  condition_type VARCHAR(20) NOT NULL,
  condition_option_id UUID REFERENCES config_options(id),
  action VARCHAR(50) NOT NULL,
  target_option_id UUID REFERENCES config_options(id),
  
  -- Action Details
  message TEXT,
  price_adjustment DECIMAL(10,2) DEFAULT 0,
  priority INT DEFAULT 0,
  
  -- Extensible
  custom_data JSONB DEFAULT '{}',
  
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- BUNDLES: Pre-configured product packages
CREATE TABLE bundles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id),
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  description TEXT,
  bundle_price DECIMAL(10,2) NOT NULL,
  savings_amount DECIMAL(10,2),
  
  -- Marketing
  is_popular BOOLEAN DEFAULT false,
  is_featured BOOLEAN DEFAULT false,
  badge_text VARCHAR(50),
  
  -- Availability
  is_active BOOLEAN DEFAULT true,
  valid_from TIMESTAMP WITH TIME ZONE,
  valid_until TIMESTAMP WITH TIME ZONE,
  
  -- Extensible
  custom_fields JSONB DEFAULT '{}',
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- BUNDLE COMPONENTS: What's included in each bundle
CREATE TABLE bundle_components (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  bundle_id UUID REFERENCES bundles(id) ON DELETE CASCADE,
  option_id UUID REFERENCES config_options(id),
  quantity INT DEFAULT 1,
  sort_order INT DEFAULT 0
);

-- ACCESSORIES: Optional add-ons (extensible for any product type)
CREATE TABLE accessories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  sku VARCHAR(50),
  
  -- Visual
  image_url TEXT,
  
  -- Classification
  category VARCHAR(100),
  accessory_type VARCHAR(100),
  
  -- Recommendations
  is_installer_recommended BOOLEAN DEFAULT false,
  is_frequently_bought BOOLEAN DEFAULT false,
  
  -- Stock
  stock_quantity INT DEFAULT 0,
  is_available BOOLEAN DEFAULT true,
  
  -- Display
  sort_order INT DEFAULT 0,
  
  -- Extensible
  custom_fields JSONB DEFAULT '{}',
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- CUSTOMERS: Extended customer information
CREATE TABLE customers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  auth_user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  
  -- Personal Information
  email VARCHAR(255) UNIQUE NOT NULL,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  phone VARCHAR(50),
  date_of_birth DATE,
  
  -- Business Information (for B2B)
  company_name VARCHAR(255),
  tax_number VARCHAR(100),
  business_type VARCHAR(50) DEFAULT 'individual',
  
  -- Marketing
  accepts_marketing BOOLEAN DEFAULT false,
  marketing_preferences JSONB DEFAULT '{}',
  
  -- Customer Status
  customer_type VARCHAR(20) DEFAULT 'retail',
  credit_limit DECIMAL(10,2) DEFAULT 0,
  payment_terms VARCHAR(50) DEFAULT 'immediate',
  
  -- Extensible
  custom_fields JSONB DEFAULT '{}',
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ADDRESSES: Customer addresses (shipping, billing)
CREATE TABLE addresses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,
  
  -- Address Information
  type VARCHAR(20) NOT NULL,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  company VARCHAR(255),
  address_line_1 VARCHAR(255) NOT NULL,
  address_line_2 VARCHAR(255),
  city VARCHAR(100) NOT NULL,
  state VARCHAR(100) NOT NULL,
  postal_code VARCHAR(20),
  country VARCHAR(100) DEFAULT 'Nigeria',
  
  -- Contact
  phone VARCHAR(50),
  
  -- Status
  is_default BOOLEAN DEFAULT false,
  
  -- Geolocation (for delivery calculations)
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ORDERS: Complete order information with Apple-style checkout
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number VARCHAR(50) UNIQUE NOT NULL,
  customer_id UUID REFERENCES customers(id),
  
  -- Guest Checkout Support
  guest_email VARCHAR(255),
  guest_phone VARCHAR(50),
  
  -- Order Configuration
  configuration JSONB NOT NULL,
  
  -- Pricing
  subtotal DECIMAL(12,2) NOT NULL,
  tax_amount DECIMAL(12,2) DEFAULT 0,
  shipping_amount DECIMAL(12,2) DEFAULT 0,
  discount_amount DECIMAL(12,2) DEFAULT 0,
  total_amount DECIMAL(12,2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'NGN',
  
  -- Order Status
  status VARCHAR(50) DEFAULT 'pending',
  payment_status VARCHAR(50) DEFAULT 'pending',
  fulfillment_status VARCHAR(50) DEFAULT 'unfulfilled',
  
  -- Fulfillment Options
  fulfillment_method VARCHAR(20) NOT NULL,
  
  -- Shipping Information
  shipping_address JSONB,
  billing_address JSONB,
  
  -- Installation (for inverter systems)
  installation_requested BOOLEAN DEFAULT false,
  installation_address JSONB,
  installation_date DATE,
  installation_time_slot VARCHAR(50),
  installation_notes TEXT,
  
  -- Pickup Information
  pickup_location VARCHAR(255),
  pickup_date DATE,
  pickup_time_slot VARCHAR(50),
  pickup_contact_name VARCHAR(100),
  pickup_contact_phone VARCHAR(50),
  
  -- Payment Information
  payment_method VARCHAR(50),
  payment_reference VARCHAR(255),
  transaction_id VARCHAR(255),
  
  -- Marketing & Tracking
  source VARCHAR(100),
  utm_source VARCHAR(100),
  utm_medium VARCHAR(100),
  utm_campaign VARCHAR(100),
  referrer_url TEXT,
  
  -- Customer Communication
  notes TEXT,
  internal_notes TEXT,
  
  -- Dates
  processed_at TIMESTAMP WITH TIME ZONE,
  shipped_at TIMESTAMP WITH TIME ZONE,
  delivered_at TIMESTAMP WITH TIME ZONE,
  
  -- Extensible
  custom_fields JSONB DEFAULT '{}',
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ORDER ITEMS: Individual items within an order
CREATE TABLE order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  
  -- Product Information (snapshot at time of order)
  product_id UUID REFERENCES products(id),
  product_name VARCHAR(255) NOT NULL,
  product_sku VARCHAR(100),
  
  -- Configuration (if applicable)
  selected_options JSONB DEFAULT '{}',
  
  -- Pricing (at time of order)
  unit_price DECIMAL(10,2) NOT NULL,
  quantity INT NOT NULL DEFAULT 1,
  total_price DECIMAL(10,2) NOT NULL,
  
  -- Product snapshot (in case product changes)
  product_snapshot JSONB,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ADMIN ROLES: Permission system
CREATE TABLE admin_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id),
  role VARCHAR(50) DEFAULT 'editor',
  permissions JSONB DEFAULT '{}',
  
  -- Access Restrictions
  restricted_to_zones UUID[],
  restricted_to_products UUID[],
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- SYSTEM SETTINGS: Configurable system parameters
CREATE TABLE system_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key VARCHAR(100) UNIQUE NOT NULL,
  value JSONB NOT NULL,
  description TEXT,
  category VARCHAR(50),
  is_public BOOLEAN DEFAULT false,
  
  updated_by UUID REFERENCES auth.users(id),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- TRIGGERS FOR AUTOMATIC UPDATES
-- =====================================================

-- Function to update updated_at timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply updated_at triggers to all relevant tables
CREATE TRIGGER update_categories_updated_at BEFORE UPDATE ON categories FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_brands_updated_at BEFORE UPDATE ON brands FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON products FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_config_groups_updated_at BEFORE UPDATE ON config_groups FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_config_options_updated_at BEFORE UPDATE ON config_options FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to generate order numbers
CREATE OR REPLACE FUNCTION generate_order_number()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.order_number IS NULL OR NEW.order_number = '' THEN
        NEW.order_number := 'NIE-' || TO_CHAR(NOW(), 'YYYYMMDD') || '-' || LPAD((EXTRACT(EPOCH FROM NOW())::INT % 10000)::TEXT, 4, '0');
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply order number trigger
CREATE TRIGGER generate_order_number_trigger 
    BEFORE INSERT ON orders 
    FOR EACH ROW 
    EXECUTE FUNCTION generate_order_number();

-- =====================================================
-- INDEXES FOR PERFORMANCE
-- =====================================================

-- Products
CREATE INDEX idx_products_slug ON products(slug);
CREATE INDEX idx_products_sku ON products(sku);
CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_products_brand ON products(brand_id);
CREATE INDEX idx_products_active ON products(is_active);

-- Configuration
CREATE INDEX idx_config_groups_product ON config_groups(product_id);
CREATE INDEX idx_config_groups_order ON config_groups(display_order);
CREATE INDEX idx_config_options_group ON config_options(group_id);
CREATE INDEX idx_config_options_order ON config_options(display_order);

-- Orders
CREATE INDEX idx_orders_customer ON orders(customer_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_created ON orders(created_at);
CREATE INDEX idx_orders_number ON orders(order_number);

-- Customers
CREATE INDEX idx_customers_email ON customers(email);
CREATE INDEX idx_customers_auth_user ON customers(auth_user_id);

-- =====================================================
-- INITIAL SYSTEM SETTINGS
-- =====================================================

INSERT INTO system_settings (key, value, description, category, is_public) VALUES
('site_name', '"NovaImpact Energy"', 'Website name', 'general', true),
('site_description', '"Premium Solar Inverter Systems with Apple-style Configuration"', 'Site description', 'general', true),
('default_currency', '"NGN"', 'Default currency code', 'general', true),
('tax_rate', '0.075', 'Default tax rate (7.5% VAT)', 'general', false),
('free_shipping_threshold', '500000', 'Free shipping above this amount (NGN)', 'shipping', true);

-- =====================================================
-- SUCCESS MESSAGE
-- =====================================================
SELECT 'Core database schema created successfully! 🚀' as status;