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

async function inspectDatabase() {
  console.log('🔍 Inspecting database schema...\n');
  
  try {
    // Check categories table
    console.log('📁 Categories table:');
    const { data: categories, error: catError } = await supabase
      .from('categories')
      .select('*')
      .limit(1);
    
    if (catError) {
      console.log('❌ Categories table error:', catError.message);
    } else {
      console.log('✅ Categories columns:', Object.keys(categories[0] || {}));
    }
    
    // Check products table
    console.log('\n📦 Products table:');
    const { data: products, error: prodError } = await supabase
      .from('products')
      .select('*')
      .limit(1);
    
    if (prodError) {
      console.log('❌ Products table error:', prodError.message);
    } else {
      console.log('✅ Products columns:', Object.keys(products[0] || {}));
    }
    
    // Check config_groups table
    console.log('\n⚙️ Config Groups table:');
    const { data: groups, error: groupError } = await supabase
      .from('config_groups')
      .select('*')
      .limit(1);
    
    if (groupError) {
      console.log('❌ Config Groups table error:', groupError.message);
    } else {
      console.log('✅ Config Groups columns:', Object.keys(groups[0] || {}));
    }
    
    // Check config_options table
    console.log('\n🔧 Config Options table:');
    const { data: options, error: optionError } = await supabase
      .from('config_options')
      .select('*')
      .limit(1);
    
    if (optionError) {
      console.log('❌ Config Options table error:', optionError.message);
    } else {
      console.log('✅ Config Options columns:', Object.keys(options[0] || {}));
    }
    
    // Count existing data
    console.log('\n📊 Existing data counts:');
    
    const { count: catCount } = await supabase
      .from('categories')
      .select('*', { count: 'exact', head: true });
    console.log(`   Categories: ${catCount || 0}`);
    
    const { count: prodCount } = await supabase
      .from('products')
      .select('*', { count: 'exact', head: true });
    console.log(`   Products: ${prodCount || 0}`);
    
    const { count: groupCount } = await supabase
      .from('config_groups')
      .select('*', { count: 'exact', head: true });
    console.log(`   Config Groups: ${groupCount || 0}`);
    
    const { count: optionCount } = await supabase
      .from('config_options')
      .select('*', { count: 'exact', head: true });
    console.log(`   Config Options: ${optionCount || 0}`);
    
  } catch (error) {
    console.error('❌ Inspection failed:', error);
  }
}

inspectDatabase();