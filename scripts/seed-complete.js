#!/usr/bin/env node
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Missing Supabase environment variables');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function seedCompleteDatabase() {
  console.log('🌱 Starting complete database seeding...\n');
  
  try {
    // 1. Clear existing data
    console.log('🧹 Clearing existing data...');
    await supabase.from('config_options').delete().gte('id', '000000');
    await supabase.from('config_groups').delete().gte('id', '000000');
    await supabase.from('products').delete().gte('id', '000000');
    console.log('✅ Database cleared\n');

    // 2. Seed Products (no categories for now)
    console.log('� Seeding products...');
    const products = [
      {
        id: '550e8400-e29b-41d4-a716-446655440101',
        sku: 'HYB-5.5KVA-001',
        name: 'Hybrid Solar Inverter 5.5kVA',
        slug: 'hybrid-solar-inverter-5-5kva',
        description: 'Premium hybrid solar inverter with built-in MPPT charge controller and battery management system. Perfect for residential and small commercial applications.',
        short_description: 'Premium hybrid solar inverter with MPPT controller',
        base_price: 485000,
        currency: 'NGN',
        featured_image: '/images/inverter-5-5kva.jpg',
        gallery_images: ['/images/inverter-5-5kva-side.jpg', '/images/inverter-5-5kva-back.jpg'],
        product_type: 'configurable',
        track_inventory: true,
        stock_quantity: 50,
        low_stock_threshold: 10,
        allow_backorders: false,
        weight: 25.5,
        dimensions: {
          length: 450,
          width: 350,
          height: 200,
          unit: 'mm'
        },
        is_active: true,
        is_featured: true,
        requires_shipping: true,
        custom_fields: {}
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440102',
        sku: 'HYB-3.5KVA-001',
        name: 'Hybrid Solar Inverter 3.5kVA',
        slug: 'hybrid-solar-inverter-3-5kva',
        description: 'Compact hybrid solar inverter ideal for homes and small offices. Features intelligent battery management and grid-tie functionality.',
        short_description: 'Compact hybrid inverter for homes',
        base_price: 325000,
        currency: 'NGN',
        featured_image: '/images/inverter-3-5kva.jpg',
        gallery_images: ['/images/inverter-3-5kva-side.jpg'],
        product_type: 'configurable',
        track_inventory: true,
        stock_quantity: 30,
        low_stock_threshold: 5,
        allow_backorders: false,
        weight: 18.5,
        dimensions: {
          length: 400,
          width: 300,
          height: 180,
          unit: 'mm'
        },
        is_active: true,
        is_featured: false,
        requires_shipping: true,
        custom_fields: {}
      }
    ];

    const { error: prodError } = await supabase.from('products').insert(products);
    if (prodError) throw prodError;
    console.log('✅ Products seeded\n');

    // 3. Seed Config Groups with Help Text
    console.log('⚙️ Seeding configuration groups...');
    const configGroups = [
      {
        id: '550e8400-e29b-41d4-a716-446655440201',
        product_id: '550e8400-e29b-41d4-a716-446655440101',
        name: 'Power Rating',
        slug: 'power-rating',
        description: 'Select the power output that matches your energy requirements',
        display_order: 1,
        selection_type: 'radio',
        is_required: true,
        min_selections: 1,
        max_selections: 1,
        help_text: `**Power Rating Explained**

Choose the inverter power rating that matches your energy consumption needs:

• **3.5kVA (2.8kW)** - Perfect for small homes with basic appliances like lights, fans, TV, and refrigerator
• **5.5kVA (4.4kW)** - Ideal for medium homes with air conditioning, washing machine, and multiple appliances
• **8kVA (6.4kW)** - Great for large homes or small offices with heavy electrical loads
• **10kVA (8kW)** - Best for commercial applications or homes with industrial equipment

**💡 Tips:**
- Calculate your total appliance wattage to determine the right size
- Consider future expansion when selecting capacity
- Higher ratings provide better surge handling for motor-driven appliances

**⚠️ Important:**
The inverter capacity should be 20-30% higher than your total load to ensure optimal performance and longevity.`,
        display_style: 'tiles',
        columns_per_row: 2,
        show_conditions: {},
        custom_fields: {}
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440202',
        product_id: '550e8400-e29b-41d4-a716-446655440101',
        name: 'Operating Mode',
        slug: 'operating-mode',
        description: 'Choose how the inverter operates with grid and battery power',
        display_order: 2,
        selection_type: 'radio',
        is_required: true,
        min_selections: 1,
        max_selections: 1,
        help_text: `**Operating Mode Selection**

Choose how your inverter manages power sources:

• **Hybrid Mode** - Automatically switches between grid, solar, and battery power for maximum efficiency
• **Grid-Tie Priority** - Uses grid power first, switches to battery during outages, and feeds excess solar back to grid
• **Off-Grid Mode** - Operates independently from the grid using only solar panels and batteries

**💡 Benefits:**
- Hybrid mode offers maximum flexibility and cost savings
- Grid-tie mode is perfect for areas with stable grid supply
- Off-grid mode provides complete energy independence

**⚠️ Consider:**
Your choice affects installation requirements, permits needed, and potential savings from grid interaction.`,
        display_style: 'tiles',
        columns_per_row: 1,
        show_conditions: {},
        custom_fields: {}
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440203',
        product_id: '550e8400-e29b-41d4-a716-446655440101',
        name: 'Battery Storage',
        slug: 'battery-storage',
        description: 'Select battery capacity for your energy storage needs',
        display_order: 3,
        selection_type: 'radio',
        is_required: true,
        min_selections: 1,
        max_selections: 1,
        help_text: `**Battery Storage Capacity**

Select the right battery capacity for your backup and storage needs:

• **5kWh LiFePO₄** - 4-6 hours backup for essential loads (lights, fans, refrigerator)
• **10kWh LiFePO₄** - 8-12 hours backup for typical home appliances
• **15kWh LiFePO₄** - 12-18 hours backup for large homes with AC
• **20kWh LiFePO₄** - 24+ hours backup for commercial or critical applications

**💡 LiFePO₄ Advantages:**
- 6000+ charge cycles (10+ year lifespan)
- Built-in Battery Management System (BMS)
- Safe, stable chemistry with no thermal runaway risk
- 95%+ round-trip efficiency

**⚠️ Sizing Tip:**
Calculate your essential load consumption × desired backup hours to determine the right capacity.`,
        display_style: 'tiles',
        columns_per_row: 2,
        show_conditions: {},
        custom_fields: {}
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440204',
        product_id: '550e8400-e29b-41d4-a716-446655440101',
        name: 'Solar Input',
        slug: 'solar-input',
        description: 'Configure solar panel array size and type',
        display_order: 4,
        selection_type: 'radio',
        is_required: false,
        min_selections: 0,
        max_selections: 1,
        help_text: `**Solar Panel Array Configuration**

Choose your solar input capacity to maximize energy generation:

• **No Solar Panels** - Use the inverter with grid and battery power only
• **3kW Solar Array** - 12 panels, generates 15-18 kWh daily, suitable for small homes
• **5kW Solar Array** - 20 panels, generates 25-30 kWh daily, ideal for medium homes
• **8kW Solar Array** - 32 panels, generates 40-48 kWh daily, perfect for large homes

**💡 Solar Benefits:**
- Reduce electricity bills by 70-90%
- Charge batteries during the day for night use
- Sell excess power back to the grid (where permitted)
- Environmental impact reduction

**⚠️ Requirements:**
Ensure adequate roof space and proper orientation (south-facing preferred) for optimal solar generation.`,
        display_style: 'tiles',
        columns_per_row: 2,
        show_conditions: {},
        custom_fields: {}
      }
    ];

    const { error: groupError } = await supabase.from('config_groups').insert(configGroups);
    if (groupError) throw groupError;
    console.log('✅ Configuration groups seeded\n');

    // 4. Seed Config Options for Power Rating
    console.log('🔧 Seeding configuration options...');
    const configOptions = [
      // Power Rating Options
      {
        id: '550e8400-e29b-41d4-a716-446655440301',
        group_id: '550e8400-e29b-41d4-a716-446655440201',
        name: '3.5kVA / 2.8kW',
        description: 'Suitable for 2-3 bedroom homes with basic appliances',
        price_delta: -45000,
        sku: 'PWR-3.5KVA',
        image_url: '/images/config/power-3-5kva.jpg',
        is_available: true,
        display_order: 1,
        is_recommended: false,
        is_popular: false,
        specifications: {
          power_output: '3.5kVA',
          continuous_power: '2.8kW',
          surge_power: '7kW',
          suitable_for: 'Small homes, basic appliances'
        },
        custom_fields: {}
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440302',
        group_id: '550e8400-e29b-41d4-a716-446655440201',
        name: '5.5kVA / 4.4kW',
        description: 'Recommended for 3-4 bedroom homes with moderate usage',
        price_delta: 0,
        sku: 'PWR-5.5KVA',
        image_url: '/images/config/power-5-5kva.jpg',
        is_available: true,
        display_order: 2,
        is_recommended: true,
        is_popular: true,
        badge_text: 'Recommended',
        specifications: {
          power_output: '5.5kVA',
          continuous_power: '4.4kW',
          surge_power: '11kW',
          suitable_for: 'Medium homes, moderate usage'
        },
        custom_fields: {}
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440303',
        group_id: '550e8400-e29b-41d4-a716-446655440201',
        name: '8kVA / 6.4kW',
        description: 'Perfect for large homes or small commercial use',
        price_delta: 125000,
        sku: 'PWR-8KVA',
        image_url: '/images/config/power-8kva.jpg',
        is_available: true,
        display_order: 3,
        is_recommended: false,
        is_popular: false,
        specifications: {
          power_output: '8kVA',
          continuous_power: '6.4kW',
          surge_power: '16kW',
          suitable_for: 'Large homes, commercial use'
        },
        custom_fields: {}
      },
      // Operating Mode Options
      {
        id: '550e8400-e29b-41d4-a716-446655440311',
        group_id: '550e8400-e29b-41d4-a716-446655440202',
        name: 'Hybrid Mode',
        description: 'Automatically switches between grid, solar, and battery power',
        price_delta: 0,
        sku: 'MODE-HYBRID',
        image_url: '/images/config/mode-hybrid.jpg',
        is_available: true,
        display_order: 1,
        is_recommended: true,
        is_popular: true,
        badge_text: 'Most Popular',
        specifications: {
          grid_interaction: true,
          solar_charging: true,
          battery_backup: true,
          automatic_switching: true
        },
        custom_fields: {}
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440312',
        group_id: '550e8400-e29b-41d4-a716-446655440202',
        name: 'Grid-Tie Priority',
        description: 'Prioritizes grid power with battery backup during outages',
        price_delta: -15000,
        sku: 'MODE-GRID-TIE',
        image_url: '/images/config/mode-grid-tie.jpg',
        is_available: true,
        display_order: 2,
        is_recommended: false,
        is_popular: false,
        specifications: {
          grid_interaction: true,
          solar_charging: true,
          battery_backup: true,
          grid_priority: true
        },
        custom_fields: {}
      },
      // Battery Storage Options
      {
        id: '550e8400-e29b-41d4-a716-446655440321',
        group_id: '550e8400-e29b-41d4-a716-446655440203',
        name: '5kWh LiFePO₄',
        description: 'Basic battery storage for essential loads (4-6 hours backup)',
        price_delta: 145000,
        sku: 'BAT-5KWH-LIFEPO4',
        image_url: '/images/config/battery-5kwh.jpg',
        is_available: true,
        display_order: 1,
        is_recommended: false,
        is_popular: false,
        specifications: {
          capacity: '5kWh',
          chemistry: 'LiFePO₄',
          cycles: '6000+',
          backup_time: '4-6 hours'
        },
        custom_fields: {}
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440322',
        group_id: '550e8400-e29b-41d4-a716-446655440203',
        name: '10kWh LiFePO₄',
        description: 'Standard battery storage for most homes (8-12 hours backup)',
        price_delta: 285000,
        sku: 'BAT-10KWH-LIFEPO4',
        image_url: '/images/config/battery-10kwh.jpg',
        is_available: true,
        display_order: 2,
        is_recommended: true,
        is_popular: true,
        badge_text: 'Best Value',
        specifications: {
          capacity: '10kWh',
          chemistry: 'LiFePO₄',
          cycles: '6000+',
          backup_time: '8-12 hours'
        },
        custom_fields: {}
      },
      // Solar Input Options
      {
        id: '550e8400-e29b-41d4-a716-446655440331',
        group_id: '550e8400-e29b-41d4-a716-446655440204',
        name: 'No Solar Panels',
        description: 'Use without solar panels (battery + grid only)',
        price_delta: 0,
        sku: 'SOLAR-NONE',
        image_url: '/images/config/solar-none.jpg',
        is_available: true,
        display_order: 1,
        is_recommended: false,
        is_popular: false,
        specifications: {
          panels: 0,
          power: '0kW',
          daily_generation: '0kWh',
          suitable_for: 'Grid + battery backup only'
        },
        custom_fields: {}
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440332',
        group_id: '550e8400-e29b-41d4-a716-446655440204',
        name: '3kW Solar Array',
        description: '12 x 250W monocrystalline panels',
        price_delta: 485000,
        sku: 'SOLAR-3KW',
        image_url: '/images/config/solar-3kw.jpg',
        is_available: true,
        display_order: 2,
        is_recommended: true,
        is_popular: true,
        badge_text: 'Popular',
        specifications: {
          panels: 12,
          panel_power: '250W each',
          total_power: '3kW',
          daily_generation: '15-18kWh'
        },
        custom_fields: {}
      }
    ];

    const { error: optionError } = await supabase.from('config_options').insert(configOptions);
    if (optionError) throw optionError;
    console.log('✅ Configuration options seeded\n');

    // 5. Verify seeding
    console.log('🔍 Verifying seeded data...');
    
    const { data: verifyGroups } = await supabase
      .from('config_groups')
      .select('id, name, help_text')
      .order('display_order');
    
    const { data: verifyOptions } = await supabase
      .from('config_options')
      .select('id, name, config_group_id');
    
    console.log(`✅ Seeded ${verifyGroups?.length || 0} configuration groups`);
    console.log(`✅ Seeded ${verifyOptions?.length || 0} configuration options`);
    
    const groupsWithHelp = verifyGroups?.filter(g => g.help_text && g.help_text.trim().length > 0) || [];
    console.log(`✅ ${groupsWithHelp.length} groups have help text\n`);
    
    console.log('🎉 Complete database seeding finished successfully!');
    console.log('🚀 Your Apple-style configurator is ready to test!');
    
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
}

seedCompleteDatabase();