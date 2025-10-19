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

async function verifyHelpText() {
  console.log('🔍 Verifying help text implementation...\n');
  
  try {
    // Get all config groups with help text
    const { data: configGroups, error } = await supabase
      .from('config_groups')
      .select('id, name, description, help_text')
      .order('display_order');
    
    if (error) {
      console.error('❌ Error fetching config groups:', error);
      return;
    }
    
    console.log(`📊 Found ${configGroups.length} configuration groups:\n`);
    
    configGroups.forEach((group, index) => {
      const hasHelpText = group.help_text && group.help_text.trim().length > 0;
      const helpTextLength = group.help_text ? group.help_text.length : 0;
      
      console.log(`${index + 1}. ${group.name}`);
      console.log(`   📝 Description: ${group.description}`);
      console.log(`   ${hasHelpText ? '✅' : '❌'} Help Text: ${hasHelpText ? 'Available' : 'Missing'} (${helpTextLength} chars)`);
      
      if (hasHelpText) {
        // Show first line of help text
        const firstLine = group.help_text.split('\n')[0];
        console.log(`   📖 Preview: ${firstLine}`);
      }
      console.log();
    });
    
    // Summary
    const withHelpText = configGroups.filter(g => g.help_text && g.help_text.trim().length > 0);
    console.log(`📈 Summary:`);
    console.log(`   ✅ Groups with help text: ${withHelpText.length}/${configGroups.length}`);
    console.log(`   📊 Implementation: ${((withHelpText.length / configGroups.length) * 100).toFixed(1)}% complete`);
    
    if (withHelpText.length === configGroups.length) {
      console.log('\n🎉 All configuration groups have help text! Ready for production.');
    } else {
      console.log('\n⚠️ Some groups are missing help text. Consider adding them for better user experience.');
    }
    
  } catch (error) {
    console.error('❌ Verification failed:', error);
    process.exit(1);
  }
}

verifyHelpText();