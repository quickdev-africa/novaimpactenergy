import { supabase } from '../src/lib/supabase';

async function seedDatabase() {
  console.log('Starting database seeding...');

  try {
    // Insert categories
    const { data: categories, error: categoriesError } = await supabase
      .from('categories')
      .insert([
        {
          id: '550e8400-e29b-41d4-a716-446655440001',
          name: 'Hybrid Inverters',
          slug: 'hybrid-inverters',
          description: 'Advanced hybrid solar inverters with battery storage capability',
          display_order: 1,
          is_active: true
        },
        {
          id: '550e8400-e29b-41d4-a716-446655440002',
          name: 'Pure Sine Wave Inverters',
          slug: 'pure-sine-wave-inverters',
          description: 'High-quality pure sine wave inverters for sensitive electronics',
          display_order: 2,
          is_active: true
        }
      ]);

    if (categoriesError) {
      console.error('Error inserting categories:', categoriesError);
    } else {
      console.log('Categories inserted successfully');
    }

    // Insert products
    const { data: products, error: productsError } = await supabase
      .from('products')
      .insert([
        {
          id: '550e8400-e29b-41d4-a716-446655440101',
          name: 'Hybrid Solar Inverter 5.5kVA',
          slug: 'hybrid-solar-inverter-5-5kva',
          description: 'Premium hybrid solar inverter with built-in MPPT charge controller and battery management system. Perfect for residential and small commercial applications.',
          base_price: 485000,
          featured_image: '/images/placeholder-product.svg',
          gallery_images: ['/images/placeholder-product.svg'],
          category_id: '550e8400-e29b-41d4-a716-446655440001',
          is_active: true
        },
        {
          id: '550e8400-e29b-41d4-a716-446655440102',
          name: 'Hybrid Solar Inverter 3.5kVA',
          slug: 'hybrid-solar-inverter-3-5kva',
          description: 'Compact hybrid solar inverter ideal for homes and small offices. Features intelligent battery management and grid-tie functionality.',
          base_price: 325000,
          featured_image: '/images/placeholder-product.svg',
          gallery_images: ['/images/placeholder-product.svg'],
          category_id: '550e8400-e29b-41d4-a716-446655440001',
          is_active: true
        }
      ]);

    if (productsError) {
      console.error('Error inserting products:', productsError);
    } else {
      console.log('Products inserted successfully');
    }

    // Insert configuration groups
    const configGroups = [
      {
        id: '550e8400-e29b-41d4-a716-446655440201',
        name: 'Power Rating',
        description: 'Select the power output that matches your energy requirements',
        display_order: 1,
        selection_type: 'radio',
        is_required: true,
        product_id: '550e8400-e29b-41d4-a716-446655440101'
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440202',
        name: 'Operating Mode',
        description: 'Choose how the inverter operates with grid and battery power',
        display_order: 2,
        selection_type: 'radio',
        is_required: true,
        product_id: '550e8400-e29b-41d4-a716-446655440101'
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440203',
        name: 'Battery Storage',
        description: 'Select battery capacity for your energy storage needs',
        display_order: 3,
        selection_type: 'radio',
        is_required: true,
        product_id: '550e8400-e29b-41d4-a716-446655440101'
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440206',
        name: 'Accessories',
        description: 'Select additional accessories and protection equipment',
        display_order: 6,
        selection_type: 'checkbox',
        is_required: false,
        product_id: '550e8400-e29b-41d4-a716-446655440101'
      }
    ];

    const { data: configGroupsData, error: configGroupsError } = await supabase
      .from('config_groups')
      .insert(configGroups);

    if (configGroupsError) {
      console.error('Error inserting config groups:', configGroupsError);
    } else {
      console.log('Config groups inserted successfully');
    }

    // Insert configuration options
    const configOptions = [
      // Power Rating Options
      {
        id: '550e8400-e29b-41d4-a716-446655440301',
        name: '3.5kVA / 2.8kW',
        description: 'Suitable for 2-3 bedroom homes with basic appliances',
        price_delta: -45000,
        image_url: '/images/placeholder-product.svg',
        is_available: true,
        display_order: 1,
        config_group_id: '550e8400-e29b-41d4-a716-446655440201'
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440302',
        name: '5.5kVA / 4.4kW',
        description: 'Recommended for 3-4 bedroom homes with moderate usage',
        price_delta: 0,
        image_url: '/images/placeholder-product.svg',
        is_available: true,
        display_order: 2,
        config_group_id: '550e8400-e29b-41d4-a716-446655440201'
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440303',
        name: '8kVA / 6.4kW',
        description: 'Perfect for large homes or small commercial use',
        price_delta: 125000,
        image_url: '/images/placeholder-product.svg',
        is_available: true,
        display_order: 3,
        config_group_id: '550e8400-e29b-41d4-a716-446655440201'
      },
      // Operating Mode Options
      {
        id: '550e8400-e29b-41d4-a716-446655440311',
        name: 'Hybrid Mode',
        description: 'Automatically switches between grid, solar, and battery power',
        price_delta: 0,
        image_url: '/images/placeholder-product.svg',
        is_available: true,
        display_order: 1,
        config_group_id: '550e8400-e29b-41d4-a716-446655440202'
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440312',
        name: 'Grid-Tie Priority',
        description: 'Prioritizes grid power with battery backup during outages',
        price_delta: -15000,
        image_url: '/images/placeholder-product.svg',
        is_available: true,
        display_order: 2,
        config_group_id: '550e8400-e29b-41d4-a716-446655440202'
      },
      // Battery Storage Options
      {
        id: '550e8400-e29b-41d4-a716-446655440321',
        name: '5kWh LiFePO₄',
        description: 'Basic battery storage for essential loads (4-6 hours backup)',
        price_delta: 145000,
        image_url: '/images/placeholder-product.svg',
        is_available: true,
        display_order: 1,
        config_group_id: '550e8400-e29b-41d4-a716-446655440203'
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440322',
        name: '10kWh LiFePO₄',
        description: 'Standard battery storage for most homes (8-12 hours backup)',
        price_delta: 285000,
        image_url: '/images/placeholder-product.svg',
        is_available: true,
        display_order: 2,
        config_group_id: '550e8400-e29b-41d4-a716-446655440203'
      },
      // Accessories Options (checkbox)
      {
        id: '550e8400-e29b-41d4-a716-446655440351',
        name: 'AC Breaker Kit',
        description: 'Main circuit breaker and distribution panel',
        price_delta: 15000,
        image_url: '/images/placeholder-product.svg',
        is_available: true,
        display_order: 1,
        config_group_id: '550e8400-e29b-41d4-a716-446655440206'
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440352',
        name: 'DC Surge Protection',
        description: 'Lightning and surge protection for DC side',
        price_delta: 12000,
        image_url: '/images/placeholder-product.svg',
        is_available: true,
        display_order: 2,
        config_group_id: '550e8400-e29b-41d4-a716-446655440206'
      }
    ];

    const { data: configOptionsData, error: configOptionsError } = await supabase
      .from('config_options')
      .insert(configOptions);

    if (configOptionsError) {
      console.error('Error inserting config options:', configOptionsError);
    } else {
      console.log('Config options inserted successfully');
    }

    console.log('Database seeding completed!');

  } catch (error) {
    console.error('Error during seeding:', error);
  }
}

seedDatabase();