// =====================================================
// DATABASE TYPES - Generated from Supabase Schema
// =====================================================

export interface Database {
  public: {
    Tables: {
      products: {
        Row: Product;
        Insert: Omit<Product, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<Product, 'id' | 'created_at' | 'updated_at'>>;
      };
      config_groups: {
        Row: ConfigGroup;
        Insert: Omit<ConfigGroup, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<ConfigGroup, 'id' | 'created_at' | 'updated_at'>>;
      };
      config_options: {
        Row: ConfigOption;
        Insert: Omit<ConfigOption, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<ConfigOption, 'id' | 'created_at' | 'updated_at'>>;
      };
      orders: {
        Row: Order;
        Insert: Omit<Order, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<Order, 'id' | 'created_at' | 'updated_at'>>;
      };
      customers: {
        Row: Customer;
        Insert: Omit<Customer, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<Customer, 'id' | 'created_at' | 'updated_at'>>;
      };
    };
  };
}

// =====================================================
// CORE ENTITY TYPES
// =====================================================

export interface Product {
  id: string;
  sku: string;
  name: string;
  slug: string;
  description?: string;
  short_description?: string;
  base_price: number;
  compare_at_price?: number;
  currency: string;
  
  // Images & Media
  featured_image?: string;
  gallery_images?: string[];
  video_url?: string;
  datasheet_url?: string;
  
  // Categorization
  category_id?: string;
  brand_id?: string;
  product_type: 'simple' | 'configurable' | 'bundle';
  
  // Inventory
  track_inventory: boolean;
  stock_quantity: number;
  low_stock_threshold: number;
  allow_backorders: boolean;
  
  // Physical Properties
  weight?: number;
  dimensions?: {
    length: number;
    width: number;
    height: number;
    unit: string;
  };
  
  // Status
  is_active: boolean;
  is_featured: boolean;
  requires_shipping: boolean;
  
  // Extensible
  custom_fields: Record<string, any>;
  
  // Timestamps
  created_at: string;
  updated_at: string;
}

export interface ConfigGroup {
  id: string;
  product_id: string;
  name: string;
  slug: string;
  description?: string;
  display_order: number;
  selection_type: 'radio' | 'checkbox' | 'dropdown';
  is_required: boolean;
  min_selections: number;
  max_selections: number;
  
  // Help System
  help_text?: string;
  help_video_url?: string;
  
  // Display
  display_style: 'tiles' | 'list' | 'dropdown';
  columns_per_row: number;
  
  // Conditional Logic
  show_conditions: Record<string, any>;
  
  // Relations
  options?: ConfigOption[];
  
  // Extensible
  custom_fields: Record<string, any>;
  
  // Timestamps
  created_at: string;
  updated_at: string;
}

export interface ConfigOption {
  id: string;
  group_id: string;
  name: string;
  description?: string;
  price_delta: number;
  sku?: string;
  
  // Visual
  image_url?: string;
  icon_name?: string;
  color_hex?: string;
  
  // Availability
  stock_quantity?: number;
  is_available: boolean;
  availability_text?: string;
  
  // Display
  display_order: number;
  is_recommended: boolean;
  is_popular: boolean;
  badge_text?: string;
  
  // Specifications
  specifications: Record<string, any>;
  metadata: Record<string, any>;
  
  // Extensible
  custom_fields: Record<string, any>;
  
  // Timestamps
  created_at: string;
  updated_at: string;
}

export interface Order {
  id: string;
  order_number: string;
  customer_id?: string;
  
  // Guest Checkout
  guest_email?: string;
  guest_phone?: string;
  
  // Configuration
  configuration: ProductConfiguration;
  
  // Pricing
  subtotal: number;
  tax_amount: number;
  shipping_amount: number;
  discount_amount: number;
  total_amount: number;
  currency: string;
  
  // Status
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  payment_status: 'pending' | 'paid' | 'failed' | 'refunded';
  fulfillment_status: 'unfulfilled' | 'partial' | 'fulfilled';
  
  // Fulfillment
  fulfillment_method: 'delivery' | 'pickup' | 'installation';
  
  // Addresses
  shipping_address?: Address;
  billing_address?: Address;
  
  // Installation
  installation_requested: boolean;
  installation_address?: Address;
  installation_date?: string;
  installation_time_slot?: string;
  installation_notes?: string;
  
  // Payment
  payment_method?: string;
  payment_reference?: string;
  transaction_id?: string;
  
  // Tracking
  source?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  
  // Notes
  notes?: string;
  internal_notes?: string;
  
  // Timestamps
  processed_at?: string;
  shipped_at?: string;
  delivered_at?: string;
  created_at: string;
  updated_at: string;
}

export interface Customer {
  id: string;
  auth_user_id?: string;
  email: string;
  first_name?: string;
  last_name?: string;
  phone?: string;
  
  // Business
  company_name?: string;
  business_type: 'individual' | 'business' | 'government';
  
  // Marketing
  accepts_marketing: boolean;
  
  // Status
  customer_type: 'retail' | 'wholesale' | 'vip';
  
  // Extensible
  custom_fields: Record<string, any>;
  
  // Timestamps
  created_at: string;
  updated_at: string;
}

// =====================================================
// CONFIGURATION & CART TYPES
// =====================================================

export interface ProductConfiguration {
  product_id: string;
  selected_options: Record<string, string | string[]>; // group_id -> option_id(s)
  accessories: Array<{
    accessory_id: string;
    quantity: number;
  }>;
  calculated_price: number;
  base_price: number;
  options_total: number;
  accessories_total: number;
}

export interface CartItem {
  id: string;
  product_id: string;
  product_name: string;
  product_image?: string;
  configuration: ProductConfiguration;
  quantity: number;
  unit_price: number;
  total_price: number;
}

export interface Address {
  id?: string;
  type: 'shipping' | 'billing' | 'installation';
  first_name: string;
  last_name: string;
  company?: string;
  address_line_1: string;
  address_line_2?: string;
  city: string;
  state: string;
  postal_code?: string;
  country: string;
  phone?: string;
  is_default?: boolean;
}

// =====================================================
// UI & COMPONENT TYPES
// =====================================================

export interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  content: string;
  videoUrl?: string;
}

export interface ConfigGroupProps {
  group: ConfigGroup;
  selectedOptions: string | string[];
  onSelectionChange: (groupId: string, optionIds: string | string[]) => void;
  priceCalculator: (optionId: string) => number;
}

export interface ConfigOptionProps {
  option: ConfigOption;
  isSelected: boolean;
  onSelect: (optionId: string) => void;
  calculatedPrice: number;
  selectionType: 'radio' | 'checkbox' | 'dropdown';
}

// =====================================================
// API RESPONSE TYPES
// =====================================================

export interface ApiResponse<T> {
  data: T | null;
  error: string | null;
  success: boolean;
}

export interface ProductWithConfiguration extends Product {
  config_groups: ConfigGroup[];
  accessories: Accessory[];
  bundles: Bundle[];
}

export interface Accessory {
  id: string;
  product_id: string;
  name: string;
  description?: string;
  price: number;
  sku?: string;
  image_url?: string;
  category?: string;
  is_installer_recommended: boolean;
  is_frequently_bought: boolean;
  stock_quantity: number;
  is_available: boolean;
  created_at: string;
  updated_at: string;
}

export interface Bundle {
  id: string;
  product_id: string;
  name: string;
  slug: string;
  description?: string;
  bundle_price: number;
  savings_amount?: number;
  is_popular: boolean;
  is_featured: boolean;
  badge_text?: string;
  components: BundleComponent[];
  created_at: string;
  updated_at: string;
}

export interface BundleComponent {
  id: string;
  bundle_id: string;
  option_id: string;
  quantity: number;
  sort_order: number;
}

// =====================================================
// FORM & VALIDATION TYPES
// =====================================================

export interface CheckoutForm {
  customer: {
    email: string;
    first_name: string;
    last_name: string;
    phone: string;
  };
  shipping_address: Address;
  billing_address?: Address;
  use_same_address: boolean;
  fulfillment_method: 'delivery' | 'pickup' | 'installation';
  installation_options?: {
    requested: boolean;
    date?: string;
    time_slot?: string;
    notes?: string;
  };
  payment_method: 'card' | 'bank_transfer';
  accepts_terms: boolean;
  accepts_marketing: boolean;
}

export interface ValidationError {
  field: string;
  message: string;
}

// =====================================================
// ADMIN TYPES
// =====================================================

export interface AdminUser {
  id: string;
  user_id: string;
  role: 'super_admin' | 'admin' | 'editor' | 'viewer';
  permissions: Record<string, boolean>;
  created_at: string;
  updated_at: string;
}

export interface SystemSetting {
  id: string;
  key: string;
  value: any;
  description?: string;
  category?: string;
  is_public: boolean;
  updated_by?: string;
  updated_at: string;
}