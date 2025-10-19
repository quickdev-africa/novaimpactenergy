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

const helpTextData = [
  {
    id: '550e8400-e29b-41d4-a716-446655440201',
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
The inverter capacity should be 20-30% higher than your total load to ensure optimal performance and longevity.`
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440202',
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
Your choice affects installation requirements, permits needed, and potential savings from grid interaction.`
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440203',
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
Calculate your essential load consumption × desired backup hours to determine the right capacity.`
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440204',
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
Ensure adequate roof space and proper orientation (south-facing preferred) for optimal solar generation.`
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440205',
    help_text: `**Installation Mounting Options**

Select the mounting method that suits your installation location:

• **Wall Mount** - Indoor wall installation, most common and cost-effective
• **Floor Stand** - Free-standing with wheels, easy access for maintenance
• **Roof Mount (Flat)** - Outdoor installation on flat roofs with weather protection
• **Roof Mount (Pitched)** - Secure installation on sloped roofs with rail system

**💡 Considerations:**
- Wall mount requires adequate ventilation clearance (30cm all sides)
- Floor stand offers portability and easy maintenance access
- Roof mounts save indoor space but require weatherproof enclosures

**⚠️ Safety:**
All installations must comply with local electrical codes and may require professional installation.`
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440206',
    help_text: `**Essential Accessories & Protection**

Select additional components to enhance safety and performance:

• **AC Breaker Kit** - Main circuit protection and safe disconnection (highly recommended)
• **DC Surge Protection** - Protects against lightning damage on solar panel side
• **AC Surge Protection** - Shields household appliances from power surges
• **Battery Monitoring System** - Advanced monitoring with temperature and health tracking
• **Earthing Kit** - Complete grounding system for electrical safety (required by code)

**💡 Recommendations:**
- Breaker kit and earthing are essential for safety and code compliance
- Surge protection prevents costly damage from lightning strikes
- Battery monitoring extends battery life through optimal management

**⚠️ Important:**
Some accessories may be required by local electrical codes and insurance policies.`
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440207',
    help_text: `**System Monitoring & Connectivity**

Choose how you want to monitor and control your system:

• **Basic Display** - Built-in LCD showing real-time system status and basic information
• **Wi-Fi Monitoring** - Smartphone app with real-time data, history, and remote control
• **GSM Monitoring** - Cellular connectivity for remote locations without Wi-Fi
• **Advanced IoT** - Cloud-based analytics, predictive maintenance, and energy optimization

**💡 Smart Features:**
- Track energy production, consumption, and savings
- Receive alerts for system issues or maintenance needs
- Optimize performance through data insights
- Control system remotely from anywhere

**⚠️ Connectivity:**
Wi-Fi monitoring requires stable internet. GSM option needs cellular coverage and data plan.`
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440208',
    help_text: `**Warranty & Service Protection**

Protect your investment with comprehensive warranty coverage:

• **2-Year Standard** - Basic manufacturer warranty with phone and email support
• **3-Year Extended** - Extended coverage with priority support and faster response
• **5-Year Premium** - Includes on-site service, free parts, and replacement guarantee
• **10-Year Ultimate** - Maximum protection with performance guarantees and complete coverage

**💡 What's Covered:**
- Inverter and electronics manufacturing defects
- Battery performance and capacity degradation
- Professional repair or replacement services
- Technical support and troubleshooting

**⚠️ Investment Protection:**
Extended warranties often pay for themselves through reduced downtime and maintenance costs, especially for critical applications.`
  }
];

async function seedHelpText() {
  console.log('🌱 Starting help text seeding...');
  
  try {
    for (const item of helpTextData) {
      console.log(`📝 Updating help text for config group: ${item.id}`);
      
      const { data, error } = await supabase
        .from('config_groups')
        .update({ help_text: item.help_text })
        .eq('id', item.id);
      
      if (error) {
        console.error(`❌ Error updating ${item.id}:`, error);
      } else {
        console.log(`✅ Successfully updated ${item.id}`);
      }
    }
    
    console.log('🎉 Help text seeding completed!');
    
    // Verify the data
    const { data: verifyData, error: verifyError } = await supabase
      .from('config_groups')
      .select('id, name, help_text')
      .not('help_text', 'is', null);
    
    if (verifyError) {
      console.error('❌ Verification error:', verifyError);
    } else {
      console.log(`✅ Verified: ${verifyData.length} config groups now have help text`);
    }
    
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
}

seedHelpText();