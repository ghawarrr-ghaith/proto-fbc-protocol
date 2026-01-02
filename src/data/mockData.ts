import { Product, CategoryDetails } from '../types';

export const PRODUCTS: Product[] = [
  // --- DESKTOPS ---
  {
    id: 'SYS-001',
    category: 'DESKTOPS',
    name: 'MONOLITH MK.I',
    price: 3499,
    specs: { "CPU": 'Intel i9-14900K', "GPU": 'RTX 4090', "RAM": '64GB DDR5', "Storage": '4TB NVMe' },
    tagline: 'UNYIELDING COMPUTATIONAL FORCE.',
    image: 'linear-gradient(135deg, #1a1a1a 0%, #333 100%)',
    status: 'OPTIMAL'
  },
  {
    id: 'SYS-002',
    category: 'DESKTOPS',
    name: 'VORTEX COMPRESSOR',
    price: 2199,
    specs: { "CPU": 'Ryzen 9 7950X', "GPU": 'RX 7900 XTX', "RAM": '32GB DDR5', "Storage": '2TB NVMe' },
    tagline: 'HIGH VELOCITY RENDERING.',
    image: 'linear-gradient(135deg, #2a2a2a 0%, #444 100%)',
    status: 'STABLE'
  },
  
  // --- LAPTOPS ---
  {
    id: 'MOB-001',
    category: 'LAPTOPS',
    name: 'PHANTOM BLADE 16',
    price: 2699,
    specs: { "Screen": "16' OLED 240Hz", "CPU": "Intel i9-13980HX", "GPU": "RTX 4080", "RAM": "32GB" },
    tagline: 'PORTABLE REALITY ANCHOR.',
    image: 'linear-gradient(135deg, #111 0%, #222 100%)',
    status: 'DEPLOYED'
  },
  {
    id: 'MOB-002',
    category: 'LAPTOPS',
    name: 'STEALTH VECTOR',
    price: 1899,
    specs: { "Screen": "14' IPS 165Hz", "CPU": "Ryzen 9 7940HS", "GPU": "RTX 4070", "RAM": "16GB" },
    tagline: 'COVERT OPERATIONS UNIT.',
    image: 'linear-gradient(135deg, #222 0%, #333 100%)',
    status: 'READY'
  },

  // --- CPU ---
  {
    id: 'CPU-001',
    category: 'CPU',
    name: 'INTEL CORE i9-14900KS',
    price: 699,
    specs: { "Cores": "24 (8P + 16E)", "Threads": "32", "Max Clock": "6.2 GHz", "Socket": "LGA1700" },
    tagline: 'CENTRAL INTELLIGENCE.',
    image: 'linear-gradient(135deg, #004488 0%, #002244 100%)',
    status: 'LIMITED'
  },
  {
    id: 'CPU-002',
    category: 'CPU',
    name: 'AMD RYZEN 7 7800X3D',
    price: 399,
    specs: { "Cores": "8", "Threads": "16", "L3 Cache": "96MB", "Socket": "AM5" },
    tagline: 'GAMING SUPREMACY.',
    image: 'linear-gradient(135deg, #882200 0%, #441100 100%)',
    status: 'AVAILABLE'
  },

  // --- GPU ---
  {
    id: 'GPU-001',
    category: 'GPU',
    name: 'NVIDIA RTX 4090 FE',
    price: 1599,
    specs: { "VRAM": "24GB G6X", "Cores": "16384", "Bus": "384-bit", "TDP": "450W" },
    tagline: 'GRAPHICAL SINGULARITY.',
    image: 'linear-gradient(135deg, #333 0%, #555 100%)',
    status: 'IN STOCK'
  },
  {
    id: 'GPU-002',
    category: 'GPU',
    name: 'AMD RADEON RX 7900 XTX',
    price: 999,
    specs: { "VRAM": "24GB G6", "Stream Proc": "6144", "Bus": "384-bit", "TDP": "355W" },
    tagline: 'RED TEAM HEAVYWEIGHT.',
    image: 'linear-gradient(135deg, #441111 0%, #220000 100%)',
    status: 'AVAILABLE'
  },

  // --- RAM ---
  {
    id: 'RAM-001',
    category: 'RAM',
    name: 'DOMINATOR TITANIUM 64GB',
    price: 289,
    specs: { "Type": "DDR5", "Speed": "6600MT/s", "Capacity": "2x32GB", "Latency": "CL32" },
    tagline: 'VOLATILE MEMORY BANK.',
    image: 'linear-gradient(135deg, #222 0%, #333 100%)',
    status: 'AVAILABLE'
  },
  {
    id: 'RAM-002',
    category: 'RAM',
    name: 'TRIDENT Z5 RGB 32GB',
    price: 129,
    specs: { "Type": "DDR5", "Speed": "6000MT/s", "Capacity": "2x16GB", "Latency": "CL30" },
    tagline: 'HIGH FREQUENCY ACCESS.',
    image: 'linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%)',
    status: 'AVAILABLE'
  },

  // --- STORAGE ---
  {
    id: 'STR-001',
    category: 'STORAGE',
    name: 'SAMSUNG 990 PRO 2TB',
    price: 179,
    specs: { "Type": "NVMe M.2", "Read": "7450 MB/s", "Write": "6900 MB/s", "Interface": "Gen 4" },
    tagline: 'DATA ARCHIVAL UNIT.',
    image: 'linear-gradient(135deg, #000 0%, #111 100%)',
    status: 'AVAILABLE'
  },
  {
    id: 'STR-002',
    category: 'STORAGE',
    name: 'WD BLACK SN850X 4TB',
    price: 329,
    specs: { "Type": "NVMe M.2", "Read": "7300 MB/s", "Write": "6600 MB/s", "Interface": "Gen 4" },
    tagline: 'MASS STORAGE VAULT.',
    image: 'linear-gradient(135deg, #111 0%, #000 100%)',
    status: 'LOW STOCK'
  },
  {
    id: 'STR-003',
    category: 'STORAGE',
    name: 'SANDISK EXTREME PRO 4TB',
    price: 299,
    specs: { "Type": "External SSD", "Speed": "2000 MB/s", "Interface": "USB 3.2", "Rating": "IP55" },
    tagline: 'FIELD DATA TRANSPORT.',
    image: 'linear-gradient(135deg, #331100 0%, #220000 100%)',
    status: 'AVAILABLE'
  },

  // --- CASES ---
  {
    id: 'CAS-001',
    category: 'CASES',
    name: 'HYTE Y70 TOUCH',
    price: 359,
    specs: { "Form Factor": "ATX", "Panel": "4K Touchscreen", "Glass": "Panoramic", "Slots": "4 Slot GPU" },
    tagline: 'VISUAL CONTAINMENT UNIT.',
    image: 'linear-gradient(135deg, #333 0%, #444 100%)',
    status: 'BACKORDER'
  },
  {
    id: 'CAS-002',
    category: 'CASES',
    name: 'FRACTAL NORTH XL',
    price: 179,
    specs: { "Form Factor": "E-ATX", "Front": "Real Walnut", "Airflow": "High", "Fans": "3x 140mm" },
    tagline: 'ORGANIC CAMOUFLAGE.',
    image: 'linear-gradient(135deg, #332211 0%, #221100 100%)',
    status: 'AVAILABLE'
  },

  // --- MONITORS ---
  {
    id: 'DIS-001',
    category: 'MONITORS',
    name: 'ALIENWARE 32 4K',
    price: 1199,
    specs: { "Panel": "QD-OLED", "Refresh": "240Hz", "Res": "3840x2160", "Curve": "1700R" },
    tagline: 'VISUAL INTERFACE TERMINAL.',
    image: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)',
    status: 'OPTIMAL'
  },
  {
    id: 'DIS-002',
    category: 'MONITORS',
    name: 'SAMSUNG ODYSSEY G9',
    price: 1599,
    specs: { "Panel": "OLED", "Refresh": "240Hz", "Res": "5120x1440", "Aspect": "32:9" },
    tagline: 'PANORAMIC SURVEILLANCE.',
    image: 'linear-gradient(135deg, #111 0%, #222 100%)',
    status: 'AVAILABLE'
  }
];

export const CATEGORIES = ['ALL', 'DESKTOPS', 'LAPTOPS', 'CPU', 'GPU', 'RAM', 'STORAGE', 'CASES', 'MONITORS'];

export const CATEGORY_DETAILS: CategoryDetails = {
  'DESKTOPS': { desc: 'PRE-BUILT COMPUTATIONAL MONOLITHS', sub: 'CLASS-A WORKSTATIONS' },
  'LAPTOPS': { desc: 'PORTABLE REALITY ANCHORS', sub: 'FIELD OPERATIONS UNITS' },
  'CPU': { desc: 'CENTRAL INTELLIGENCE PROCESSING', sub: 'LOGIC CORES' },
  'GPU': { desc: 'GRAPHICAL RENDERING ENGINES', sub: 'VISUAL SYNTHESIS' },
  'RAM': { desc: 'VOLATILE MEMORY BANKS', sub: 'SHORT-TERM STORAGE' },
  'STORAGE': { desc: 'DATA ARCHIVAL VAULTS', sub: 'LONG-TERM RETENTION' },
  'CASES': { desc: 'CONTAINMENT CHASSIS', sub: 'PHYSICAL HOUSING' },
  'MONITORS': { desc: 'VISUAL INTERFACE TERMINALS', sub: 'OPTICAL OUTPUT' }
};
