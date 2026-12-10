import { Product, ProductCategory } from "@/types/product";

export const CATEGORIES: Array<"All" | ProductCategory> = [
  "All",
  "Electronics",
  "Clothing",
  "Home",
];

export const BRANDS: string[] = ["All", "Apple", "Sony", "Nike", "Urban"];

export const MAX_CATALOG_PRICE = 1000;

export const PRODUCTS: Product[] = [
  {
    id: "running-shoes",
    title: "Running Shoes",
    price: 99,
    category: "Clothing",
    brand: "Nike",
    image: "/images/running-shoes.jpg",
    rating: 4.6,
    reviewCount: 128,
    description:
      "Engineered with breathable knit mesh and responsive foam cushioning for all-day comfort on road runs and daily walks.",
    specs: [
      { label: "Upper Material", value: "Engineered Breathable Knit" },
      { label: "Midsole", value: "Dual-Density EVA Cushion" },
      { label: "Weight", value: "245g (Men's 9)" },
    ],
    reviews: [
      {
        id: "r1",
        author: "Aarav M.",
        rating: 5,
        date: "2026-10-14",
        comment: "Super lightweight and comfortable right out of the box.",
      },
      {
        id: "r2",
        author: "Priya S.",
        rating: 4,
        date: "2026-09-28",
        comment: "Great grip on wet pavement and sleek minimalist look.",
      },
    ],
  },
  {
    id: "wireless-headphones",
    title: "Wireless Headphones",
    price: 179,
    category: "Electronics",
    brand: "Sony",
    image: "/images/wireless-headphones.jpg",
    rating: 4.8,
    reviewCount: 214,
    description:
      "Active noise-canceling over-ear wireless headphones with 40-hour battery life, multipoint Bluetooth, and studio-tuned drivers.",
    specs: [
      { label: "Battery Life", value: "Up to 40 Hours (ANC On)" },
      { label: "Connectivity", value: "Bluetooth 5.3 + USB-C Audio" },
      { label: "Driver Size", value: "40mm Neodymium" },
    ],
    reviews: [
      {
        id: "r3",
        author: "Rohan K.",
        rating: 5,
        date: "2026-11-02",
        comment: "Noise cancellation blocks out office chatter completely.",
      },
      {
        id: "r4",
        author: "Elena T.",
        rating: 5,
        date: "2026-10-19",
        comment: "Plush ear cushions and crisp bass without distortion.",
      },
    ],
  },
  {
    id: "backpack",
    title: "Backpack",
    price: 129,
    category: "Clothing",
    brand: "Urban",
    image: "/images/backpack.jpg",
    rating: 4.7,
    reviewCount: 96,
    description:
      "Water-resistant commuter backpack crafted from recycled ballistic weave with a padded 16-inch laptop sleeve and quick-access pockets.",
    specs: [
      { label: "Capacity", value: "22 Liters" },
      { label: "Laptop Fit", value: "Up to 16 inches" },
      { label: "Fabric", value: "Recycled Water-Resistant Canvas" },
    ],
    reviews: [
      {
        id: "r5",
        author: "Daniel W.",
        rating: 5,
        date: "2026-11-11",
        comment: "Clean structure, stands upright on its own, fits everything.",
      },
    ],
  },
  {
    id: "smartwatch",
    title: "Smartwatch",
    price: 249,
    category: "Electronics",
    brand: "Apple",
    image: "/images/smartwatch.jpg",
    rating: 4.7,
    reviewCount: 184,
    description:
      "Always-on AMOLED fitness and productivity smartwatch with heart-rate tracking, GPS workout mapping, and 7-day battery endurance.",
    specs: [
      { label: "Display", value: '1.78" Always-On AMOLED' },
      { label: "Water Resistance", value: "5 ATM (50m)" },
      { label: "Sensors", value: "Heart Rate, SpO2, GPS" },
    ],
    reviews: [
      {
        id: "r6",
        author: "Maya P.",
        rating: 5,
        date: "2026-10-25",
        comment: "Bright display outdoors and very accurate step and sleep tracking.",
      },
    ],
  },
  {
    id: "sunglasses",
    title: "Sunglasses",
    price: 149,
    category: "Clothing",
    brand: "Urban",
    image: "/images/sunglasses.svg",
    rating: 4.5,
    reviewCount: 73,
    description:
      "Hand-finished matte acetate frames paired with polarized UV400 lenses that cut glare and deliver crisp color contrast.",
    specs: [
      { label: "Lens Protection", value: "100% UVA/UVB Polarized" },
      { label: "Frame Material", value: "Bio-Acetate Matte Black" },
      { label: "Fit", value: "Medium Universal Fit" },
    ],
    reviews: [
      {
        id: "r7",
        author: "Chris L.",
        rating: 4,
        date: "2026-09-12",
        comment: "Zero glare while driving and comfortable nose bridge.",
      },
    ],
  },
  {
    id: "digital-camera",
    title: "Digital Camera",
    price: 499,
    category: "Electronics",
    brand: "Sony",
    image: "/images/digital-camera.svg",
    rating: 4.9,
    reviewCount: 142,
    description:
      "Compact mirrorless digital camera featuring a 24.2MP APS-C sensor, fast hybrid autofocus, and 4K video capture for creators.",
    specs: [
      { label: "Sensor", value: "24.2MP APS-C CMOS" },
      { label: "Video", value: "4K UHD up to 60fps" },
      { label: "Connectivity", value: "Wi-Fi & USB-C Direct Transfer" },
    ],
    reviews: [
      {
        id: "r8",
        author: "Nikhil R.",
        rating: 5,
        date: "2026-11-18",
        comment: "Sharp photos even in low light and small enough to carry daily.",
      },
    ],
  },
  {
    id: "t-shirt",
    title: "T-shirt",
    price: 29,
    category: "Clothing",
    brand: "Nike",
    image: "/images/tshirt.jpg",
    rating: 4.4,
    reviewCount: 310,
    description:
      "Soft heavyweight organic combed cotton crew neck t-shirt with a tailored modern fit and pre-shrunk finish.",
    specs: [
      { label: "Material", value: "100% Organic Combed Cotton" },
      { label: "Fabric Weight", value: "210 GSM" },
      { label: "Care", value: "Machine Wash Cold" },
    ],
    reviews: [
      {
        id: "r9",
        author: "Samira V.",
        rating: 4,
        date: "2026-10-03",
        comment: "Great slate blue color and holds its collar shape after washing.",
      },
    ],
  },
  {
    id: "smartphone",
    title: "Smartphone",
    price: 699,
    category: "Electronics",
    brand: "Apple",
    image: "/images/smartphone.svg",
    rating: 4.5,
    reviewCount: 412,
    featured: true,
    description:
      "Flagship edge-to-edge OLED smartphone powered by an ultra-efficient 3nm processor, triple-lens Pro camera system, and all-day battery.",
    specs: [
      { label: "Display", value: '6.5" Super Retina OLED (120Hz)' },
      { label: "Storage", value: "256GB NVMe" },
      { label: "Camera", value: "48MP Main + Ultra-Wide" },
    ],
    reviews: [
      {
        id: "r10",
        author: "Vikram D.",
        rating: 5,
        date: "2026-11-22",
        comment: "Blazing fast performance, gorgeous display, and effortless battery life.",
      },
      {
        id: "r11",
        author: "Hannah G.",
        rating: 4,
        date: "2026-11-05",
        comment: "Camera detail in night mode is genuinely impressive.",
      },
    ],
  },
  {
    id: "desk-lamp",
    title: "Minimalist Desk Lamp",
    price: 79,
    category: "Home",
    brand: "Urban",
    image: "/images/desk-lamp.svg",
    rating: 4.6,
    reviewCount: 64,
    description:
      "Articulated anodized aluminum LED desk lamp with stepless dimming, warm-to-daylight color temperature, and glare-free diffuser.",
    specs: [
      { label: "Color Temp", value: "2700K - 6000K Adjustable" },
      { label: "CRI", value: "95+ True Color Accuracy" },
      { label: "Power", value: "12W USB-C PD" },
    ],
    reviews: [
      {
        id: "r12",
        author: "Karan J.",
        rating: 5,
        date: "2026-10-30",
        comment: "Clean architectural silhouette that elevates my desk setup.",
      },
    ],
  },
  {
    id: "coffee-set",
    title: "Ceramic Coffee Set",
    price: 59,
    category: "Home",
    brand: "Urban",
    image: "/images/coffee-set.svg",
    rating: 4.7,
    reviewCount: 89,
    description:
      "Hand-glazed stoneware pour-over dripper, sharing carafe, and matching mug crafted for clean thermal retention.",
    specs: [
      { label: "Material", value: "Matte Glazed Stoneware" },
      { label: "Capacity", value: "500ml Carafe + 280ml Mug" },
      { label: "Care", value: "Dishwasher & Microwave Safe" },
    ],
    reviews: [
      {
        id: "r13",
        author: "Ananya B.",
        rating: 5,
        date: "2026-11-15",
        comment: "Feels substantial in hand and brews a super clean morning cup.",
      },
    ],
  },
  {
    id: "air-purifier",
    title: "Smart Air Purifier",
    price: 189,
    category: "Home",
    brand: "Sony",
    image: "/images/air-purifier.jpg",
    rating: 4.8,
    reviewCount: 117,
    description:
      "360-degree HEPA-13 air purifier with real-time PM2.5 air quality sensing and whisper-quiet 22dB sleep mode.",
    specs: [
      { label: "Filtration", value: "True HEPA-13 + Activated Carbon" },
      { label: "Room Coverage", value: "Up to 420 sq ft" },
      { label: "Noise Level", value: "22 dB (Sleep Mode)" },
    ],
    reviews: [
      {
        id: "r14",
        author: "Devika N.",
        rating: 5,
        date: "2026-11-28",
        comment: "Noticeably fresher air within 20 minutes and dead silent at night.",
      },
    ],
  },
];

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((product) => product.id === id);
}
