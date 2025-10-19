-- =====================================================
-- ROW LEVEL SECURITY (RLS) POLICIES - FINAL
-- NovaImpact Energy - Complete Security Configuration
-- =====================================================

-- =====================================================
-- ENABLE RLS ON ALL TABLES
-- =====================================================

ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE brands ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE config_groups ENABLE ROW LEVEL SECURITY;
ALTER TABLE config_options ENABLE ROW LEVEL SECURITY;
ALTER TABLE compatibility_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE bundles ENABLE ROW LEVEL SECURITY;
ALTER TABLE bundle_components ENABLE ROW LEVEL SECURITY;
ALTER TABLE accessories ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE system_settings ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- HELPER FUNCTIONS FOR ROLE CHECKING
-- =====================================================

-- Check if user is admin (any admin role)
CREATE OR REPLACE FUNCTION is_admin(user_id UUID DEFAULT auth.uid())
RETURNS BOOLEAN
LANGUAGE plpgsql SECURITY DEFINER
AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM admin_roles 
    WHERE admin_roles.user_id = COALESCE($1, auth.uid())
    AND role IN ('super_admin', 'admin', 'editor')
  );
END;
$$;

-- =====================================================
-- PUBLIC READ POLICIES (Anyone can view products)
-- =====================================================

-- Categories: Public read for active categories
CREATE POLICY "Public can view active categories"
ON categories FOR SELECT
USING (is_active = true);

-- Brands: Public read for active brands
CREATE POLICY "Public can view active brands"
ON brands FOR SELECT
USING (is_active = true);

-- Products: Public read for active products
CREATE POLICY "Public can view active products"
ON products FOR SELECT
USING (is_active = true);

-- Config Groups: Public read (for product configuration)
CREATE POLICY "Public can view config groups"
ON config_groups FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM products 
    WHERE products.id = config_groups.product_id 
    AND products.is_active = true
  )
);

-- Config Options: Public read (for product configuration)
CREATE POLICY "Public can view config options"
ON config_options FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM config_groups cg
    JOIN products p ON p.id = cg.product_id
    WHERE cg.id = config_options.group_id 
    AND p.is_active = true
  )
);

-- Bundles: Public read for active bundles
CREATE POLICY "Public can view active bundles"
ON bundles FOR SELECT
USING (
  is_active = true AND
  EXISTS (
    SELECT 1 FROM products 
    WHERE products.id = bundles.product_id 
    AND products.is_active = true
  )
);

-- Accessories: Public read for available accessories
CREATE POLICY "Public can view available accessories"
ON accessories FOR SELECT
USING (
  is_available = true AND
  EXISTS (
    SELECT 1 FROM products 
    WHERE products.id = accessories.product_id 
    AND products.is_active = true
  )
);

-- System Settings: Public read for public settings only
CREATE POLICY "Public can view public settings"
ON system_settings FOR SELECT
USING (is_public = true);

-- =====================================================
-- CUSTOMER POLICIES (Own data only)
-- =====================================================

-- Customers: Users can manage their own profile
CREATE POLICY "Users can view own customer profile"
ON customers FOR SELECT
USING (auth_user_id = auth.uid() OR email = auth.email());

CREATE POLICY "Users can update own customer profile"
ON customers FOR UPDATE
USING (auth_user_id = auth.uid() OR email = auth.email());

CREATE POLICY "Users can insert own customer profile"
ON customers FOR INSERT
WITH CHECK (auth_user_id = auth.uid() OR email = auth.email());

-- Orders: Users can view their own orders
CREATE POLICY "Users can view own orders"
ON orders FOR SELECT
USING (
  (customer_id IS NOT NULL AND EXISTS (
    SELECT 1 FROM customers c 
    WHERE c.id = orders.customer_id 
    AND (c.auth_user_id = auth.uid() OR c.email = auth.email())
  )) OR 
  guest_email = auth.email() OR
  is_admin()
);

CREATE POLICY "Users can insert own orders"
ON orders FOR INSERT
WITH CHECK (
  (customer_id IS NOT NULL AND EXISTS (
    SELECT 1 FROM customers c 
    WHERE c.id = orders.customer_id 
    AND (c.auth_user_id = auth.uid() OR c.email = auth.email())
  )) OR 
  guest_email = auth.email() OR
  is_admin()
);

-- =====================================================
-- ADMIN-ONLY POLICIES (Full CRUD access)
-- =====================================================

-- Products: Admin full access
CREATE POLICY "Admins can manage products"
ON products FOR ALL
USING (is_admin())
WITH CHECK (is_admin());

-- Config Groups: Admin full access
CREATE POLICY "Admins can manage config groups"
ON config_groups FOR ALL
USING (is_admin())
WITH CHECK (is_admin());

-- Config Options: Admin full access
CREATE POLICY "Admins can manage config options"
ON config_options FOR ALL
USING (is_admin())
WITH CHECK (is_admin());

-- Orders: Admins can update orders
CREATE POLICY "Admins can update orders"
ON orders FOR UPDATE
USING (is_admin());

-- System Settings: Admin access
CREATE POLICY "Admins can manage settings"
ON system_settings FOR ALL
USING (is_admin())
WITH CHECK (is_admin());

-- Admin Roles: View only for now
CREATE POLICY "Admins can view admin roles"
ON admin_roles FOR SELECT
USING (is_admin());

-- =====================================================
-- SUCCESS MESSAGE
-- =====================================================
SELECT 'Row Level Security configured successfully! 🔒' as status;