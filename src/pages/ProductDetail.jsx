import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { background, DKGLogo } from "../assets";
import ResponsiveHeader from "../components/ResponsiveHeader";

const productData = [
  {
    id: 0,
    name: 'GPS Factory',
    shortDescription: 'DKG Labs has partnered with multiple chip manufacturers...',
    longDescription: `
      Our GPS Factory product is a robust tracking solution designed to offer high precision and reliability.
      This system supports various use cases across industries, including education, logistics, and healthcare.
      With remote control capabilities, real-time location updates, and customizable geofencing, it sets a new benchmark in GPS tracking.
      
      Our platform also supports multi-device integration and provides real-time analytics via the dashboard.
      Whether you need to track school buses, mining vehicles, or healthcare assets, GPS Factory delivers a scalable and cost-effective solution.
    `,
    images: ['/imagesdkg/Gpsfactory_image_1.png','/imagesdkg/ora3.png', '/imagesdkg/ora_1.png'],
    specs: [
      { title: 'Application Areas', items: ['Student Tracking', 'Asset Management'] },
      { title: 'Specifications', items: ['Remote cut-off', 'Geo-fence'] },
    ]
  },
  // Add more products with `id`, `name`, etc...
  {
  id: 1,
  name: 'Sensor Factory',
  shortDescription: 'Sensor Factory is DKG Labs’ versatile platform for real-time sensor-based monitoring across industries.',
  longDescription: `
    Sensor Factory is a smart, scalable solution designed to collect and analyze real-time data using a wide array of sensors.
    Built for industrial, agricultural, and smart city applications, it enables predictive maintenance, energy optimization, and environmental monitoring.

    With support for temperature, humidity, gas, smoke, pressure, and motion sensors, the platform helps automate operations and reduce manual overhead.
    The system integrates seamlessly with dashboards for alerts, visualization, and decision-making.

    Sensor Factory is ideal for IoT deployments in factories, greenhouses, waste management systems, and infrastructure health monitoring.
  `,
  images: [
    '/imagesdkg/Lora3.jpg',
    '/imagesdkg/Lora.png',
    '/imagesdkg/Lora2.jpg'
  ],
  specs: [
    { title: 'Application Areas', items: ['Industrial Automation', 'Smart Agriculture', 'Environmental Monitoring'] },
    { title: 'Supported Sensors', items: ['Temperature', 'Humidity', 'Gas', 'Smoke', 'Pressure', 'Motion'] }
    ]
  },

  {
  id: 2,
  name: 'ORA Series Devices',
  shortDescription: 'A suite of LoRa and ESP32-based IoT modules—BASIC-ORA577, ADVANCE-ORA597, and ECONOMY-ORA547—designed for scalable, long-range, low-power applications.',
  longDescription: `
    The ORA series includes BASIC-ORA577, ADVANCE-ORA597, and ECONOMY-ORA547, each designed for specific industrial and smart city applications using LoRa and ESP32 technologies.

    These devices support a wide range of use cases like fleet management, predictive maintenance, edge intelligence, and smart supply chains.
    With ultra-low power consumption, built-in GPS, WiFi, Bluetooth, and OLED displays, the ORA series is perfect for embedded IoT solutions.

    Whether you're monitoring urban water supply, managing autonomous transportation, or building a real-time location system, the ORA series delivers the performance and flexibility required.
  `,
  images: [
    '/imagesdkg/LoRa3.jpg',
    '/imagesdkg/LoRa.png',
    '/imagesdkg/LoRA2.jpg'
  ],
  specs: [
    {
      title: 'BASIC-ORA577 - Application Areas',
      items: [
        'Perimeter Security & Access Control',
        'Real-Time Location System (RTLS)',
        'Real-Time Monitoring of Shipments',
        'Real-Time Visibility',
        'Route Optimization',
        'Smart Supply Chain',
        'Time Sensitive Networks',
        'Warehouse Optimization',
        'Automatic Fleet Routing (Telemetric)',
        'Autonomous Transportation Logistics',
        'Baggage Management',
        'Edge Intelligence',
        'Enterprise Asset Management',
        'Fleet Management (FM)',
        'High Speed Network Infrastructure',
        'Indoor Positioning System (IPS)',
        'Industrial Digital Thread',
        'Industrial Wearables',
        'Intelligent Urban Water Supply'
      ]
    },
    {
      title: 'BASIC-ORA577 - Technology Overview',
      items: [
        'LoRa® and LoRaWAN™ LPWAN communication',
        'Optimized for battery, capacity, range, and cost',
        'Competes with other LPWAN technologies for IoT scalability'
      ]
    },
    {
      title: 'BASIC-ORA577 - Features',
      items: [
        'Long range communication with LoRa protocol',
        'Ultra low power consumption',
        'Onboard LiPo cell charging and management',
        'Compatible with Arduino IDE'
      ]
    },
    {
      title: 'BASIC-ORA577 - Specifications',
      items: [
        'LoRa EU/US bands',
        'Remote sensing and low-power applications',
        'uFL antenna socket, +20dBm transmit, -139dBm receive',
        'Operating frequency: 868MHz – 915MHz',
        'Digital RSSI function',
        'Operating voltage: 3.3V',
        'Current receive: 14mA, sleep: 1mA, super sleep: 300uA',
        'LiPo charge and battery monitoring support'
      ]
    },
    {
      title: 'ADVANCE-ORA597 - Application Areas',
      items: [
        'Autonomous Transportation in Logistics',
        'Edge Intelligence',
        'Enterprise Asset Management',
        'Geo-fencing',
        'High Speed Network Infrastructure',
        'Industrial Digital Thread',
        'Industrial Wearables',
        'INFINITE Platform for Virtual Domains',
        'Location Tracking',
        'Predictive-based Maintenance (PBM)'
      ]
    },
    {
      title: 'ADVANCE-ORA597 - Technology Overview',
      items: [
        'LoRa physical layer + LoRaWAN network protocol',
        'Supports long-range (10+ km) low-power communication',
        'Ideal for remote and rural IoT applications in mining, energy, logistics'
      ]
    },
    {
      title: 'ADVANCE-ORA597 - Specifications',
      items: [
        'Voltage: 1.8~3.7v',
        'Frequency: 433MHz/868MHz/915MHz',
        'Transmit power: +20dBm',
        'Data rate: 1.2K~300Kbps (FSK), 0.018K~37.5Kbps (LoRa)',
        'Temperature: -40℃ to +85℃',
        'Digital RSSI, low voltage & temp sensors',
        'WiFi + Bluetooth (ESP32 REV1)',
        '4MB Flash, 3D Antenna',
        'GPS NEO-6M module with EEPROM & backup battery',
        'LED status indicators and power control button'
      ]
    },
    {
      title: 'ECONOMY-ORA547 - Application Areas',
      items: [
        'Autonomous Manufacturing',
        'Intelligent Urban Water Supply',
        'Collaborative Robotics',
        'Intrusion Detection Systems (IDS)',
        'Edge Intelligence',
        'Real-Time Location System (RTLS)',
        'Enterprise Asset Management',
        'Visual Quality Detection',
        'High Speed Network Infrastructure',
        'Time Sensitive Networks',
        'Industrial Digital Thread',
        'Smart Supply Chain',
        'Industrial Wearables'
      ]
    },
    {
      title: 'ECONOMY-ORA547 - Technology Overview',
      items: [
        'Heltec WiFi Kit 32 (ESP32-based) with OLED display',
        'Supports WiFi/Bluetooth, OLED visualization, and Arduino IDE',
        'Perfect for smart lighting, sensor tracking, parking, radiation detection'
      ]
    },
    {
      title: 'ECONOMY-ORA547 - Specifications',
      items: [
        'CPU: ESP32, 240 MHz dual core',
        'WiFi: 150Mbps, 802.11 b/g/n/e/i',
        'Bluetooth: 4.2 (BLE)',
        'Flash: 4MB',
        'USB-Serial: CP2102',
        'Radio: Semtech SX1276, IPX antenna',
        'OLED: 0.96″, SSD1306, 128×64 px',
        'Battery: Li-Ion/Li-Po with 2-pin socket & charging circuit',
        'Board size: 52 x 25.4 x 10.3 mm'
      ]
    }
  ]
  },
  {
    id: 3,
    name: 'OBD (On-Board Diagnostics) Telematics',
    shortDescription: 'Plug-and-play OBD-II telematics hardware and analytics for real-time vehicle health, DTC fault codes, and driver behavior monitoring.',
    longDescription: `
      DKG Labs’ OBD-II Telematics device plugs directly into the standard 16-pin diagnostic port found in modern passenger and commercial vehicles, requiring zero wiring or installation downtime.

      It continuously streams engine telemetry—including RPM, coolant temperature, battery voltage, fuel consumption, and Diagnostic Trouble Codes (DTCs)—to the cloud over 4G LTE/GPRS. Fleet operators and automotive service providers gain proactive maintenance alerts, trip history, and driver safety scoring (harsh braking, rapid acceleration, and excessive idling).
    `,
    images: ['/imagesdkg/Gpsfactory_image_1.png', '/imagesdkg/ora3.png'],
    specs: [
      { title: 'Application Areas', items: ['Connected Fleet Diagnostics', 'Usage-Based Insurance (UBI)', 'Preventive Vehicle Maintenance', 'Driver Behavior Analytics'] },
      { title: 'Supported Protocols', items: ['ISO 15765-4 (CAN)', 'ISO 14230-4 (KWP2000)', 'ISO 9141-2', 'SAE J1850 PWM / VPW'] },
      { title: 'Key Specifications', items: ['Standard 16-pin J1962 OBD-II connector', 'Integrated GNSS + 4G LTE Cat-1 / 2G fallback', 'Built-in 3-axis accelerometer for crash/tamper detection', 'Plug-out & low-battery instant alerts'] }
    ]
  },
  {
    id: 4,
    name: 'Car Tracker',
    shortDescription: 'Compact, tamper-resistant GPS & 4G LTE vehicle tracker with live route playback, geo-fencing, and remote engine immobilization.',
    longDescription: `
      Built for personal vehicles, rental fleets, and commercial transport, the DKG Labs Car Tracker delivers continuous real-time location tracking with sub-5-meter GNSS accuracy.

      Equipped with an internal backup battery, ignition detection, and optional remote relay cut-off, it protects vehicles against unauthorized movement and theft. Historical route playback, idle-time reports, and instant SMS/push notifications keep owners and dispatchers in complete control.
    `,
    images: ['/imagesdkg/Gpsfactory_image_1.png', '/imagesdkg/ora_1.png'],
    specs: [
      { title: 'Application Areas', items: ['Personal Vehicle Security', 'Car Rental & Leasing Fleets', 'Cab & Last-Mile Delivery Tracking', 'Anti-Theft Immobilization'] },
      { title: 'Core Features', items: ['Real-time GNSS tracking & 90-day route playback', 'Custom geo-fence entry/exit alerts', 'Remote engine cut-off via relay', 'Overspeed, towing & power-disconnect alarms'] },
      { title: 'Key Specifications', items: ['Operating voltage: 9V – 36V DC', 'GNSS sensitivity: -165 dBm tracking', 'Internal Li-Po backup battery', 'IP65 dust & splash-resistant enclosure'] }
    ]
  },
  {
    id: 5,
    name: 'Mobile App SDK',
    shortDescription: 'Cross-platform Android & iOS SDK for rapid integration of live IoT telemetry, BLE/Wi-Fi device provisioning, and real-time alerts.',
    longDescription: `
      The DKG Labs Mobile App SDK empowers engineering teams to embed connected-device capabilities directly into native Android (Kotlin/Java), iOS (Swift), and React Native / Flutter mobile applications.

      It abstracts low-level MQTT/WebSocket streaming, BLE/Wi-Fi onboarding, offline data caching, and token-based authentication into clean, well-documented APIs—cutting mobile IoT development time from months to days.
    `,
    images: ['/imagesdkg/LoRa.png', '/imagesdkg/LoRA2.jpg'],
    specs: [
      { title: 'Platform Support', items: ['Android (API 24+)', 'iOS (14.0+)', 'React Native & Flutter bridges'] },
      { title: 'Core Capabilities', items: ['BLE & SoftAP device provisioning', 'Real-time MQTT / WebSocket telemetry streams', 'Live map & trip visualization widgets', 'Push notification & threshold alert hooks'] },
      { title: 'Security & Reliability', items: ['TLS 1.3 encrypted transport', 'OAuth2 / JWT session management', 'Automatic offline queuing & sync'] }
    ]
  },
  {
    id: 6,
    name: 'Device Management Console',
    shortDescription: 'Unified cloud console for provisioning, monitoring, OTA firmware updates, and role-based governance across thousands of IoT devices.',
    longDescription: `
      The DKG Labs Device Management Console is a centralized, multi-tenant web platform built to operate large-scale IoT deployments reliably.

      Operations teams can onboard devices in bulk, inspect live connectivity and battery health, push signed Over-The-Air (OTA) firmware updates with staged rollbacks, and configure automated rule-based alerts—all from a single pane of glass.
    `,
    images: ['/imagesdkg/product_page.jpg', '/imagesdkg/LoRa3.jpg'],
    specs: [
      { title: 'Application Areas', items: ['Enterprise Fleet & Asset Operations', 'Smart Factory & Utility Gateways', 'Multi-Site IoT Infrastructure'] },
      { title: 'Management Features', items: ['Zero-touch bulk device provisioning', 'Staged Over-The-Air (OTA) firmware updates', 'Real-time health, signal & battery diagnostics', 'Configurable rule engine & webhook integrations'] },
      { title: 'Governance & Scale', items: ['Role-Based Access Control (RBAC)', 'Multi-tenant organization hierarchy', 'Audit logs & REST/MQTT APIs'] }
    ]
  }
];

export default function ProductDetail() {
  // ✅ Place this block right after function declaration
  const { id } = useParams();
  const product = productData.find(p => p.id === parseInt(id));

  if (!product) {
    return <div className="text-white p-10">Product not found.</div>;
  }

  return (
    <div className="text-white px-6 py-10 bg-[#0b0c1a] min-h-screen">

       <ResponsiveHeader />

      <div className="max-w-6xl mx-auto pt-20">
        <Link
          to="/product"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-blue-300 bg-blue-500/10 border border-blue-500/40 shadow-[0_8px_24px_rgba(59,130,246,0.18)] hover:shadow-[0_14px_34px_rgba(59,130,246,0.34)] hover:bg-blue-500/20 hover:text-white transition-all duration-300 mb-6"
        >
          ← Back to Products
        </Link>

        <h1 className="text-4xl font-bold mb-4 text-white">{product.name}</h1>
        <p className="text-gray-300 mb-8 text-lg">{product.shortDescription}</p>

        {/* 🖼️ Product Images */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-10">
          {product.images.map((src, i) => (
            <img key={i} src={src} alt={`${product.name} ${i + 1}`} className="rounded-xl border border-blue-500/30 shadow-[0_8px_24px_rgba(59,130,246,0.16)] object-cover w-full h-56" />
          ))}
        </div>

        {/* 📝 Long Description */}
        <div className="mb-10 whitespace-pre-wrap text-gray-300 leading-relaxed bg-[#111427] border border-blue-500/30 shadow-[0_8px_24px_rgba(59,130,246,0.16)] rounded-2xl p-6">{product.longDescription.trim()}</div>

        {/* 📊 Specs and Features */}
        <div className="grid md:grid-cols-2 gap-6">
          {product.specs.map((section, i) => (
            <div key={i} className="bg-[#111427] border border-blue-500/30 shadow-[0_8px_24px_rgba(59,130,246,0.16)] rounded-2xl p-6">
              <h2 className="text-xl font-semibold text-blue-300 mb-3">{section.title}</h2>
              <ul className="list-disc list-inside space-y-1.5 text-gray-300 text-sm">
                {section.items.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


