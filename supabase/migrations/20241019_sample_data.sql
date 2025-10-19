-- Sample Categories
INSERT INTO categories (id, name, slug, description, display_order, is_active) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'Hybrid Inverters', 'hybrid-inverters', 'Advanced hybrid solar inverters with battery storage capability', 1, true),
('550e8400-e29b-41d4-a716-446655440002', 'Pure Sine Wave Inverters', 'pure-sine-wave-inverters', 'High-quality pure sine wave inverters for sensitive electronics', 2, true),
('550e8400-e29b-41d4-a716-446655440003', 'Solar Charge Controllers', 'solar-charge-controllers', 'MPPT and PWM solar charge controllers', 3, true);

-- Sample Products
INSERT INTO products (id, name, slug, description, base_price, featured_image, gallery_images, category_id, is_active) VALUES
('550e8400-e29b-41d4-a716-446655440101', 'Hybrid Solar Inverter 5.5kVA', 'hybrid-solar-inverter-5-5kva', 'Premium hybrid solar inverter with built-in MPPT charge controller and battery management system. Perfect for residential and small commercial applications.', 485000, '/images/inverter-5-5kva.jpg', ARRAY['/images/inverter-5-5kva-side.jpg', '/images/inverter-5-5kva-back.jpg'], '550e8400-e29b-41d4-a716-446655440001', true),

('550e8400-e29b-41d4-a716-446655440102', 'Hybrid Solar Inverter 3.5kVA', 'hybrid-solar-inverter-3-5kva', 'Compact hybrid solar inverter ideal for homes and small offices. Features intelligent battery management and grid-tie functionality.', 325000, '/images/inverter-3-5kva.jpg', ARRAY['/images/inverter-3-5kva-side.jpg'], '550e8400-e29b-41d4-a716-446655440001', true),

('550e8400-e29b-41d4-a716-446655440103', 'Pure Sine Wave Inverter 2.5kVA', 'pure-sine-wave-inverter-2-5kva', 'High-efficiency pure sine wave inverter with advanced protection features. Perfect for sensitive electronic equipment.', 185000, '/images/inverter-2-5kva.jpg', NULL, '550e8400-e29b-41d4-a716-446655440002', true);

-- Configuration Groups for Hybrid Solar Inverter 5.5kVA
INSERT INTO config_groups (id, name, description, display_order, selection_type, is_required, product_id, help_text) VALUES
-- Power Configuration
('550e8400-e29b-41d4-a716-446655440201', 'Power Rating', 'Select the power output that matches your energy requirements', 1, 'radio', true, '550e8400-e29b-41d4-a716-446655440101', 
'**Power Rating Explained**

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
The inverter capacity should be 20-30% higher than your total load to ensure optimal performance and longevity.'),

-- Operating Mode
('550e8400-e29b-41d4-a716-446655440202', 'Operating Mode', 'Choose how the inverter operates with grid and battery power', 2, 'radio', true, '550e8400-e29b-41d4-a716-446655440101',
'**Operating Mode Selection**

Choose how your inverter manages power sources:

• **Hybrid Mode** - Automatically switches between grid, solar, and battery power for maximum efficiency
• **Grid-Tie Priority** - Uses grid power first, switches to battery during outages, and feeds excess solar back to grid
• **Off-Grid Mode** - Operates independently from the grid using only solar panels and batteries

**💡 Benefits:**
- Hybrid mode offers maximum flexibility and cost savings
- Grid-tie mode is perfect for areas with stable grid supply
- Off-grid mode provides complete energy independence

**⚠️ Consider:**
Your choice affects installation requirements, permits needed, and potential savings from grid interaction.'),

-- Battery Configuration
('550e8400-e29b-41d4-a716-446655440203', 'Battery Storage', 'Select battery capacity for your energy storage needs', 3, 'radio', true, '550e8400-e29b-41d4-a716-446655440101',
'**Battery Storage Capacity**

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
Calculate your essential load consumption × desired backup hours to determine the right capacity.'),

-- Solar Panel Input
('550e8400-e29b-41d4-a716-446655440204', 'Solar Input', 'Configure solar panel array size and type', 4, 'radio', false, '550e8400-e29b-41d4-a716-446655440101',
'**Solar Panel Array Configuration**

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
Ensure adequate roof space and proper orientation (south-facing preferred) for optimal solar generation.'),

-- Mounting & Installation
('550e8400-e29b-41d4-a716-446655440205', 'Mounting Type', 'Choose the installation method for your system', 5, 'radio', true, '550e8400-e29b-41d4-a716-446655440101',
'**Installation Mounting Options**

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
All installations must comply with local electrical codes and may require professional installation.'),

-- Accessories & Add-ons
('550e8400-e29b-41d4-a716-446655440206', 'Accessories', 'Select additional accessories and protection equipment', 6, 'checkbox', false, '550e8400-e29b-41d4-a716-446655440101',
'**Essential Accessories & Protection**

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
Some accessories may be required by local electrical codes and insurance policies.'),

-- Monitoring & Connectivity
('550e8400-e29b-41d4-a716-446655440207', 'Monitoring System', 'Choose monitoring and connectivity options', 7, 'radio', false, '550e8400-e29b-41d4-a716-446655440101',
'**System Monitoring & Connectivity**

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
Wi-Fi monitoring requires stable internet. GSM option needs cellular coverage and data plan.'),

-- Warranty & Service
('550e8400-e29b-41d4-a716-446655440208', 'Warranty Options', 'Select warranty coverage for your investment', 8, 'radio', true, '550e8400-e29b-41d4-a716-446655440101',
'**Warranty & Service Protection**

Protect your investment with comprehensive warranty coverage:

• **2-Year Standard** - Basic manufacturer warranty with phone and email support
• **3-Year Extended** - Extended coverage with priority support and faster response
• **5-Year Premium** - Includes on-site service, free parts, and replacement guarantee
• **10-Year Ultimate** - Maximum protection with performance guarantees and complete coverage

**💡 What''s Covered:**
- Inverter and electronics manufacturing defects
- Battery performance and capacity degradation
- Professional repair or replacement services
- Technical support and troubleshooting

**⚠️ Investment Protection:**
Extended warranties often pay for themselves through reduced downtime and maintenance costs, especially for critical applications.');

-- Configuration Options for Power Rating
INSERT INTO config_options (id, name, description, price_delta, image_url, is_available, display_order, config_group_id) VALUES
('550e8400-e29b-41d4-a716-446655440301', '3.5kVA / 2.8kW', 'Suitable for 2-3 bedroom homes with basic appliances', -45000, '/images/config/power-3-5kva.jpg', true, 1, '550e8400-e29b-41d4-a716-446655440201'),
('550e8400-e29b-41d4-a716-446655440302', '5.5kVA / 4.4kW', 'Recommended for 3-4 bedroom homes with moderate usage', 0, '/images/config/power-5-5kva.jpg', true, 2, '550e8400-e29b-41d4-a716-446655440201'),
('550e8400-e29b-41d4-a716-446655440303', '8kVA / 6.4kW', 'Perfect for large homes or small commercial use', 125000, '/images/config/power-8kva.jpg', true, 3, '550e8400-e29b-41d4-a716-446655440201'),
('550e8400-e29b-41d4-a716-446655440304', '10kVA / 8kW', 'Ideal for commercial applications and large properties', 285000, '/images/config/power-10kva.jpg', true, 4, '550e8400-e29b-41d4-a716-446655440201');

-- Configuration Options for Operating Mode
INSERT INTO config_options (id, name, description, price_delta, image_url, is_available, display_order, config_group_id) VALUES
('550e8400-e29b-41d4-a716-446655440311', 'Hybrid Mode', 'Automatically switches between grid, solar, and battery power', 0, '/images/config/mode-hybrid.jpg', true, 1, '550e8400-e29b-41d4-a716-446655440202'),
('550e8400-e29b-41d4-a716-446655440312', 'Grid-Tie Priority', 'Prioritizes grid power with battery backup during outages', -15000, '/images/config/mode-grid-tie.jpg', true, 2, '550e8400-e29b-41d4-a716-446655440202'),
('550e8400-e29b-41d4-a716-446655440313', 'Off-Grid Mode', 'Complete independence from grid power (solar + battery only)', 25000, '/images/config/mode-off-grid.jpg', true, 3, '550e8400-e29b-41d4-a716-446655440202');

-- Configuration Options for Battery Storage
INSERT INTO config_options (id, name, description, price_delta, image_url, is_available, display_order, config_group_id) VALUES
('550e8400-e29b-41d4-a716-446655440321', '5kWh LiFePO₄', 'Basic battery storage for essential loads (4-6 hours backup)', 145000, '/images/config/battery-5kwh.jpg', true, 1, '550e8400-e29b-41d4-a716-446655440203'),
('550e8400-e29b-41d4-a716-446655440322', '10kWh LiFePO₄', 'Standard battery storage for most homes (8-12 hours backup)', 285000, '/images/config/battery-10kwh.jpg', true, 2, '550e8400-e29b-41d4-a716-446655440203'),
('550e8400-e29b-41d4-a716-446655440323', '15kWh LiFePO₄', 'Extended battery storage for large homes (12-18 hours backup)', 425000, '/images/config/battery-15kwh.jpg', true, 3, '550e8400-e29b-41d4-a716-446655440203'),
('550e8400-e29b-41d4-a716-446655440324', '20kWh LiFePO₄', 'Maximum battery storage for commercial use (24+ hours backup)', 565000, '/images/config/battery-20kwh.jpg', true, 4, '550e8400-e29b-41d4-a716-446655440203');

-- Configuration Options for Solar Input
INSERT INTO config_options (id, name, description, price_delta, image_url, is_available, display_order, config_group_id) VALUES
('550e8400-e29b-41d4-a716-446655440331', 'No Solar Panels', 'Use without solar panels (battery + grid only)', 0, '/images/config/solar-none.jpg', true, 1, '550e8400-e29b-41d4-a716-446655440204'),
('550e8400-e29b-41d4-a716-446655440332', '3kW Solar Array', '12 x 250W monocrystalline panels', 485000, '/images/config/solar-3kw.jpg', true, 2, '550e8400-e29b-41d4-a716-446655440204'),
('550e8400-e29b-41d4-a716-446655440333', '5kW Solar Array', '20 x 250W monocrystalline panels', 785000, '/images/config/solar-5kw.jpg', true, 3, '550e8400-e29b-41d4-a716-446655440204'),
('550e8400-e29b-41d4-a716-446655440334', '8kW Solar Array', '32 x 250W monocrystalline panels', 1245000, '/images/config/solar-8kw.jpg', true, 4, '550e8400-e29b-41d4-a716-446655440204');

-- Configuration Options for Mounting Type
INSERT INTO config_options (id, name, description, price_delta, image_url, is_available, display_order, config_group_id) VALUES
('550e8400-e29b-41d4-a716-446655440341', 'Wall Mount', 'Standard wall mounting for indoor installation', 0, '/images/config/mount-wall.jpg', true, 1, '550e8400-e29b-41d4-a716-446655440205'),
('550e8400-e29b-41d4-a716-446655440342', 'Floor Stand', 'Free-standing floor mount with wheels', 25000, '/images/config/mount-floor.jpg', true, 2, '550e8400-e29b-41d4-a716-446655440205'),
('550e8400-e29b-41d4-a716-446655440343', 'Roof Mount (Flat)', 'Roof installation for flat roofs with tilt frames', 45000, '/images/config/mount-roof-flat.jpg', true, 3, '550e8400-e29b-41d4-a716-446655440205'),
('550e8400-e29b-41d4-a716-446655440344', 'Roof Mount (Pitched)', 'Roof installation for pitched roofs with rail system', 35000, '/images/config/mount-roof-pitched.jpg', true, 4, '550e8400-e29b-41d4-a716-446655440205');

-- Configuration Options for Accessories (Checkbox)
INSERT INTO config_options (id, name, description, price_delta, image_url, is_available, display_order, config_group_id) VALUES
('550e8400-e29b-41d4-a716-446655440351', 'AC Breaker Kit', 'Main circuit breaker and distribution panel', 15000, '/images/config/acc-breaker.jpg', true, 1, '550e8400-e29b-41d4-a716-446655440206'),
('550e8400-e29b-41d4-a716-446655440352', 'DC Surge Protection', 'Lightning and surge protection for DC side', 12000, '/images/config/acc-surge-dc.jpg', true, 2, '550e8400-e29b-41d4-a716-446655440206'),
('550e8400-e29b-41d4-a716-446655440353', 'AC Surge Protection', 'Lightning and surge protection for AC side', 8500, '/images/config/acc-surge-ac.jpg', true, 3, '550e8400-e29b-41d4-a716-446655440206'),
('550e8400-e29b-41d4-a716-446655440354', 'Battery Monitoring System', 'Advanced BMS with temperature sensors', 25000, '/images/config/acc-bms.jpg', true, 4, '550e8400-e29b-41d4-a716-446655440206'),
('550e8400-e29b-41d4-a716-446655440355', 'Earthing Kit', 'Complete earthing system for safety', 18000, '/images/config/acc-earthing.jpg', true, 5, '550e8400-e29b-41d4-a716-446655440206');

-- Configuration Options for Monitoring System
INSERT INTO config_options (id, name, description, price_delta, image_url, is_available, display_order, config_group_id) VALUES
('550e8400-e29b-41d4-a716-446655440361', 'Basic Display', 'Built-in LCD display with basic system information', 0, '/images/config/monitor-basic.jpg', true, 1, '550e8400-e29b-41d4-a716-446655440207'),
('550e8400-e29b-41d4-a716-446655440362', 'Wi-Fi Monitoring', 'Wi-Fi connectivity with mobile app monitoring', 15000, '/images/config/monitor-wifi.jpg', true, 2, '550e8400-e29b-41d4-a716-446655440207'),
('550e8400-e29b-41d4-a716-446655440363', 'GSM Monitoring', 'GSM/4G connectivity for remote locations', 45000, '/images/config/monitor-gsm.jpg', true, 3, '550e8400-e29b-41d4-a716-446655440207'),
('550e8400-e29b-41d4-a716-446655440364', 'Advanced IoT', 'Complete IoT solution with cloud analytics', 85000, '/images/config/monitor-iot.jpg', true, 4, '550e8400-e29b-41d4-a716-446655440207');

-- Configuration Options for Warranty
INSERT INTO config_options (id, name, description, price_delta, image_url, is_available, display_order, config_group_id) VALUES
('550e8400-e29b-41d4-a716-446655440371', '2-Year Standard', 'Standard manufacturer warranty with basic support', 0, '/images/config/warranty-2year.jpg', true, 1, '550e8400-e29b-41d4-a716-446655440208'),
('550e8400-e29b-41d4-a716-446655440372', '3-Year Extended', 'Extended warranty with priority support', 35000, '/images/config/warranty-3year.jpg', true, 2, '550e8400-e29b-41d4-a716-446655440208'),
('550e8400-e29b-41d4-a716-446655440373', '5-Year Premium', 'Premium warranty with on-site service and replacement', 85000, '/images/config/warranty-5year.jpg', true, 3, '550e8400-e29b-41d4-a716-446655440208'),
('550e8400-e29b-41d4-a716-446655440374', '10-Year Ultimate', 'Ultimate protection with performance guarantee', 185000, '/images/config/warranty-10year.jpg', true, 4, '550e8400-e29b-41d4-a716-446655440208');