export type Product = {
  id: string;
  name: string;
  tagline: string;
  description?: string;
  price: number;
  priceDisplay?: string;
  images: string[];
  colors?: string[];
  storage?: string[];
  features?: string[];
  specifications?: Record<string, string>;
  category: string;
};

export const products: Product[] = [
  {
    id: "itel-battery-pro",
    name: "Itel PowerBank Pro",
    tagline: "The ultimate energy storage.",
    description: "Featuring advanced lithium iron phosphate technology, intelligent BMS, and the longest cycle life in its class.",
    price: 999,
    priceDisplay: "£999",
    category: "Batteries",
    images: [
      "/images/iphone-16-pro.jpg",
      "/images/apple-store/iphone-16-pro-1.jpg",
      "/images/apple-store/iphone-16-pro-2.jpg",
      "/images/apple-store/iphone-16-pro-3.png"
    ],
    colors: ["Matte Black", "Titanium Gray", "Pure White", "Industrial Blue"],
    storage: ["5.12kWh", "10.24kWh", "15.36kWh", "20.48kWh"],
    features: [
      "LiFePO4 technology with superior thermal stability",
      "Intelligent BMS with 6000+ cycle life expectancy",
      "Modular design system for easy capacity expansion",
      "Smart monitoring with mobile app connectivity",
      "Up to 95% depth of discharge capability",
      "CAN-BUS communication for seamless inverter integration",
    ],
    specifications: {
      display: "LED status indicators with comprehensive system monitoring",
      capacity: "5.12kWh to 20.48kWh expandable battery bank",
      chemistry: "Lithium Iron Phosphate (LiFePO4) with advanced thermal management",
      voltage: "48V nominal with 51.2V operating voltage",
      cycleLife: "6000+ cycles at 80% depth of discharge",
      efficiency: "95% round-trip efficiency with minimal self-discharge",
      operating: "Operating temperature range -10°C to +50°C",
      protection: "IP65 rated enclosure with complete BMS protection suite",
      warranty: "10-year warranty with 80% capacity retention guarantee",
    },
  },
  {
    id: "itel-battery-home",
    name: "Itel PowerBank Home",
    tagline: "Home energy independence.",
    description: "Advanced lithium battery system designed for residential solar installations with smart energy management and long-lasting performance.",
    price: 799,
    priceDisplay: "£799",
    category: "Batteries",
    images: [
      "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/store-card-40-iphone-16-202409?wid=800&hei=1000&fmt=png-alpha&.v=1718654512846",
      "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/iphone-16-finish-select-202409-6-1inch-pink?wid=5120&hei=2880&fmt=p-jpg&.v=1718558828436",
      "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/iphone-16-camera-control-202409?wid=1280&hei=720&fmt=jpeg&qlt=90&.v=1718558828436",
      "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/iphone-16-storage-select-202409-6-1inch-pink?wid=5120&hei=2880&fmt=p-jpg&.v=1718558828436"
    ],
    colors: ["Ocean Blue", "Forest Green", "Sunset Orange", "Midnight Black", "Arctic White"],
    storage: ["2.56kWh", "5.12kWh", "7.68kWh"],
    features: [
      "Compact design perfect for residential installations",
      "Smart BMS with mobile app monitoring and control",
      "Rapid charging capability with solar and grid input",
      "Maintenance-free operation with self-diagnostics",
      "Up to 4000 cycle life at 90% depth of discharge",
      "Plug-and-play installation with universal compatibility",
    ],
    specifications: {
      display: "Smart LED indicators with app-based monitoring",
      capacity: "2.56kWh to 7.68kWh scalable battery system",
      chemistry: "Lithium Iron Phosphate with advanced safety features",
      voltage: "48V system with 51.2V nominal operating voltage",
      cycleLife: "4000+ cycles with 90% depth of discharge capability",
      efficiency: "93% round-trip efficiency with intelligent power management",
      operating: "Wide operating temperature range -5°C to +45°C",
      protection: "IP54 rated with comprehensive safety and protection systems",
      warranty: "8-year comprehensive warranty with mobile app support",
    },
  },
  {
    id: "itel-inverter-3k",
    name: "Itel Power Pro 3K",
    tagline: "Pure sine wave. Exceptionally efficient.",
    description: "The world\'s most reliable hybrid solar inverter features advanced MPPT technology for maximum energy yield and 24/7 power backup.",
    price: 899,
    priceDisplay: "£899",
    category: "Inverters",
    images: [
      "/images/macbook-air-m3.jpg",
      "/images/apple-store/macbook-air-1.jpg",
      "/images/apple-store/macbook-air-2.png",
      "/images/apple-store/macbook-air-3.jpg"
    ],
    colors: ["Matte Black", "Silver Gray", "Pure White", "Desert Tan"],
    storage: ["3000W", "5000W", "8000W", "10000W"],
    features: [
      "Advanced MPPT charge controller with 99% efficiency",
      "Up to 24/7 continuous power backup",
      "Pure sine wave output for sensitive electronics",
      "Smart LCD display with real-time monitoring",
      "Parallel connection up to 6 units for scalability",
      "Fanless design for silent operation",
    ],
    specifications: {
      display: "Smart LCD display with comprehensive system monitoring",
      powerOutput: "3000W continuous, 6000W surge power capability",
      efficiency: "Up to 97% conversion efficiency with advanced MPPT",
      inputVoltage: "12V/24V/48V DC auto-detection",
      outputVoltage: "220V/230V pure sine wave AC ±3%",
      batteryType: "Compatible with Lead-acid, Gel, AGM, and Lithium batteries",
      protections: "Overload, short circuit, over-temperature, low/high voltage protection",
      connectivity: "RS485, CAN-BUS, WiFi monitoring capability",
      warranty: "5-year comprehensive warranty with 24/7 support",
    },
  },
  {
    id: "itel-inverter-pro",
    name: "Itel Power Pro Max",
    tagline: "Maximum power. Maximum efficiency.",
    description: "The most advanced hybrid inverter in our lineup. With superior power handling and intelligent energy management to fuel your entire home or business.",
    price: 1699,
    priceDisplay: "£1,699",
    category: "Inverters",
    images: [
      "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/store-card-40-macbook-pro-202310?wid=800&hei=1000&fmt=p-jpg&.v=1696872235281",
      "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/mbp14-spacegray-gallery1-202310?wid=800&hei=800&fmt=p-jpg&.v=1697559020906",
      "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/mbp14-spacegray-gallery2-202310?wid=800&hei=800&fmt=p-jpg&.v=1697559020906",
      "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/mbp14-silver-gallery1-202310?wid=800&hei=800&fmt=p-jpg&.v=1697559020906"
    ],
    colors: ["Professional Black", "Industrial Silver"],
    storage: ["5000W", "8000W", "10000W", "15000W", "20000W"],
    features: [
      "Dual MPPT controllers for maximum solar input flexibility",
      "Up to 24/7 grid-tie and off-grid operation modes",
      "Advanced battery management with equalization support",
      "Smart home integration with WiFi and mobile app control",
      "Extensive connectivity with RS485, CAN-BUS, and ethernet",
      "Professional installation support and remote monitoring",
    ],
    specifications: {
      display: "7-inch color touchscreen with comprehensive system analytics",
      powerOutput: "5000W to 20000W continuous power with surge protection",
      efficiency: "Up to 98% conversion efficiency with advanced algorithms",
      inputVoltage: "48V DC with wide MPPT voltage range 60-450V",
      outputVoltage: "220V/230V/240V pure sine wave AC ±1%",
      batteryType: "Universal compatibility: Lead-acid, Lithium, LiFePO4",
      protections: "Complete protection suite: surge, lightning, EMI/RFI filtering",
      connectivity: "Ethernet, WiFi, Bluetooth, RS485, CAN-BUS, USB monitoring",
      warranty: "10-year premium warranty with professional installation support",
    },
  },
  {
    id: "itel-solar-panel-mono",
    name: "Itel Solar Mono 400W",
    tagline: "Uncompromising solar efficiency.",
    description: "Advanced monocrystalline solar panel featuring high-efficiency PERC technology for maximum energy production and long-term reliability.",
    price: 280,
    priceDisplay: "£280",
    category: "PV Modules",
    images: [
      "/images/ipad-air.jpg",
      "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/ipad-air-select-wifi-blue-202403?wid=940&hei=1112&fmt=png-alpha&.v=1708379608037",
      "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/ipad-air-storage-select-202403_GEO_GB?wid=1665&hei=514&fmt=jpeg&qlt=95&.v=1709226816960",
      "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/ipad-air-finish-select-gallery-202403-blue?wid=2560&hei=1440&fmt=p-jpg&.v=1708732021752"
    ],
    colors: ["Sleek Black", "Ocean Blue", "Silver Frame", "Dark Gray"],
    storage: ["370W", "380W", "390W", "400W"],
    features: [
      "21.2% high-efficiency monocrystalline PERC cells",
      "Advanced anti-reflective coating for optimal light capture",
      "Robust aluminum frame with enhanced corner protection",
      "Superior low-light performance for extended daily generation",
      "IP68 junction box with bypass diodes for safety",
      "25-year linear power warranty with minimal degradation",
    ],
    specifications: {
      powerOutput: "400W maximum power with ±3% tolerance",
      efficiency: "21.2% module efficiency with advanced PERC technology",
      cellType: "Monocrystalline silicon with half-cut cell design",
      voltage: "Open circuit voltage 41.8V, operating voltage 34.2V",
      current: "Short circuit current 12.15A, operating current 11.7A",
      dimensions: "2108mm x 1048mm x 40mm with lightweight design",
      certifications: "IEC61215, IEC61730, CE, TUV certified",
      temperature: "Operating temperature -40°C to +85°C",
      warranty: "25-year linear power warranty, 12-year product warranty",
      authentication: "Touch ID in top button",
      compatibility: "Works with Apple Pencil (2nd generation) and Magic Keyboard",
    },
  },
  {
    id: "itel-solar-panel-bifacial",
    name: "Itel Solar Bifacial Pro",
    tagline: "Dual-sided power generation.",
    description: "Revolutionary bifacial solar panel with dual-sided energy capture technology for up to 30% higher energy yield from reflected light.",
    price: 350,
    priceDisplay: "£350",
    category: "PV Modules",
    images: [
      "/images/apple-store/ipad-pro-1.jpg",
      "/images/apple-store/ipad-pro.jpg",
      "/images/apple-store/ipad-pro-2.jpg",
      "/images/apple-store/ipad-pro-3.jpg"
    ],
    colors: ["Crystal Clear", "Premium Silver"],
    storage: ["430W", "450W", "470W", "500W"],
    features: [
      "Bifacial N-type solar cells with dual power generation",
      "Transparent back sheet allowing up to 30% additional yield",
      "Advanced anti-reflective coating on both sides",
      "Superior low irradiance performance in cloudy conditions",
      "Enhanced mechanical load capability for all installations",
      "Industry-leading 30-year linear power warranty",
    ],
    specifications: {
      frontPower: "450W front-side power with industry-leading efficiency",
      rearPower: "Up to 30% additional power from rear-side light capture",
      efficiency: "22.1% front efficiency, 85% rear efficiency factor",
      cellType: "N-type bifacial solar cells with transparent back sheet",
      voltage: "Open circuit voltage 41.9V, operating voltage 34.5V",
      dimensions: "2172mm x 1303mm x 35mm frameless design",
      certifications: "IEC61215, IEC61730, IEC61701 salt mist certified",
      warranty: "30-year linear power warranty, 15-year product warranty",
      temperature: "Operating range -40°C to +85°C with superior performance",
    },
  },
  {
    id: "apple-watch-series-10",
    name: "Apple Watch Series 10",
    tagline: "Thinner. Brighter. Mightier.",
    description: "Our thinnest Apple Watch ever with our brightest display ever. And powerful health insights.",
    price: 399,
    priceDisplay: "£399",
    category: "Watch",
    images: [
      "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/store-card-40-watch-s10-202409?wid=800&hei=1000&fmt=p-jpg&.v=1718654512846",
      "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/watch-s10-case-40-aluminum-gold-nc-s10?wid=1200&hei=630&fmt=jpeg&qlt=95&.v=1718654512846",
      "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/watch-s10-case-40-aluminum-silver-nc-s10?wid=1200&hei=630&fmt=jpeg&qlt=95&.v=1718654512846",
      "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/watch-s10-case-40-aluminum-black-nc-s10?wid=1200&hei=630&fmt=jpeg&qlt=95&.v=1718654512846"
    ],
    colors: ["Gold", "Silver", "Black", "Rose Gold"],
    features: [
      "Thinnest Apple Watch ever with our brightest display",
      "Advanced health sensors for ECG, blood oxygen, and temperature",
      "Crash Detection and Fall Detection",
      "Water resistant to 50 meters",
      "Up to 18 hours of battery life",
      "Always-On Retina display",
    ],
    specifications: {
      display: "Always-On Retina LTPO OLED display, up to 2000 nits brightness",
      chip: "S10 SiP with 64-bit dual-core processor",
      sensors: "Blood oxygen sensor, electrical heart sensor, third-generation optical heart sensor, temperature sensor",
      connectivity: "LTE and UMTS, Wi-Fi, Bluetooth 5.3",
      batteryLife: "Up to 18 hours of battery life",
      waterResistance: "Water resistant 50 meters",
      storage: "64GB",
    },
  },
  {
    id: "airpods-pro",
    name: "AirPods Pro",
    tagline: "Adaptive Audio. Now playing.",
    description: "AirPods Pro feature Adaptive Audio, Conversation Awareness, and improved Active Noise Cancellation.",
    price: 229,
    priceDisplay: "£229",
    category: "AirPods",
    images: [
      "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/store-card-40-airpods-pro-202209?wid=800&hei=1000&fmt=p-jpg&.v=1661016986712",
      "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/MTJV3?wid=1144&hei=1144&fmt=jpeg&qlt=90&.v=1694014871985",
      "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/airpods-pro-2nd-noise-cancellation-202309?wid=1960&hei=1140&fmt=p-jpg&.v=1693009250517",
      "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/airpods-pro-2nd-transparency-202309?wid=1960&hei=1140&fmt=p-jpg&.v=1693009250517"
    ],
    features: [
      "Adaptive Audio that dynamically blends Active Noise Cancellation and Transparency mode",
      "Active Noise Cancellation reduces unwanted background noise",
      "Transparency mode lets outside sounds in",
      "Conversation Awareness lowers media volume when you\'re speaking",
      "Personalized Spatial Audio with dynamic head tracking",
      "Up to 6 hours of listening time with Active Noise Cancellation enabled",
    ],
    specifications: {
      chip: "H2 chip",
      sweatAndWaterResistance: "Sweat and water resistant (IPX4)",
      batteryLife: "Up to 6 hours of listening time with a single charge (up to 30 hours with charging case)",
      charging: "MagSafe Charging Case with speaker and lanyard loop",
      connectivity: "Bluetooth 5.3",
      inTheBox: "AirPods Pro, MagSafe Charging Case, Silicone ear tips (four sizes), Lightning to USB-C Cable, Documentation",
    },
  },
  {
    id: "airtag",
    name: "AirTag",
    tagline: "Lose your knack for losing things.",
    description: "AirTag is an super-easy way to keep track of your stuff. Attach one to your keys, slip another in your backpack. And just like that, they’re on your radar in the Find My app.",
    price: 35,
    priceDisplay: "£35",
    category: "Accessories",
    images: [
      "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/airtag-select-202104?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1617761671000",
      "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/airtag-feature-1-202104?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1617761671000",
      "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/airtag-feature-2-202104?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1617761671000"
    ],
    features: [
      "Keep track of your keys, wallet, luggage, backpack, and more",
      "Play a sound on the built-in speaker to find your AirTag",
      "Precision Finding with Ultra Wideband technology (on supported iPhone models)",
      "Find items further away with the help of hundreds of millions of Apple devices in the Find My network",
      "Lost Mode notifies you when your AirTag is detected by the network",
      "All communication with the Find My network is anonymous and encrypted for privacy",
    ],
    specifications: {
      connectivity: "Bluetooth for proximity finding, Apple-designed U1 chip for Ultra Wideband and Precision Finding",
      speaker: "Built-in speaker",
      battery: "User-replaceable CR2032 coin cell battery",
      sensors: "Accelerometer",
      accessibility: "VoiceOver, Invert Colors, Reduce Motion, Speak Screen, Zoom",
      systemRequirements: "iPhone and iPod touch models with iOS 14.5 or later, iPad models with iPadOS 14.5 or later",
    },
  },
  {
    id: "apple-tv-4k",
    name: "Apple TV 4K",
    tagline: "The best of TV. And the best of Apple.",
    description: "Apple TV 4K lets you see movies and shows in stunning 4K Dolby Vision and HDR10+. Get cinematic sound with Dolby Atmos. It works with your Apple devices and services to fill your living room with entertainment.",
    price: 149,
    priceDisplay: "£149",
    category: "TV & Home",
    images: [
      "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/apple-tv-4k-hero-202210?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1664896361408",
      "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/apple-tv-4k-feature-1-202210?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1664896361408",
      "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/apple-tv-4k-feature-2-202210?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1664896361408"
    ],
    features: [
      "4K HDR with Dolby Vision and HDR10+",
      "Dolby Atmos for immersive, room-filling sound",
      "A15 Bionic chip for lightning-fast performance",
      "Siri Remote with touch-enabled clickpad",
      "Access to Apple TV+, Apple Music, Apple Arcade, and thousands of apps",
      "Seamless integration with your Apple devices",
    ],
    specifications: {
      chip: "A15 Bionic chip",
      videoOutput: "2160p, 1080p, 720p",
      audioOutput: "Dolby Atmos, Dolby Digital 7.1, Dolby Digital 5.1",
      connectivity: "HDMI 2.1, Wi-Fi 6 (802.11ax) with MIMO, Bluetooth 5.0, Gigabit Ethernet (128GB model only)",
      remote: "Siri Remote (3rd generation)",
      sizeAndWeight: "Height: 3.6 inches (92 mm), Width: 3.6 inches (92 mm), Depth: 1.2 inches (31 mm), Weight: 214 grams (Wi-Fi model) / 208 grams (Wi-Fi + Ethernet model)",
    },
  },
  {
    id: "homepod",
    name: "HomePod",
    tagline: "Profound sound. Intelligent assistant. Smart home hub.",
    description: "HomePod is a powerful smart speaker that delivers incredible high-fidelity audio. With spatial audio, it creates an immersive listening experience. It\'s also a smart home hub, allowing you to control your smart home accessories with your voice.",
    price: 299,
    priceDisplay: "£299",
    category: "TV & Home",
    images: [
      "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/homepod-select-midnight-202210?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1670557210097",
      "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/homepod-feature-1-202210?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1670557210097",
      "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/homepod-feature-2-202210?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1670557210097"
    ],
    features: [
      "High-fidelity audio with powerful woofer and five beamforming tweeters",
      "Spatial Audio for immersive sound",
      "Siri for intelligent assistance and smart home control",
      "Acts as a home hub for HomeKit accessories",
      "Intercom feature to communicate with family members",
      "Seamless integration with Apple Music and other audio services",
    ],
    specifications: {
      audioTechnology: "High-excursion woofer, five horn-loaded tweeters, four microphones for Siri",
      audioTechnology2: "Computational audio for real-time tuning",
      connectivity: "Wi-Fi 802.11n, Bluetooth 5.0, Thread",
      sizeAndWeight: "Height: 6.6 inches (168 mm), Width: 5.6 inches (142 mm), Weight: 2.5 kg",
      systemRequirements: "HomePod with the latest version of software, iPhone SE (2nd generation or later) or iPhone 8 or later with the latest version of iOS, or iPad Pro, iPad (5th generation or later), iPad Air 2 or later, or iPad mini 4 or later with the latest version of iPadOS",
    },
  },
];

export const categories = [
  {
    id: "inverters",
    name: "Inverters",
    image: "/images/macbook-air-m3.jpg",
    href: "/inverters",
  },
  {
    id: "batteries",
    name: "Batteries",
    image: "/images/iphone-16-pro.jpg",
    href: "/batteries",
  },
  {
    id: "pv-modules",
    name: "PV Modules",
    image: "/images/ipad-air.jpg",
    href: "/pv-modules",
  },
  {
    id: "accessories",
    name: "Accessories",
    image: "/images/apple-watch-series-10-new.jpg",
    href: "/accessories",
  },
  {
    id: "monitoring",
    name: "Monitoring",
    image: "/images/airpods-pro-new.jpg",
    href: "/monitoring",
  },
  {
    id: "itel",
    name: "Itel",
    image: "/images/airtag-new.jpg",
    href: "/itel",
  },
];

export const helpOptions = [
  {
    id: "shop-with-specialist",
    title: "Shop one-on-one with a Specialist in-store.",
    description: "Book a free appointment to get answers to your questions and personalised shopping help.",
    image: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/store-card-50-specialist-help-202305?wid=960&hei=1000&fmt=p-jpg&.v=1683056841324",
    href: "/shop-with-specialist",
  },
  {
    id: "today-at-apple",
    title: "Join free sessions at your Apple Store.",
    description: "Learn about your device and get help from Apple Creatives at Today at Apple.",
    image: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/store-card-50-today-at-apple-202305?wid=960&hei=1000&fmt=p-jpg&.v=1683056841324",
    href: "/today-at-apple",
  },
  {
    id: "setup-device",
    title: "Set up your new device from a Specialist.",
    description: "Book a free online session to learn the basics and get set up.",
    image: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/store-card-50-setup-device-202305?wid=960&hei=1000&fmt=p-jpg&.v=1683056841324",
    href: "/setup-device",
  },
];

export const storeFeatures = [
  {
    id: "finance",
    title: "Get 0% finance for 12 months.",
    description: "Limited time only.",
    icon: "💳",
    href: "/finance",
  },
  {
    id: "trade-in",
    title: "Trade in your device, get credit towards a new one.",
    description: "",
    icon: "🔄",
    href: "/trade-in",
  },
  {
    id: "customize",
    title: "Customise your Mac and create your own style of Apple Watch.",
    description: "",
    icon: "🛠️",
    href: "/customize",
  },
  {
    id: "engrave",
    title: "Make them yours.",
    description: "Engrave a mix of emoji, names and numbers for free.",
    icon: "🎁",
    href: "/engrave",
  },
];

export const accessoryCategories = [
  {
    id: "in-with-the-new",
    title: "In with the new.",
    description: "The accessories you love, designed for the products you treasure.",
    image: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/store-card-50-accessories-in-with-the-new-202305?wid=960&hei=1000&fmt=p-jpg&.v=1683056841324",
    href: "/accessories",
  },
  {
    id: "loud-and-clear",
    title: "Loud and clear.",
    description: "Unparalleled choices for rich, high-quality sound.",
    image: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/store-card-50-accessories-loud-and-clear-202305?wid=960&hei=1000&fmt=p-jpg&.v=1683056841324",
    href: "/accessories",
  },
  {
    id: "apple-music-free",
    title: "Get 3 months of Apple Music free.",
    description: "Included with the purchase of selected audio devices.",
    image: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/store-card-50-accessories-apple-music-free-202305?wid=960&hei=1000&fmt=p-jpg&.v=1683056841324",
    href: "/entertainment",
  },
];


export const footerNavigation = [
  {
    title: "Shop and Learn",
    links: [
      { name: "Store", href: "/store" },
      { name: "Mac", href: "/mac" },
      { name: "iPad", href: "/ipad" },
      { name: "iPhone", href: "/iphone" },
      { name: "Watch", href: "/watch" },
      { name: "AirPods", href: "/airpods" },
      { name: "TV & Home", href: "/tv-home" },
      { name: "AirTag", href: "/airtag" },
      { name: "Accessories", href: "/accessories" },
      { name: "Gift Cards", href: "/gift-cards" },
    ],
  },
  {
    title: "Apple Services",
    links: [
      { name: "Apple Music", href: "/apple-music" },
      { name: "Apple TV+", href: "/apple-tv-plus" },
      { name: "Apple Arcade", href: "/apple-arcade" },
      { name: "Apple Fitness+", href: "/apple-fitness-plus" },
      { name: "Apple News+", href: "/apple-news-plus" },
      { name: "Apple Podcasts", href: "/apple-podcasts" },
      { name: "Apple Books", href: "/apple-books" },
      { name: "App Store", href: "/app-store" },
      { name: "iCloud", href: "/icloud" },
    ],
  },
  {
    title: "For Business",
    links: [
      { name: "Apple and Business", href: "/business" },
      { name: "Shop for Business", href: "/shop-for-business" },
    ],
  },
  {
    title: "For Education",
    links: [
      { name: "Apple and Education", href: "/education" },
      { name: "Shop for Education", href: "/shop-for-education" },
    ],
  },
  {
    title: "Apple Values",
    links: [
      { name: "Accessibility", href: "/accessibility" },
      { name: "Environment", href: "/environment" },
      { name: "Privacy", href: "/privacy" },
      { name: "Supplier Responsibility", href: "/supplier-responsibility" },
    ],
  },
  {
    title: "About Apple",
    links: [
      { name: "Newsroom", href: "/newsroom" },
      { name: "Apple Leadership", href: "/leadership" },
      { name: "Job Opportunities", href: "/jobs" },
      { name: "Investors", href: "/investors" },
      { name: "Ethics & Compliance", href: "/ethics-compliance" },
      { name: "Contact Apple", href: "/contact" },
    ],
  },
];

export const socialMediaLinks = [
  { name: "Facebook", href: "https://www.facebook.com/apple", icon: "/images/facebook.svg" },
  { name: "Twitter", href: "https://twitter.com/apple", icon: "/images/twitter.svg" },
  { name: "Instagram", href: "https://www.instagram.com/apple", icon: "/images/instagram.svg" },
  { name: "YouTube", href: "https://www.youtube.com/apple", icon: "/images/youtube.svg" },
];

export const legalLinks = [
  { name: "Privacy Policy", href: "/privacy-policy" },
  { name: "Terms of Use", href: "/terms-of-use" },
  { name: "Sales and Refunds", href: "/sales-and-refunds" },
  { name: "Legal", href: "/legal" },
  { name: "Site Map", href: "/site-map" },
];


