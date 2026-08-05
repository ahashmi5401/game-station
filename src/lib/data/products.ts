export interface ProductVariant {
  editions?: string[];
  conditions?: ("Brand New" | "Refurbished" | "Pre-Owned")[];
  colors?: { name: string; hex: string }[];
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  originalPrice?: number;
  category: "Consoles" | "Games" | "Controllers & Audio" | "Retro & Collectibles" | "Accessories";
  platform: "PS5" | "PS4" | "Xbox Series X" | "Nintendo Switch" | "Retro" | "Multi-Platform";
  condition: "Brand New" | "Refurbished" | "Pre-Owned";
  images: string[];
  description: string;
  specs: string[];
  variants: ProductVariant;
  featured: boolean;
  badge?: "In Stock" | "Low Stock" | "Top Seller" | "Pre-Owned Certified";
  rating?: number;
  reviewCount?: number;
  inStock: boolean;
  stock?: number;
}

export const CATEGORIES = [
  "All",
  "Consoles",
  "Games",
  "Controllers & Audio",
  "Retro & Collectibles",
  "Accessories",
];

export const PLATFORMS = ["All", "PS5", "PS4", "Xbox Series X", "Nintendo Switch", "Retro"];

export const products: Product[] = [
  {
    id: "1",
    name: "PlayStation 5 Slim Console (Disc Edition)",
    slug: "ps5-slim-disc-console",
    price: 142215,
    category: "Consoles",
    platform: "PS5",
    condition: "Brand New",
    images: [
      "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=900&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=900&auto=format&fit=crop&q=80",
    ],
    description:
      "Experience lightning-fast loading with an ultra-high speed SSD, deeper immersion with haptic feedback, adaptive triggers, and 3D Audio, and an all-new generation of incredible PlayStation games.",
    specs: [
      "1TB Custom NVMe SSD Storage",
      "Ultra HD Blu-ray Disc Drive Included",
      "4K 120Hz Output with HDR Support",
      "Includes DualSense Wireless Controller",
      "Official 1-Year Manufacturer Warranty",
    ],
    variants: {
      editions: ["Disc Edition", "Digital Edition"],
      conditions: ["Brand New", "Refurbished"],
    },
    featured: true,
    badge: "In Stock",
    rating: 4.9,
    reviewCount: 412,
    inStock: true,
    stock: 10,
  },
  {
    id: "2",
    name: "Xbox Series X 1TB Console",
    slug: "xbox-series-x-1tb",
    price: 136515,
    originalPrice: 142215,
    category: "Consoles",
    platform: "Xbox Series X",
    condition: "Brand New",
    images: [
      "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=900&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1605901309584-818e25960a8f?w=900&auto=format&fit=crop&q=80",
    ],
    description:
      "The fastest, most powerful Xbox ever. Play thousands of titles from four generations of consoles — all games look and play best on Xbox Series X.",
    specs: [
      "12 Teraflops Processing Power",
      "1TB Custom NVMe SSD",
      "True 4K Gaming & 8K Ready",
      "Xbox Velocity Architecture",
      "Includes Xbox Wireless Controller (Carbon Black)",
    ],
    variants: {
      editions: ["Standard 1TB", "Digital Robot White"],
      conditions: ["Brand New", "Pre-Owned"],
    },
    featured: true,
    badge: "In Stock",
    rating: 4.8,
    reviewCount: 328,
    inStock: true,
    stock: 8,
  },
  {
    id: "3",
    name: "Nintendo Switch OLED Model (White)",
    slug: "nintendo-switch-oled",
    price: 99465,
    category: "Consoles",
    platform: "Nintendo Switch",
    condition: "Brand New",
    images: [
      "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=900&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?w=900&auto=format&fit=crop&q=80",
    ],
    description:
      "Features a vibrant 7-inch OLED screen, a wide adjustable stand, a dock with a wired LAN port, 64 GB of internal storage, and enhanced audio.",
    specs: [
      "7-Inch OLED Screen",
      "64GB Internal Storage (Expandable)",
      "Wired LAN Port in TV Dock",
      "Includes Joy-Con Controllers (L/R)",
      "Three Modes: TV, Tabletop, Handheld",
    ],
    variants: {
      colors: [
        { name: "White", hex: "#F0F3F6" },
        { name: "Neon Red/Blue", hex: "#E63946" },
      ],
      conditions: ["Brand New", "Pre-Owned"],
    },
    featured: true,
    badge: "Top Seller",
    rating: 4.9,
    reviewCount: 560,
    inStock: true,
    stock: 12,
  },
  {
    id: "4",
    name: "DualSense Edge Pro Controller",
    slug: "dualsense-edge-controller",
    price: 56715,
    category: "Controllers & Audio",
    platform: "PS5",
    condition: "Brand New",
    images: [
      "https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?w=900&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1592840496694-26d035b52b48?w=900&auto=format&fit=crop&q=80",
    ],
    description:
      "Get an edge in gameplay by creating your own custom control setups to fit your playstyle. Built with high performance and personalization in mind.",
    specs: [
      "Changeable Stick Caps & Back Buttons",
      "Adjustable Trigger Travel Distance",
      "On-Controller User Interface Profile Switch",
      "Braided USB Cable with Lockable Connector",
      "Carrying Case Included",
    ],
    variants: {
      conditions: ["Brand New", "Refurbished"],
    },
    featured: true,
    badge: "In Stock",
    rating: 4.7,
    reviewCount: 184,
    inStock: true,
    stock: 5,
  },
  {
    id: "5",
    name: "Restored Game Boy Color (Atomic Purple)",
    slug: "restored-gameboy-color",
    price: 42465,
    category: "Retro & Collectibles",
    platform: "Retro",
    condition: "Refurbished",
    images: [
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=900&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1531525645387-7f14be1bdbbd?w=900&auto=format&fit=crop&q=80",
    ],
    description:
      "Fully restored authentic Nintendo Game Boy Color console. Cleaned internal board, brand-new glass lens, and recapped audio speaker for crisp chiptune sound.",
    specs: [
      "100% Original Nintendo Motherboard",
      "Scratch-Resistant Glass Screen Lens",
      "Tested & Certified Hardware",
      "Includes 2x AA Batteries",
      "6-Month Game Station Warranty",
    ],
    variants: {
      colors: [
        { name: "Atomic Purple", hex: "#7B2CBF" },
        { name: "Teal", hex: "#2A9D8F" },
        { name: "Yellow", hex: "#E9C46A" },
      ],
      conditions: ["Refurbished", "Pre-Owned"],
    },
    featured: false,
    badge: "Pre-Owned Certified",
    rating: 5.0,
    reviewCount: 92,
    inStock: true,
    stock: 10,
  },
  {
    id: "6",
    name: "Elden Ring: Shadow of the Erdtree Edition (PS5 Disc)",
    slug: "elden-ring-erdtree-ps5",
    price: 19665,
    category: "Games",
    platform: "PS5",
    condition: "Brand New",
    images: [
      "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=900&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1551103782-8ab07afd45c1?w=900&auto=format&fit=crop&q=80",
    ],
    description:
      "Winner of hundreds of accolades including Game of the Year. Includes the original ELDEN RING game disc and the Shadow of the Erdtree expansion voucher.",
    specs: [
      "Physical Blu-ray Disc Sealed",
      "Includes Shadow of the Erdtree DLC",
      "4K 60FPS Performance Mode",
      "English / Japanese Audio & Subtitles",
    ],
    variants: {
      editions: ["Standard Disc", "Collector's Box"],
      conditions: ["Brand New", "Pre-Owned"],
    },
    featured: false,
    badge: "In Stock",
    rating: 4.9,
    reviewCount: 310,
    inStock: true,
    stock: 15,
  },
  {
    id: "7",
    name: "PULSE 3D Wireless Gaming Headset",
    slug: "pulse-3d-wireless-headset",
    price: 28215,
    category: "Controllers & Audio",
    platform: "PS5",
    condition: "Brand New",
    images: [
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=900&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&auto=format&fit=crop&q=80",
    ],
    description:
      "Fine-tuned for 3D Audio on PS5 consoles. Enjoy comfortable gaming sessions with refined earpads and headband strap in sleek Midnight Black.",
    specs: [
      "Tempest 3D AudioTech Support",
      "Dual Hidden Microphones with Noise Canceling",
      "Up to 12 Hours Battery Life",
      "3.5mm Jack for PS VR & Mobile",
    ],
    variants: {
      colors: [
        { name: "Midnight Black", hex: "#090A0F" },
        { name: "White", hex: "#F0F3F6" },
      ],
      conditions: ["Brand New", "Refurbished"],
    },
    featured: false,
    badge: "In Stock",
    rating: 4.8,
    reviewCount: 220,
    inStock: true,
    stock: 6,
  },
  {
    id: "8",
    name: "PlayStation 2 Console (Refurbished CIB)",
    slug: "playstation-2-console-cib",
    price: 51015,
    category: "Retro & Collectibles",
    platform: "Retro",
    condition: "Refurbished",
    images: [
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=900&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=900&auto=format&fit=crop&q=80",
    ],
    description:
      "The best-selling video game console of all time. Fully refurbished optical laser drive, deep ultrasonic case wash, includes original DualShock 2 controller and AV cables.",
    specs: [
      "New Replacement Optical Laser Assembly",
      "Includes Original DualShock 2 Controller",
      "AV Cable & Power Supply Included",
      "8MB Memory Card Included",
      "1-Year Game Station Warranty",
    ],
    variants: {
      conditions: ["Refurbished", "Pre-Owned"],
    },
    featured: false,
    badge: "Pre-Owned Certified",
    rating: 5.0,
    reviewCount: 140,
    inStock: true,
    stock: 3,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getProductsByCategory(category: string): Product[] {
  if (category === "All") return products;
  return products.filter((p) => p.category === category);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
