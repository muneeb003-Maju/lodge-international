// ─────────────────────────────────────────────────────────────────
//  LODGE INTERNATIONAL — ALL WEBSITE CONTENT
//  Edit anything here; the whole site updates. No database needed.
// ─────────────────────────────────────────────────────────────────

const M = './media/';

export const SITE = {
  name: 'Lodge International',
  group: 'The Lodge Group of Companies',
  tagline: 'Global Partners',
  logo: M + 'logo.png',
  logoWhite: M + 'logo-white.png',
  city: 'Karachi, Pakistan',
  coords: '24.86° N · 67.00° E',
  phone: '+92 21 32400442',
  phoneLink: 'tel:+922132400442',
  email: 'info@lodgegroup.com.pk',
  whatsapp: '+92 300 7587682',
  whatsappLink: 'https://wa.me/923007587682',
  website: 'www.lodgegroup.com.pk',
  websiteLink: 'https://www.lodgegroup.com.pk',
  year: 2026,
  video: M + 'videos/loop.mp4',
  poster: M + 'videos/poster.webp',
};

// Pages (hash routes). id becomes the URL: #services, #about …
export const PAGES = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'industries', label: 'Industries' },
  { id: 'process', label: 'How It Works' },
  { id: 'about', label: 'About' },
  { id: 'track', label: 'Track' },
  { id: 'contact', label: 'Contact' },
];

export const HERO = {
  kicker: 'Import • Export • Logistics',
  lines: ['Import and export,', 'handled end to end.'],
  text: 'Sourcing, freight, customs clearance and delivery from Karachi to markets worldwide.',
  commitment: 'Your cargo. Our commitment.',
};

// ⚠ Sample figures — replace with real numbers
export const STATS = [
  { value: 15, suffix: '+', label: 'Years of experience' },
  { value: 50, suffix: '+', label: 'Countries served' },
  { value: 10000, suffix: '+', label: 'Shipments handled' },
  { value: 30, suffix: '+', label: 'Partner carriers' },
];

export const SERVICES = [
  {
    slug: 'import', icon: 'import', title: 'Import Services', short: 'From overseas sourcing to your doorstep in Pakistan.', img: M + 'port.webp',
    body: 'We manage the full import chain: supplier coordination abroad, booking with carriers, pre-arrival documents, customs clearance at Karachi Port, Port Qasim or Jinnah International, and delivery to your warehouse or factory.',
    points: ['Supplier and origin coordination', 'Booking with sea and air carriers', 'Pre-arrival document checks', 'Duty and tax assessment support', 'Port release and inland delivery'],
  },
  {
    slug: 'export', icon: 'export', title: 'Export Services', short: 'Connect your products with markets around the world.', img: M + 'sea.webp',
    body: 'From factory pickup to on-board confirmation, we prepare your cargo and its paperwork so it leaves Pakistan on time and arrives ready for the buyer’s customs.',
    points: ['Factory pickup and container stuffing', 'Export documentation and Form-E', 'Certificates of origin', 'Carrier booking and space allocation', 'Shipment updates until arrival'],
  },
  {
    slug: 'customs', icon: 'customs', title: 'Customs Clearance', short: 'Coordinated clearance, with the paperwork in order.', img: M + 'videos/poster.webp',
    body: 'Licensed clearance handling with careful HS classification and complete filings, so cargo is not held at the port waiting for corrections.',
    points: ['Goods declaration filing', 'HS code classification', 'Examination and assessment coordination', 'Duty, tax and exemption guidance', 'Release and gate-out'],
  },
  {
    slug: 'sea', icon: 'sea', title: 'Sea Freight (FCL/LCL)', short: 'Flexible ocean freight for full or shared containers.', img: M + 'sea.webp',
    body: 'A practical choice for large-volume shipments. We coordinate your ocean freight from booking through arrival, whether you need a full container or shared space.',
    points: ['Full container load (FCL) & less than container load (LCL)', 'Port-to-port and door-to-door coordination', 'Import and export documentation support', '20′, 40′, 40′HC and reefer equipment'],
  },
  {
    slug: 'air', icon: 'air', title: 'Air Freight', short: 'Time-sensitive cargo, moved with care and speed.', img: M + 'air.webp',
    body: 'When timing matters, air freight keeps your supply chain moving. We book space, prepare airway bills and coordinate pickup and delivery at both ends.',
    points: ['Express and consolidated options', 'Airport-to-airport or door-to-door', 'Handling for sensitive and high-value cargo', 'Airway bill and documentation'],
  },
  {
    slug: 'land', icon: 'land', title: 'Land Transport', short: 'Reliable road connections for the final mile.', img: M + 'land.webp',
    body: 'Road transport links the port with your premises and connects cities across Pakistan, with trucks and containers matched to the load.',
    points: ['Port-to-door haulage', 'Full and part truckloads', 'Containerised and flatbed trucks', 'Inter-city distribution'],
  },
  {
    slug: 'warehousing', icon: 'warehouse', title: 'Warehousing & Distribution', short: 'Storage and distribution to keep your goods moving.', img: M + 'warehouse.webp',
    body: 'Short and long-term storage with handling, so goods can be held, sorted and dispatched when your customers need them.',
    points: ['Short and long-term storage', 'Receiving, sorting and palletising', 'Inventory handling', 'Scheduled dispatch and distribution'],
  },
  {
    slug: 'documentation', icon: 'docs', title: 'Documentation & Trade Compliance', short: 'The right documentation at every stage of trade.', img: M + 'electronics.webp',
    body: 'Trade runs on paperwork. We prepare and check the documents each shipment needs, so cargo moves without avoidable holds.',
    points: ['Bills of lading and airway bills', 'Commercial invoice and packing list checks', 'Certificates and permits', 'Compliance review before shipping'],
  },
];

export const MODES = [
  { id: 'sea', name: 'Sea Freight', img: M + 'sea.webp', title: 'Across oceans. Without complications.', text: 'A practical choice for large-volume shipments. We coordinate your ocean freight from booking through arrival, whether you need a full container or shared space.', points: ['Full container load (FCL) & less than container load (LCL)', 'Port-to-port and door-to-door coordination', 'Import and export documentation support'] },
  { id: 'air', name: 'Air Freight', img: M + 'air.webp', title: 'When time is the priority.', text: 'Fast, coordinated air cargo for urgent, light or high-value shipments, with space booked on direct and connecting flights.', points: ['Express and consolidated air cargo', 'Airport-to-door delivery', 'Care for sensitive and high-value goods'] },
  { id: 'land', name: 'Land Transport', img: M + 'land.webp', title: 'The road between port and door.', text: 'Dependable trucking that links the port with your premises and moves cargo between cities across Pakistan.', points: ['Full and part truckloads', 'Port-to-door haulage', 'Inter-city distribution'] },
];

export const PROCESS = [
  { title: 'Inquiry', text: 'Tell us what you need to move, and where it needs to go.', more: 'Share the cargo type, weight or volume, origin, destination and ready date. A short call or WhatsApp message is enough to start.' },
  { title: 'Quotation', text: 'Receive a clear quote tailored to your shipment.', more: 'We compare routes and modes and send a quote that lists freight, local charges and clearance, so you know the costs before you commit.' },
  { title: 'Shipment & Clearance', text: 'We coordinate freight, paperwork and customs.', more: 'Bookings, documents and customs filings are handled by one team, with updates at each milestone.' },
  { title: 'Delivery', text: 'Your cargo arrives at its agreed destination.', more: 'Final-mile transport to your door, with delivery confirmation once the cargo is received.' },
];

export const FAQ = [
  { q: 'What information do you need for a quote?', a: 'Cargo description, weight or volume, origin and destination, shipping mode if known, and when the goods will be ready.' },
  { q: 'Do you handle both import and export?', a: 'Yes. We coordinate import and export shipments by sea, air and road, including customs clearance in Pakistan.' },
  { q: 'Can you deliver door to door?', a: 'Yes. We can arrange pickup at origin and delivery to your premises, or handle only the parts of the journey you need.' },
  { q: 'How will I know where my shipment is?', a: 'You receive updates at each stage, and your account manager is available by phone, email or WhatsApp.' },
];

export const INDUSTRIES = [
  { name: 'Textiles & Garments', img: M + 'textiles.webp', text: 'Yarn, fabric, home textiles and apparel for export markets.' },
  { name: 'Food & Agriculture', img: M + 'food.webp', text: 'Rice, spices, fruit and other perishables with timing that matters.' },
  { name: 'Machinery & Engineering', img: M + 'machinery.webp', text: 'Heavy and oversized equipment, parts and project cargo.' },
  { name: 'Chemicals', img: M + 'chemicals.webp', text: 'Regulated cargo moved with the right documents and handling.' },
  { name: 'Electronics', img: M + 'electronics.webp', text: 'High-value goods that need care, security and speed.' },
  { name: 'Pharmaceuticals', img: M + 'pharma.webp', text: 'Medicines and medical supplies with careful coordination.' },
  { name: 'Automotive & Auto Parts', img: M + 'land.webp', text: 'Spare parts and components for assembly and aftermarket.' },
  { name: 'Furniture & Home Goods', img: M + 'warehouse.webp', text: 'Bulky consumer goods packed and moved without damage.' },
  { name: 'Construction Materials', img: M + 'port.webp', text: 'Steel, tiles, fittings and building supplies in volume.' },
];

// Globe routes from Karachi (lat, lon)
export const ORIGIN = { name: 'Karachi', lat: 24.86, lon: 67.0 };
export const REGIONS = [
  { name: 'Middle East', hub: 'Jebel Ali', lat: 25.0, lon: 55.1 },
  { name: 'China & Far East', hub: 'Shanghai', lat: 31.2, lon: 121.5 },
  { name: 'Europe', hub: 'Rotterdam', lat: 51.9, lon: 4.5 },
  { name: 'North America', hub: 'New York', lat: 40.7, lon: -74.0 },
  { name: 'Africa', hub: 'Mombasa', lat: -4.0, lon: 39.7 },
];

export const WHY = [
  { title: 'Licensed customs handling', text: 'Clearance coordinated with attention to local requirements.' },
  { title: 'Door-to-door coordination', text: 'One point of contact, from origin through final delivery.' },
  { title: 'Transparent pricing', text: 'A clear view of the costs involved in your shipment.' },
  { title: 'Shipment updates', text: 'Keep informed as your cargo moves through each stage.' },
  { title: 'Dedicated account manager', text: 'A person who understands your business and your cargo.' },
];

export const GROUP = [
  { name: 'Lodge International', logo: M + 'logo.png', text: 'Import, export and freight forwarding from Karachi to markets worldwide.' },
  { name: 'Tamkeen Enterprises', logo: M + 'tamkeen.png', text: 'A sister company within The Lodge Group of Companies.' },
];

export const ABOUT = {
  title: 'Based in Karachi. Connected to the world.',
  text: [
    'Lodge International is an import, export and freight forwarding company, part of The Lodge Group of Companies. We connect Pakistan’s businesses with international markets, coordinating cargo across key trade regions.',
    'From the first document to the final delivery, we bring your import, export and logistics needs together, with your cargo at the heart of every step.',
  ],
  values: [
    { title: 'Responsibility', text: 'Your cargo is our responsibility from pickup to delivery.' },
    { title: 'Clarity', text: 'Clear quotes, clear documents, clear updates.' },
    { title: 'Partnership', text: 'Long-term relationships with shippers and carriers.' },
  ],
};

// Demo tracking — try LI-240518, LI-240902, LI-241177
export const SHIPMENTS = {
  'LI-240518': { mode: 'Sea · FCL 40′HC', from: 'Shanghai, CN', to: 'Karachi, PK', eta: '14 Dec 2026', step: 3, steps: ['Booked', 'Departed origin', 'In transit', 'Arrived Karachi', 'Customs cleared', 'Delivered'] },
  'LI-240902': { mode: 'Air · Express', from: 'Karachi, PK', to: 'Frankfurt, DE', eta: '09 Dec 2026', step: 2, steps: ['Booked', 'At origin airport', 'Departed', 'Arrived FRA', 'Delivered'] },
  'LI-241177': { mode: 'Land · FTL', from: 'Karachi, PK', to: 'Lahore, PK', eta: '08 Dec 2026', step: 4, steps: ['Loaded', 'Departed Karachi', 'Sukkur', 'Multan', 'Delivered'] },
};
