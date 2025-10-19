const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

async function seedDatabase() {
  console.log('Starting database seeding...');

  try {
    // First, let's check if data already exists
    const { data: existingCategories } = await supabase
      .from('categories')
      .select('id')
      .limit(1);

    if (existingCategories && existingCategories.length > 0) {
      console.log('Data already exists, skipping seed...');
      return;
    }

    // Insert categories
    const { error: categoriesError } = await supabase
      .from('categories')
      .insert([
        {
          name: 'Hybrid Inverters',
          slug: 'hybrid-inverters',
          description: 'Advanced hybrid solar inverters with battery storage capability',
          display_order: 1,
          is_active: true
        },
        {
          name: 'Pure Sine Wave Inverters',
          slug: 'pure-sine-wave-inverters',
          description: 'High-quality pure sine wave inverters for sensitive electronics',
          display_order: 2,
          is_active: true
        }
      ]);

    if (categoriesError) {
      console.error('Error inserting categories:', categoriesError);
      return;
    }

    console.log('Categories inserted successfully');

    // Get the category IDs
    const { data: categories } = await supabase
      .from('categories')
      .select('id, slug');

    const hybridCategoryId = categories.find(c => c.slug === 'hybrid-inverters')?.id;

    if (!hybridCategoryId) {
      console.error('Could not find hybrid inverters category');
      return;
    }

    // Insert products
    const { error: productsError } = await supabase
      .from('products')
      .insert([
        {
          name: 'Hybrid Solar Inverter 5.5kVA',
          slug: 'hybrid-solar-inverter-5-5kva',
          description: 'Premium hybrid solar inverter with built-in MPPT charge controller and battery management system. Perfect for residential and small commercial applications.',
          base_price: 485000,
          featured_image: '/images/placeholder-product.svg',
          gallery_images: ['/images/placeholder-product.svg'],
          category_id: hybridCategoryId,
          is_active: true
        },
        {
          name: 'Hybrid Solar Inverter 3.5kVA',
          slug: 'hybrid-solar-inverter-3-5kva',
          description: 'Compact hybrid solar inverter ideal for homes and small offices. Features intelligent battery management and grid-tie functionality.',
          base_price: 325000,
          featured_image: '/images/placeholder-product.svg',
          gallery_images: ['/images/placeholder-product.svg'],
          category_id: hybridCategoryId,
          is_active: true
        }
      ]);

    if (productsError) {
      console.error('Error inserting products:', productsError);
      return;
    }

    console.log('Products inserted successfully');

    // Get the product ID
    const { data: products } = await supabase
      .from('products')
      .select('id, slug');

    const mainProductId = products.find(p => p.slug === 'hybrid-solar-inverter-5-5kva')?.id;

    if (!mainProductId) {
      console.error('Could not find main product');
      return;
    }

    // Insert configuration groups
    const { error: configGroupsError } = await supabase
      .from('config_groups')
      .insert([
        {
          name: 'Power Rating',
          description: 'Select the power output that matches your energy requirements',
          display_order: 1,
          selection_type: 'radio',
          is_required: true,
          product_id: mainProductId
        },
        {
          name: 'Operating Mode',
          description: 'Choose how the inverter operates with grid and battery power',
          display_order: 2,
          selection_type: 'radio',
          is_required: true,
          product_id: mainProductId
        },
        {
          name: 'Battery Storage',
          description: 'Select battery capacity for your energy storage needs',
          display_order: 3,
          selection_type: 'radio',
          is_required: true,
          product_id: mainProductId
        },
        {
          name: 'Accessories',
          description: 'Select additional accessories and protection equipment',
          display_order: 6,
          selection_type: 'checkbox',
          is_required: false,
          product_id: mainProductId
        }
      ]);

    if (configGroupsError) {
      console.error('Error inserting config groups:', configGroupsError);
      return;
    }

    console.log('Config groups inserted successfully');

    // Get the config group IDs
    const { data: configGroups } = await supabase
      .from('config_groups')
      .select('id, name')
      .eq('product_id', mainProductId);

    const powerGroupId = configGroups.find(g => g.name === 'Power Rating')?.id;
    const modeGroupId = configGroups.find(g => g.name === 'Operating Mode')?.id;
    const batteryGroupId = configGroups.find(g => g.name === 'Battery Storage')?.id;
    const accessoriesGroupId = configGroups.find(g => g.name === 'Accessories')?.id;

    // Insert configuration options
    const configOptions = [];

    // Power Rating Options
    if (powerGroupId) {
      configOptions.push(
        {
          name: '3.5kVA / 2.8kW',
          description: 'Suitable for 2-3 bedroom homes with basic appliances',
          price_delta: -45000,
          image_url: '/images/placeholder-product.svg',
          is_available: true,
          display_order: 1,
          config_group_id: powerGroupId
        },
        {
          name: '5.5kVA / 4.4kW',
          description: 'Recommended for 3-4 bedroom homes with moderate usage',
          price_delta: 0,
          image_url: '/images/placeholder-product.svg',
          is_available: true,
          display_order: 2,
          config_group_id: powerGroupId
        },
        {
          name: '8kVA / 6.4kW',
          description: 'Perfect for large homes or small commercial use',
          price_delta: 125000,
          image_url: '/images/placeholder-product.svg',
          is_available: true,
          display_order: 3,
          config_group_id: powerGroupId
        }
      );
    }

    // Operating Mode Options
    if (modeGroupId) {
      configOptions.push(
        {
          name: 'Hybrid Mode',
          description: 'Automatically switches between grid, solar, and battery power',
          price_delta: 0,
          image_url: '/images/placeholder-product.svg',
          is_available: true,
          display_order: 1,
          config_group_id: modeGroupId
        },
        {
          name: 'Grid-Tie Priority',
          description: 'Prioritizes grid power with battery backup during outages',
          price_delta: -15000,
          image_url: '/images/placeholder-product.svg',
          is_available: true,
          display_order: 2,
          config_group_id: modeGroupId
        }
      );
    }

    // Battery Storage Options
    if (batteryGroupId) {
      configOptions.push(
        {
          name: '5kWh LiFePO₄',
          description: 'Basic battery storage for essential loads (4-6 hours backup)',
          price_delta: 145000,
          image_url: '/images/placeholder-product.svg',
          is_available: true,
          display_order: 1,
          config_group_id: batteryGroupId
        },
        {
          name: '10kWh LiFePO₄',
          description: 'Standard battery storage for most homes (8-12 hours backup)',
          price_delta: 285000,
          image_url: '/images/placeholder-product.svg',
          is_available: true,
          display_order: 2,
          config_group_id: batteryGroupId
        }
      );
    }

    // Accessories Options (checkbox)
    if (accessoriesGroupId) {
      configOptions.push(
        {
          name: 'AC Breaker Kit',
          description: 'Main circuit breaker and distribution panel',
          price_delta: 15000,
          image_url: '/images/placeholder-product.svg',
          is_available: true,
          display_order: 1,
          config_group_id: accessoriesGroupId
        },
        {
          name: 'DC Surge Protection',
          description: 'Lightning and surge protection for DC side',
          price_delta: 12000,
          image_url: '/images/placeholder-product.svg',
          is_available: true,
          display_order: 2,
          config_group_id: accessoriesGroupId
        }
      );
    }

    const { error: configOptionsError } = await supabase
      .from('config_options')
      .insert(configOptions);

    if (configOptionsError) {
      console.error('Error inserting config options:', configOptionsError);
      return;
    }

    console.log('Config options inserted successfully');
    console.log('Database seeding completed!');

  } catch (error) {
    console.error('Error during seeding:', error);
  }

  process.exit(0);
}

seedDatabase();