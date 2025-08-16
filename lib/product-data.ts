export interface Product {
  id: string
  name: string
  description: string
  price: number
  originalPrice?: number
  category: string
  brand: string
  rating: number
  reviewCount: number
  images: string[]
  specifications: Record<string, string>
  inStock: boolean
  stockCount: number
  tags: string[]
  features: string[]
}

export interface Review {
  id: string
  productId: string
  userName: string
  rating: number
  comment: string
  date: string
  verified: boolean
}

export const categories = ["Smartphones", "Laptops", "Headphones", "Gaming", "Home Appliances", "Fashion"]

export const brands = ["Apple", "Samsung", "Sony", "Microsoft", "Dell", "HP", "Nike", "Adidas", "LG", "Razer"]

export const mockProducts: Product[] = [
  {
    id: "1",
    name: "iPhone 15 Pro Max",
    description: "The most advanced iPhone ever with titanium design, A17 Pro chip, and professional camera system.",
    price: 1199,
    originalPrice: 1299,
    category: "Smartphones",
    brand: "Apple",
    rating: 4.8,
    reviewCount: 324,
    images: ["/iphone-15-pro-max.png", "/iphone-15-pro-max-back.png", "/iphone-15-pro-max-side.png"],
    specifications: {
      Display: "6.7-inch Super Retina XDR",
      Chip: "A17 Pro",
      Storage: "256GB",
      Camera: "48MP Main + 12MP Ultra Wide + 12MP Telephoto",
      Battery: "Up to 29 hours video playback",
      Material: "Titanium",
    },
    inStock: true,
    stockCount: 15,
    tags: ["flagship", "premium", "5g"],
    features: ["Titanium Design", "A17 Pro Chip", "Pro Camera System", "Action Button", "USB-C"],
  },
  {
    id: "2",
    name: "MacBook Pro M3",
    description: "Supercharged by M3 chip for incredible performance in a stunning design.",
    price: 1999,
    originalPrice: 2199,
    category: "Laptops",
    brand: "Apple",
    rating: 4.9,
    reviewCount: 156,
    images: ["/macbook-pro-m3.png", "/macbook-pro-m3-open.png", "/macbook-pro-m3-ports.png"],
    specifications: {
      Chip: "Apple M3",
      Display: "14-inch Liquid Retina XDR",
      Memory: "16GB Unified Memory",
      Storage: "512GB SSD",
      Battery: "Up to 22 hours",
      Ports: "3x Thunderbolt 4, HDMI, SDXC, MagSafe 3",
    },
    inStock: true,
    stockCount: 8,
    tags: ["professional", "creative", "powerful"],
    features: [
      "M3 Chip",
      "Liquid Retina XDR Display",
      "22-hour Battery Life",
      "Studio-quality Mics",
      "1080p FaceTime HD Camera",
    ],
  },
  {
    id: "3",
    name: "Sony WH-1000XM5",
    description: "Industry-leading noise canceling headphones with exceptional sound quality.",
    price: 349,
    originalPrice: 399,
    category: "Headphones",
    brand: "Sony",
    rating: 4.7,
    reviewCount: 892,
    images: ["/sony-wh-1000xm5-headphones.png", "/sony-headphones-folded.png", "/sony-headphones-case.png"],
    specifications: {
      Driver: "30mm",
      "Frequency Response": "4Hz-40kHz",
      "Battery Life": "30 hours with ANC",
      Charging: "USB-C, Quick Charge",
      Weight: "250g",
      Connectivity: "Bluetooth 5.2, NFC",
    },
    inStock: true,
    stockCount: 23,
    tags: ["wireless", "noise-canceling", "premium"],
    features: [
      "Industry-leading Noise Canceling",
      "30-hour Battery Life",
      "Quick Charge",
      "Multipoint Connection",
      "Speak-to-Chat Technology",
    ],
  },
  {
    id: "4",
    name: "Gaming Chair Pro",
    description: "Professional gaming chair with ergonomic design and RGB lighting.",
    price: 299,
    originalPrice: 399,
    category: "Gaming",
    brand: "Razer",
    rating: 4.6,
    reviewCount: 234,
    images: ["/professional-gaming-chair.png", "/gaming-chair-side.png", "/gaming-chair-rgb.png"],
    specifications: {
      Material: "PU Leather",
      "Weight Capacity": "150kg",
      "Height Adjustment": "10cm range",
      Armrests: "4D adjustable",
      Recline: "90-180 degrees",
      RGB: "16.8 million colors",
    },
    inStock: true,
    stockCount: 12,
    tags: ["gaming", "ergonomic", "rgb"],
    features: ["Ergonomic Design", "RGB Lighting", "4D Armrests", "180° Recline", "Memory Foam Cushions"],
  },
  {
    id: "5",
    name: "Samsung Galaxy S24 Ultra",
    description: "The ultimate Android flagship with S Pen and AI-powered features.",
    price: 1099,
    category: "Smartphones",
    brand: "Samsung",
    rating: 4.7,
    reviewCount: 567,
    images: ["/samsung-galaxy-s24-ultra.png", "/samsung-s24-ultra-pen.png", "/samsung-s24-ultra-camera.png"],
    specifications: {
      Display: "6.8-inch Dynamic AMOLED 2X",
      Processor: "Snapdragon 8 Gen 3",
      RAM: "12GB",
      Storage: "256GB",
      Camera: "200MP Main + 50MP Periscope + 12MP Ultra Wide + 10MP Telephoto",
      "S Pen": "Included",
    },
    inStock: true,
    stockCount: 20,
    tags: ["android", "s-pen", "flagship"],
    features: ["Built-in S Pen", "200MP Camera", "AI Photo Editing", "120Hz Display", "5000mAh Battery"],
  },
  {
    id: "6",
    name: "Dell XPS 13",
    description: "Ultra-portable laptop with stunning InfinityEdge display.",
    price: 899,
    originalPrice: 1099,
    category: "Laptops",
    brand: "Dell",
    rating: 4.5,
    reviewCount: 445,
    images: ["/dell-xps-13-laptop.png", "/dell-xps-13-open.png", "/dell-xps-13-ports.png"],
    specifications: {
      Processor: "Intel Core i7-1355U",
      Display: "13.4-inch FHD+ InfinityEdge",
      RAM: "16GB LPDDR5",
      Storage: "512GB SSD",
      Graphics: "Intel Iris Xe",
      Weight: "1.19kg",
    },
    inStock: true,
    stockCount: 7,
    tags: ["ultrabook", "portable", "business"],
    features: [
      "InfinityEdge Display",
      "Ultra-portable Design",
      "All-day Battery",
      "Premium Build Quality",
      "Thunderbolt 4",
    ],
  },
]

export const mockReviews: Review[] = [
  {
    id: "1",
    productId: "1",
    userName: "John D.",
    rating: 5,
    comment: "Amazing phone! The camera quality is incredible and the titanium build feels premium.",
    date: "2024-01-15",
    verified: true,
  },
  {
    id: "2",
    productId: "1",
    userName: "Sarah M.",
    rating: 4,
    comment: "Great phone overall, but the battery life could be better for heavy usage.",
    date: "2024-01-10",
    verified: true,
  },
  {
    id: "3",
    productId: "3",
    userName: "Mike R.",
    rating: 5,
    comment: "Best noise-canceling headphones I've ever owned. Perfect for travel and work.",
    date: "2024-01-12",
    verified: true,
  },
]

export const products = mockProducts
