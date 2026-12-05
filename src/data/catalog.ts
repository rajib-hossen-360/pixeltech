export type CategorySlug =
  | 'All tech'
  | 'Great deals'
  | 'Smartphones'
  | 'Laptops'
  | 'Tablets'
  | 'Gaming consoles'
  | 'Smartwatches'
  | 'Audio'
  | 'Home appliances'
  | 'Cameras'
  | 'Accessories';

export type ConditionGrade = 'Fair' | 'Good' | 'Excellent' | 'Premium';

export type DeviceArtKind =
  | 'iphone-pro'
  | 'iphone-std'
  | 'galaxy-s'
  | 'pixel-pro'
  | 'macbook-air'
  | 'macbook-pro'
  | 'windows-laptop'
  | 'ipad-air'
  | 'ipad-std'
  | 'galaxy-tab'
  | 'apple-watch'
  | 'garmin-watch'
  | 'airpods-pro'
  | 'sony-headphones'
  | 'ps5-console'
  | 'switch-oled'
  | 'mirrorless-camera'
  | 'magsafe-kit'
  | 'stylus-pen';

export interface ConditionOption {
  grade: ConditionGrade;
  priceDelta: number;
  bodyNote: string;
  screenNote: string;
  batteryNote: string;
}

export interface StorageOption {
  label: string;
  priceDelta: number;
}

export interface ColorOption {
  name: string;
  hex: string;
  finishHex: string;
  accentBg: string;
}

export interface Product {
  id: number;
  slug: string;
  name: string;
  brand: string;
  category: Exclude<CategorySlug, 'All tech' | 'Great deals'>;
  artKind: DeviceArtKind;
  image: string;
  imageFit: 'cover' | 'contain';
  isGoodDeal?: boolean;
  isPriceDrop?: boolean;
  badge?: string;
  dealTag?: string;
  subtitleSpec: string;
  basePrice: number;
  newPrice: number;
  lastLowestPrice: number;
  rating: number;
  reviews: number;
  popularOrder: number;
  seller: string;
  sellerRating: string;
  batteryUpgradeAvailable: boolean;
  carrierNote?: string;
  conditions: ConditionOption[];
  storages: StorageOption[];
  colors: ColorOption[];
  specs: {
    chip: string;
    display: string;
    highlight: string;
    connectivity: string;
  };
}

export interface CategoryTile {
  label: string;
  category: CategorySlug;
  isFlashDeal?: boolean;
  brandFilter?: string;
  artKind: DeviceArtKind;
  image: string;
  imageFit: 'cover' | 'contain';
}

export interface CustomerReview {
  id: number;
  quote: string;
  author: string;
  device: string;
  rating: number;
  photo: string;
  thumb: string;
  productSlug: string;
}

export interface PressMention {
  id: string;
  outlet: 'WIRED' | 'TIME' | 'Forbes' | 'TechCrunch';
  quote: string;
  date: string;
}

export interface ServiceCardItem {
  id: string;
  title: string;
  description: string;
  cta: string;
  image: string;
  imageAlt: string;
  action: 'warranty' | 'repair' | 'returns';
}

export interface TechJournalArticle {
  id: string;
  category: string;
  readTime: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  takeaways: string[];
  body: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface TradeInEstimateModel {
  id: string;
  category: 'Smartphone' | 'Laptop' | 'Tablet' | 'Gaming';
  name: string;
  storages: string[];
  maxCash: number;
}

export const lifestyleImages = {
  heroPhone:
    'https://images.pexels.com/photos/7068406/pexels-photo-7068406.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  heroLaptop:
    'https://images.pexels.com/photos/11911061/pexels-photo-11911061.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  flatLay:
    'https://images.pexels.com/photos/3946005/pexels-photo-3946005.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  tech:
    'https://images.pexels.com/photos/11992734/pexels-photo-11992734.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  headphones:
    'https://images.pexels.com/photos/577768/pexels-photo-577768.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  workspace:
    'https://images.pexels.com/photos/12436097/pexels-photo-12436097.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  tablet:
    'https://images.pexels.com/photos/3945689/pexels-photo-3945689.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  gaming:
    'https://images.pexels.com/photos/18121136/pexels-photo-18121136.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  repairDiy: '/editorial/repair-diy.jpg',
  plasticCat: '/editorial/plastic-cat.jpg',
};

export const topFlashDeals: { text: string; linkLabel: string; category: CategorySlug }[] = [
  {
    text: 'FLASH DEAL Save now on',
    linkLabel: 'MacBooks and laptops.',
    category: 'Laptops',
  },
  {
    text: 'HOLIDAY PICK Save up to $170 on',
    linkLabel: 'Google Pixel phones.',
    category: 'Smartphones',
  },
  {
    text: 'EXTENDED RETURNS 30-day policy until Jan 31 on',
    linkLabel: 'all great deals.',
    category: 'Great deals',
  },
];

export const navCategories: CategorySlug[] = [
  'Great deals',
  'Smartphones',
  'Laptops',
  'Tablets',
  'Gaming consoles',
  'Smartwatches',
  'Audio',
  'Home appliances',
];

export const categoryTiles: CategoryTile[] = [
  {
    label: 'Flash deal',
    category: 'Great deals',
    isFlashDeal: true,
    artKind: 'iphone-pro',
    image: '/products/iphone-15-pro.jpg',
    imageFit: 'cover',
  },
  {
    label: 'iPhone',
    category: 'Smartphones',
    brandFilter: 'Apple',
    artKind: 'iphone-pro',
    image: '/products/iphone-15-pro.jpg',
    imageFit: 'cover',
  },
  {
    label: 'Android',
    category: 'Smartphones',
    brandFilter: 'Samsung',
    artKind: 'galaxy-s',
    image: '/products/galaxy-s24.jpg',
    imageFit: 'contain',
  },
  {
    label: 'iPad',
    category: 'Tablets',
    brandFilter: 'Apple',
    artKind: 'ipad-air',
    image: '/products/ipad-air-5.png',
    imageFit: 'contain',
  },
  {
    label: 'MacBook',
    category: 'Laptops',
    brandFilter: 'Apple',
    artKind: 'macbook-air',
    image: '/products/macbook-air-m2.jpg',
    imageFit: 'cover',
  },
  {
    label: 'Windows Laptops',
    category: 'Laptops',
    brandFilter: 'Dell',
    artKind: 'windows-laptop',
    image: '/products/dell-xps-13-plus.png',
    imageFit: 'contain',
  },
  {
    label: 'Audio',
    category: 'Audio',
    artKind: 'airpods-pro',
    image: '/products/airpods-pro-2.jpg',
    imageFit: 'cover',
  },
  {
    label: 'Home appliances',
    category: 'Home appliances',
    artKind: 'airpods-pro',
    image: '/products/dyson-vacuum.jpg',
    imageFit: 'cover',
  },
];

const standardPhoneConditions: ConditionOption[] = [
  {
    grade: 'Fair',
    priceDelta: 0,
    bodyNote: 'Visible micro-scratches or light marks from everyday use.',
    screenNote: 'Light hairline marks only visible when screen is off.',
    batteryNote: 'Min. 80% battery health guaranteed.',
  },
  {
    grade: 'Good',
    priceDelta: 34,
    bodyNote: 'Light signs of wear invisible from 20 inches away.',
    screenNote: 'Flawless screen with zero scratches.',
    batteryNote: 'Min. 85% battery health guaranteed.',
  },
  {
    grade: 'Excellent',
    priceDelta: 68,
    bodyNote: 'Nearly new exterior; invisible marks from 8 inches.',
    screenNote: 'Flawless screen with zero scratches.',
    batteryNote: 'Min. 88% battery health guaranteed.',
  },
  {
    grade: 'Premium',
    priceDelta: 112,
    bodyNote: 'Mint cosmetic look using 100% genuine OEM parts.',
    screenNote: 'Zero blemishes; brand-new feel.',
    batteryNote: 'Min. 92% battery health guaranteed.',
  },
];

const standardTechConditions: ConditionOption[] = [
  {
    grade: 'Fair',
    priceDelta: 0,
    bodyNote: 'Visible scuffs or minor wear on housing.',
    screenNote: 'Clean optics/display with no dead pixels.',
    batteryNote: 'Tested for 80%+ daily reliability.',
  },
  {
    grade: 'Good',
    priceDelta: 40,
    bodyNote: 'Light wear invisible from an arm’s length.',
    screenNote: 'Zero screen scratches.',
    batteryNote: 'Tested for 85%+ capacity.',
  },
  {
    grade: 'Excellent',
    priceDelta: 85,
    bodyNote: 'Practically pristine finish.',
    screenNote: 'Zero screen scratches.',
    batteryNote: 'Tested for 90%+ capacity.',
  },
];

export const products: Product[] = [
  {
    id: 1,
    slug: 'iphone-15-pro',
    name: 'iPhone 15 Pro - Unlocked',
    brand: 'Apple',
    category: 'Smartphones',
    artKind: 'iphone-pro',
    image: '/products/iphone-15-pro.jpg',
    imageFit: 'cover',
    isGoodDeal: true,
    isPriceDrop: true,
    badge: 'Best seller',
    dealTag: 'December deals',
    subtitleSpec: 'Fair · Black Titanium · 128 GB · eSIM · Long-lasting battery',
    basePrice: 553,
    newPrice: 999,
    lastLowestPrice: 595,
    rating: 4.5,
    reviews: 2380,
    popularOrder: 1,
    seller: 'LoopMobile USA',
    sellerRating: '4.9',
    batteryUpgradeAvailable: true,
    carrierNote: 'Unlocked for all US carriers',
    conditions: standardPhoneConditions,
    storages: [
      { label: '128 GB', priceDelta: 0 },
      { label: '256 GB', priceDelta: 75 },
      { label: '512 GB', priceDelta: 170 },
    ],
    colors: [
      { name: 'Black Titanium', hex: '#262729', finishHex: '#3c3e42', accentBg: '#f6f6f4' },
      { name: 'Natural Titanium', hex: '#9e9a92', finishHex: '#b4afa7', accentBg: '#f6f6f4' },
      { name: 'Blue Titanium', hex: '#39485b', finishHex: '#4f6278', accentBg: '#f6f6f4' },
    ],
    specs: {
      chip: 'A17 Pro 6-core',
      display: '6.1" Super Retina XDR 120Hz',
      highlight: '48MP Main + 3x Telephoto',
      connectivity: '5G · USB-C · eSIM',
    },
  },
  {
    id: 2,
    slug: 'iphone-14',
    name: 'iPhone 14 - Unlocked',
    brand: 'Apple',
    category: 'Smartphones',
    artKind: 'iphone-std',
    image: '/products/iphone-14.jpg',
    imageFit: 'contain',
    isGoodDeal: true,
    isPriceDrop: true,
    badge: 'Best seller',
    dealTag: 'December deals',
    subtitleSpec: 'Excellent · Product Red · 128 GB · eSIM',
    basePrice: 389,
    newPrice: 699,
    lastLowestPrice: 419,
    rating: 4.7,
    reviews: 4190,
    popularOrder: 2,
    seller: 'CertifiedTech NYC',
    sellerRating: '4.8',
    batteryUpgradeAvailable: true,
    carrierNote: 'Unlocked for all US carriers',
    conditions: standardPhoneConditions,
    storages: [
      { label: '128 GB', priceDelta: 0 },
      { label: '256 GB', priceDelta: 65 },
      { label: '512 GB', priceDelta: 140 },
    ],
    colors: [
      { name: 'Product Red', hex: '#c82626', finishHex: '#df3f3f', accentBg: '#f6f6f4' },
      { name: 'Midnight', hex: '#22262c', finishHex: '#353b44', accentBg: '#f6f6f4' },
      { name: 'Starlight', hex: '#eae6de', finishHex: '#f4f1eb', accentBg: '#f6f6f4' },
    ],
    specs: {
      chip: 'A15 Bionic 5-core GPU',
      display: '6.1" OLED Super Retina XDR',
      highlight: 'Dual 12MP Photonic Engine',
      connectivity: '5G · Lightning · Dual eSIM',
    },
  },
  {
    id: 3,
    slug: 'iphone-13',
    name: 'iPhone 13 - Unlocked',
    brand: 'Apple',
    category: 'Smartphones',
    artKind: 'iphone-std',
    image: '/products/iphone-13.jpg',
    imageFit: 'contain',
    isGoodDeal: true,
    isPriceDrop: true,
    badge: 'Best seller',
    dealTag: 'December deals',
    subtitleSpec: 'Good · Alpine Green · 128 GB · eSIM',
    basePrice: 309,
    newPrice: 599,
    lastLowestPrice: 349,
    rating: 4.8,
    reviews: 6820,
    popularOrder: 3,
    seller: 'RenewOne Lab',
    sellerRating: '4.9',
    batteryUpgradeAvailable: true,
    carrierNote: 'Unlocked · AT&T, Verizon, T-Mobile',
    conditions: standardPhoneConditions,
    storages: [
      { label: '128 GB', priceDelta: 0 },
      { label: '256 GB', priceDelta: 55 },
      { label: '512 GB', priceDelta: 120 },
    ],
    colors: [
      { name: 'Green', hex: '#395543', finishHex: '#4b6c57', accentBg: '#f6f6f4' },
      { name: 'Midnight', hex: '#1e2126', finishHex: '#32363d', accentBg: '#f6f6f4' },
      { name: 'Pink', hex: '#eec8cd', finishHex: '#f4d7db', accentBg: '#f6f6f4' },
    ],
    specs: {
      chip: 'A15 Bionic',
      display: '6.1" Super Retina XDR',
      highlight: 'Cinematic Mode 1080p',
      connectivity: '5G · MagSafe · Nano-SIM + eSIM',
    },
  },
  {
    id: 4,
    slug: 'galaxy-s24',
    name: 'Galaxy S24 Ultra - Unlocked',
    brand: 'Samsung',
    category: 'Smartphones',
    artKind: 'galaxy-s',
    image: '/products/galaxy-s24.jpg',
    imageFit: 'contain',
    isGoodDeal: true,
    isPriceDrop: true,
    dealTag: 'December deals',
    subtitleSpec: 'Fair · Titanium Yellow · 256 GB · S Pen included',
    basePrice: 632,
    newPrice: 1299,
    lastLowestPrice: 668,
    rating: 4.7,
    reviews: 1580,
    popularOrder: 4,
    seller: 'Austin Refurb Co.',
    sellerRating: '4.8',
    batteryUpgradeAvailable: true,
    carrierNote: 'Factory Unlocked',
    conditions: standardPhoneConditions,
    storages: [
      { label: '256 GB', priceDelta: 0 },
      { label: '512 GB', priceDelta: 85 },
    ],
    colors: [
      { name: 'Amber Yellow', hex: '#d8c272', finishHex: '#e7d48c', accentBg: '#f6f6f4' },
      { name: 'Titanium Black', hex: '#242529', finishHex: '#3a3c42', accentBg: '#f6f6f4' },
    ],
    specs: {
      chip: 'Snapdragon 8 Gen 3',
      display: '6.8" QHD+ Dynamic AMOLED 2X',
      highlight: '200MP Quad Telephoto + S Pen',
      connectivity: '5G · USB-C · Wi-Fi 7',
    },
  },
  {
    id: 5,
    slug: 'pixel-8-pro',
    name: 'Google Pixel 8 Pro - Unlocked',
    brand: 'Google',
    category: 'Smartphones',
    artKind: 'pixel-pro',
    image: '/products/pixel-8-pro.jpg',
    imageFit: 'cover',
    isGoodDeal: true,
    isPriceDrop: true,
    dealTag: 'December deals',
    subtitleSpec: 'Excellent · Bay Blue · 128 GB · eSIM',
    basePrice: 429,
    newPrice: 999,
    lastLowestPrice: 469,
    rating: 4.7,
    reviews: 942,
    popularOrder: 5,
    seller: 'BayArea Renew',
    sellerRating: '4.8',
    batteryUpgradeAvailable: false,
    carrierNote: 'Unlocked for all US carriers',
    conditions: standardPhoneConditions.slice(0, 3),
    storages: [
      { label: '128 GB', priceDelta: 0 },
      { label: '256 GB', priceDelta: 70 },
    ],
    colors: [
      { name: 'Bay Blue', hex: '#7ba4ca', finishHex: '#94b9db', accentBg: '#f6f6f4' },
      { name: 'Obsidian', hex: '#232426', finishHex: '#3a3b3f', accentBg: '#f6f6f4' },
    ],
    specs: {
      chip: 'Google Tensor G3',
      display: '6.7" Super Actua LTPO OLED',
      highlight: '50MP + 48MP 5x Optical Zoom',
      connectivity: '5G · USB-C 3.2 · 7 yrs OS updates',
    },
  },
  {
    id: 6,
    slug: 'macbook-air-m2',
    name: 'MacBook Air (2022) 13.6" M2',
    brand: 'Apple',
    category: 'Laptops',
    artKind: 'macbook-air',
    image: '/products/macbook-air-m2.jpg',
    imageFit: 'cover',
    isGoodDeal: true,
    isPriceDrop: true,
    badge: 'Best seller',
    dealTag: 'December deals',
    subtitleSpec: 'Good · Starlight · 256 GB SSD · 8 GB RAM',
    basePrice: 669,
    newPrice: 1099,
    lastLowestPrice: 709,
    rating: 4.9,
    reviews: 2840,
    popularOrder: 6,
    seller: 'MacRefresh Chicago',
    sellerRating: '4.9',
    batteryUpgradeAvailable: false,
    conditions: standardTechConditions,
    storages: [
      { label: '256 GB · 8 GB RAM', priceDelta: 0 },
      { label: '512 GB · 16 GB RAM', priceDelta: 170 },
    ],
    colors: [
      { name: 'Starlight', hex: '#dfd9ce', finishHex: '#ebe6dc', accentBg: '#f6f6f4' },
      { name: 'Midnight', hex: '#262d38', finishHex: '#363f4f', accentBg: '#f6f6f4' },
    ],
    specs: {
      chip: 'Apple M2 8-Core CPU',
      display: '13.6" Liquid Retina 500 nits',
      highlight: 'Up to 18 hrs battery life',
      connectivity: 'MagSafe 3 · 2x Thunderbolt',
    },
  },
  {
    id: 7,
    slug: 'macbook-pro-14-m3',
    name: 'MacBook Pro 14" M3',
    brand: 'Apple',
    category: 'Laptops',
    artKind: 'macbook-pro',
    image: '/products/macbook-pro-14-m3.jpg',
    imageFit: 'cover',
    isGoodDeal: true,
    dealTag: 'Flash deal',
    subtitleSpec: 'Excellent · Space Gray · 512 GB SSD · 16 GB RAM',
    basePrice: 1149,
    newPrice: 1599,
    lastLowestPrice: 1199,
    rating: 4.9,
    reviews: 1120,
    popularOrder: 7,
    seller: 'MacRefresh Chicago',
    sellerRating: '4.9',
    batteryUpgradeAvailable: false,
    conditions: standardTechConditions,
    storages: [
      { label: '512 GB · 8 GB RAM', priceDelta: 0 },
      { label: '1 TB · 16 GB RAM', priceDelta: 240 },
    ],
    colors: [
      { name: 'Space Gray', hex: '#4b4e54', finishHex: '#63666c', accentBg: '#f6f6f4' },
      { name: 'Space Black', hex: '#232426', finishHex: '#35373a', accentBg: '#f6f6f4' },
    ],
    specs: {
      chip: 'Apple M3 10-Core GPU',
      display: '14.2" Liquid Retina XDR 120Hz',
      highlight: 'HDMI · SDXC · MagSafe 3',
      connectivity: 'Wi-Fi 6E · Thunderbolt 4',
    },
  },
  {
    id: 8,
    slug: 'dell-xps-13-plus',
    name: 'Dell XPS 13 (9320)',
    brand: 'Dell',
    category: 'Laptops',
    artKind: 'windows-laptop',
    image: '/products/dell-xps-13-plus.png',
    imageFit: 'contain',
    isGoodDeal: true,
    isPriceDrop: true,
    dealTag: 'Flash deal',
    subtitleSpec: 'Good · Graphite · 512 GB SSD · 16 GB RAM',
    basePrice: 529,
    newPrice: 1299,
    lastLowestPrice: 589,
    rating: 4.6,
    reviews: 634,
    popularOrder: 11,
    seller: 'Midwest PC Renew',
    sellerRating: '4.7',
    batteryUpgradeAvailable: false,
    conditions: standardTechConditions,
    storages: [
      { label: '512 GB · 16 GB RAM', priceDelta: 0 },
      { label: '1 TB · 16 GB RAM', priceDelta: 110 },
    ],
    colors: [
      { name: 'Graphite', hex: '#414449', finishHex: '#565a61', accentBg: '#f6f6f4' },
      { name: 'Platinum', hex: '#c8cccf', finishHex: '#dadcdf', accentBg: '#f6f6f4' },
    ],
    specs: {
      chip: 'Intel Core i7-1360P',
      display: '13.4" InfinityEdge FHD+',
      highlight: 'Zero-lattice backlit keyboard',
      connectivity: '2x Thunderbolt 4 · Windows 11 Pro',
    },
  },
  {
    id: 9,
    slug: 'ipad-air-5',
    name: 'iPad Air (5th Gen · M1)',
    brand: 'Apple',
    category: 'Tablets',
    artKind: 'ipad-air',
    image: '/products/ipad-air-5.png',
    imageFit: 'contain',
    isGoodDeal: true,
    badge: 'Best seller',
    dealTag: 'December deals',
    subtitleSpec: 'Excellent · Space Gray · 64 GB · Wi-Fi',
    basePrice: 369,
    newPrice: 599,
    lastLowestPrice: 399,
    rating: 4.8,
    reviews: 1920,
    popularOrder: 8,
    seller: 'LoopMobile USA',
    sellerRating: '4.9',
    batteryUpgradeAvailable: false,
    conditions: standardTechConditions,
    storages: [
      { label: '64 GB Wi-Fi', priceDelta: 0 },
      { label: '256 GB Wi-Fi', priceDelta: 95 },
    ],
    colors: [
      { name: 'Space Gray', hex: '#63676d', finishHex: '#797d83', accentBg: '#f6f6f4' },
      { name: 'Blue', hex: '#7198b7', finishHex: '#88adc9', accentBg: '#f6f6f4' },
    ],
    specs: {
      chip: 'Apple M1 8-Core',
      display: '10.9" Liquid Retina',
      highlight: '12MP Center Stage · Touch ID',
      connectivity: 'USB-C · Apple Pencil 2 ready',
    },
  },
  {
    id: 10,
    slug: 'galaxy-tab-s9',
    name: 'Galaxy Tab S9 11"',
    brand: 'Samsung',
    category: 'Tablets',
    artKind: 'galaxy-tab',
    image: '/products/galaxy-tab-s9.png',
    imageFit: 'contain',
    isGoodDeal: false,
    subtitleSpec: 'Good · Graphite · 128 GB · S Pen included',
    basePrice: 449,
    newPrice: 799,
    lastLowestPrice: 479,
    rating: 4.7,
    reviews: 495,
    popularOrder: 13,
    seller: 'Austin Refurb Co.',
    sellerRating: '4.8',
    batteryUpgradeAvailable: false,
    conditions: standardTechConditions,
    storages: [
      { label: '128 GB Wi-Fi', priceDelta: 0 },
      { label: '256 GB Wi-Fi', priceDelta: 75 },
    ],
    colors: [
      { name: 'Graphite', hex: '#393b40', finishHex: '#4f5258', accentBg: '#f6f6f4' },
    ],
    specs: {
      chip: 'Snapdragon 8 Gen 2',
      display: '11" Dynamic AMOLED 2X',
      highlight: 'IP68 water-resistant + S Pen',
      connectivity: 'USB-C · microSD slot',
    },
  },
  {
    id: 11,
    slug: 'apple-watch-series-9',
    name: 'Apple Watch Series 9',
    brand: 'Apple',
    category: 'Smartwatches',
    artKind: 'apple-watch',
    image: '/products/apple-watch-series-9.jpg',
    imageFit: 'cover',
    isGoodDeal: true,
    badge: 'Best seller',
    dealTag: 'December deals',
    subtitleSpec: 'Excellent · Starlight · 41 mm · GPS',
    basePrice: 229,
    newPrice: 399,
    lastLowestPrice: 249,
    rating: 4.8,
    reviews: 1740,
    popularOrder: 9,
    seller: 'CertifiedTech NYC',
    sellerRating: '4.8',
    batteryUpgradeAvailable: false,
    conditions: standardTechConditions,
    storages: [
      { label: '41mm GPS', priceDelta: 0 },
      { label: '45mm GPS + Cellular', priceDelta: 55 },
    ],
    colors: [
      { name: 'Starlight', hex: '#e3ddd2', finishHex: '#eeeae1', accentBg: '#f6f6f4' },
      { name: 'Midnight', hex: '#232830', finishHex: '#353c48', accentBg: '#f6f6f4' },
    ],
    specs: {
      chip: 'S9 SiP Double Tap',
      display: 'Always-On Retina 2000 nits',
      highlight: 'Blood Oxygen + ECG app',
      connectivity: 'GPS · 50m Swimproof',
    },
  },
  {
    id: 12,
    slug: 'garmin-fenix-7',
    name: 'Garmin fenix 7 Multisport',
    brand: 'Garmin',
    category: 'Smartwatches',
    artKind: 'garmin-watch',
    image: '/products/garmin-fenix-7.png',
    imageFit: 'contain',
    isGoodDeal: false,
    subtitleSpec: 'Good · Slate Gray · 47 mm · Multi-band GPS',
    basePrice: 359,
    newPrice: 699,
    lastLowestPrice: 389,
    rating: 4.8,
    reviews: 412,
    popularOrder: 15,
    seller: 'PeakGear Refurb',
    sellerRating: '4.9',
    batteryUpgradeAvailable: false,
    conditions: standardTechConditions,
    storages: [
      { label: '47mm Standard', priceDelta: 0 },
      { label: '47mm Sapphire Solar', priceDelta: 90 },
    ],
    colors: [
      { name: 'Slate Gray', hex: '#494e54', finishHex: '#63686f', accentBg: '#f6f6f4' },
    ],
    specs: {
      chip: 'Multi-band GNSS',
      display: '1.3" Sunlight-visible MIP',
      highlight: 'Up to 18 days smartwatch mode',
      connectivity: 'TopoActive Maps · 10 ATM',
    },
  },
  {
    id: 13,
    slug: 'airpods-pro-2',
    name: 'AirPods Pro (2nd Gen · USB-C)',
    brand: 'Apple',
    category: 'Audio',
    artKind: 'airpods-pro',
    image: '/products/airpods-pro-2.jpg',
    imageFit: 'cover',
    isGoodDeal: true,
    isPriceDrop: true,
    badge: 'Best seller',
    dealTag: 'December deals',
    subtitleSpec: 'Excellent · White · MagSafe USB-C Case',
    basePrice: 139,
    newPrice: 249,
    lastLowestPrice: 159,
    rating: 4.8,
    reviews: 5190,
    popularOrder: 10,
    seller: 'SanitizedAudio Lab',
    sellerRating: '4.9',
    batteryUpgradeAvailable: false,
    conditions: standardTechConditions,
    storages: [{ label: 'MagSafe USB-C Case', priceDelta: 0 }],
    colors: [{ name: 'White', hex: '#f4f4f2', finishHex: '#ffffff', accentBg: '#f6f6f4' }],
    specs: {
      chip: 'Apple H2 Audio',
      display: 'Adaptive Transparency',
      highlight: '2x Active Noise Cancellation',
      connectivity: 'Bluetooth 5.3 · New ear tips',
    },
  },
  {
    id: 14,
    slug: 'sony-wh-1000xm5',
    name: 'Sony WH-1000XM5 Wireless',
    brand: 'Sony',
    category: 'Audio',
    artKind: 'sony-headphones',
    image: '/products/sony-wh-1000xm5.jpg',
    imageFit: 'cover',
    isGoodDeal: true,
    dealTag: 'December deals',
    subtitleSpec: 'Excellent · Matte Black · Carry Case included',
    basePrice: 219,
    newPrice: 399,
    lastLowestPrice: 239,
    rating: 4.9,
    reviews: 2310,
    popularOrder: 12,
    seller: 'SanitizedAudio Lab',
    sellerRating: '4.9',
    batteryUpgradeAvailable: false,
    conditions: standardTechConditions,
    storages: [{ label: 'Carry Case Included', priceDelta: 0 }],
    colors: [
      { name: 'Black', hex: '#232325', finishHex: '#353538', accentBg: '#f6f6f4' },
    ],
    specs: {
      chip: 'Dual QN1 + V1 ANC',
      display: '30mm Carbon Fiber Drivers',
      highlight: '30-hr battery + Multipoint',
      connectivity: 'LDAC · USB-C fast charge',
    },
  },
  {
    id: 15,
    slug: 'ps5-slim',
    name: 'PlayStation 5 Slim Console',
    brand: 'Sony',
    category: 'Gaming consoles',
    artKind: 'ps5-console',
    image: '/products/ps5-slim.png',
    imageFit: 'contain',
    isGoodDeal: true,
    dealTag: 'December deals',
    subtitleSpec: 'Good · Glacier White · 1 TB SSD · DualSense',
    basePrice: 389,
    newPrice: 499,
    lastLowestPrice: 409,
    rating: 4.8,
    reviews: 1105,
    popularOrder: 14,
    seller: 'LevelUp ReCommerce',
    sellerRating: '4.8',
    batteryUpgradeAvailable: false,
    conditions: standardTechConditions,
    storages: [
      { label: '1 TB Digital Edition', priceDelta: 0 },
      { label: '1 TB Disc Edition', priceDelta: 55 },
    ],
    colors: [{ name: 'Glacier White', hex: '#f2f3f5', finishHex: '#ffffff', accentBg: '#f6f6f4' }],
    specs: {
      chip: 'Custom AMD Zen 2 RDNA 2',
      display: 'Up to 4K 120Hz Ray Tracing',
      highlight: 'Includes 1 DualSense controller',
      connectivity: 'HDMI 2.1 · Ultra-fast 1TB SSD',
    },
  },
  {
    id: 16,
    slug: 'switch-oled',
    name: 'Nintendo Switch OLED',
    brand: 'Nintendo',
    category: 'Gaming consoles',
    artKind: 'switch-oled',
    image: '/products/switch-oled.jpg',
    imageFit: 'cover',
    isGoodDeal: true,
    isPriceDrop: true,
    dealTag: 'December deals',
    subtitleSpec: 'Excellent · Neon Red/Blue · 64 GB + Dock',
    basePrice: 229,
    newPrice: 349,
    lastLowestPrice: 249,
    rating: 4.8,
    reviews: 1680,
    popularOrder: 16,
    seller: 'LevelUp ReCommerce',
    sellerRating: '4.8',
    batteryUpgradeAvailable: false,
    conditions: standardTechConditions,
    storages: [{ label: '64 GB + Dock', priceDelta: 0 }],
    colors: [
      { name: 'Neon Red / Blue', hex: '#d8473c', finishHex: '#2c82c9', accentBg: '#f6f6f4' },
    ],
    specs: {
      chip: 'NVIDIA Custom Tegra',
      display: '7.0" Vivid OLED Screen',
      highlight: 'Wide adjustable stand + LAN dock',
      connectivity: '64GB Internal · TV + Handheld',
    },
  },
  {
    id: 17,
    slug: 'dyson-v11-vacuum',
    name: 'Dyson V11 Cordless Stick Vacuum',
    brand: 'Dyson',
    category: 'Home appliances',
    artKind: 'magsafe-kit',
    image: '/products/dyson-vacuum.jpg',
    imageFit: 'cover',
    isGoodDeal: true,
    badge: 'Best seller',
    dealTag: 'December deals',
    subtitleSpec: 'Excellent · Nickel / Purple · Motorbar head',
    basePrice: 299,
    newPrice: 569,
    lastLowestPrice: 329,
    rating: 4.8,
    reviews: 1412,
    popularOrder: 17,
    seller: 'CleanHome Refurb US',
    sellerRating: '4.9',
    batteryUpgradeAvailable: false,
    conditions: standardTechConditions,
    storages: [{ label: 'Standard + Wall Dock', priceDelta: 0 }],
    colors: [{ name: 'Nickel / Purple', hex: '#7c5295', finishHex: '#a3a8ad', accentBg: '#f6f6f4' }],
    specs: {
      chip: 'Hyperdymium Digital Motor',
      display: 'LCD Real-Time Run Display',
      highlight: 'Up to 60 min fade-free suction',
      connectivity: 'HEPA Filtration · 3 Power Modes',
    },
  },
  {
    id: 18,
    slug: 'ninja-foodi-grill',
    name: 'Ninja Foodi Smart XL Grill & Air Fryer',
    brand: 'Ninja',
    category: 'Home appliances',
    artKind: 'magsafe-kit',
    image: '/products/ninja-air-fryer.jpg',
    imageFit: 'cover',
    isGoodDeal: true,
    dealTag: 'December deals',
    subtitleSpec: 'Excellent · Stainless Steel · 6-in-1 Indoor Grill',
    basePrice: 129,
    newPrice: 279,
    lastLowestPrice: 145,
    rating: 4.8,
    reviews: 880,
    popularOrder: 18,
    seller: 'KitchenRenew Co.',
    sellerRating: '4.8',
    batteryUpgradeAvailable: false,
    conditions: standardTechConditions,
    storages: [{ label: '6-Quart + Crisper Basket', priceDelta: 0 }],
    colors: [{ name: 'Brushed Steel', hex: '#888d94', finishHex: '#c5c9cf', accentBg: '#f6f6f4' }],
    specs: {
      chip: 'Cyclonic Grilling Tech 500°F',
      display: '4 Smart Protein Settings',
      highlight: 'Air Crisp, Roast, Bake & Broil',
      connectivity: 'Dishwasher-safe nonstick pot',
    },
  },
  {
    id: 19,
    slug: 'shark-iq-robot',
    name: 'Shark IQ 2-in-1 Robot Vacuum',
    brand: 'Shark',
    category: 'Home appliances',
    artKind: 'magsafe-kit',
    image: '/products/shark-vacuum.jpg',
    imageFit: 'cover',
    isGoodDeal: false,
    subtitleSpec: 'Good · Black / Gold · Wi-Fi Lidar Mapping',
    basePrice: 189,
    newPrice: 399,
    lastLowestPrice: 209,
    rating: 4.6,
    reviews: 615,
    popularOrder: 19,
    seller: 'CleanHome Refurb US',
    sellerRating: '4.9',
    batteryUpgradeAvailable: false,
    conditions: standardTechConditions,
    storages: [{ label: 'Vacuum + Mop Pad', priceDelta: 0 }],
    colors: [{ name: 'Black / Champagne', hex: '#d3bd8c', finishHex: '#232426', accentBg: '#f6f6f4' }],
    specs: {
      chip: '360° LiDAR Home Mapping',
      display: 'SharkClean App & Alexa Control',
      highlight: 'Sonic Mopping + Self-Cleaning Brush',
      connectivity: 'Wi-Fi · Multi-Surface',
    },
  },
  {
    id: 20,
    slug: 'sony-a7-iii',
    name: 'Sony Alpha a7 III Body',
    brand: 'Sony',
    category: 'Cameras',
    artKind: 'mirrorless-camera',
    image: '/products/sony-a7-iii.jpg',
    imageFit: 'cover',
    isGoodDeal: false,
    badge: 'Creator pick',
    subtitleSpec: 'Excellent · Matte Black · Full-Frame Body',
    basePrice: 1099,
    newPrice: 1998,
    lastLowestPrice: 1149,
    rating: 4.9,
    reviews: 328,
    popularOrder: 20,
    seller: 'ShutterCheck Pro',
    sellerRating: '4.9',
    batteryUpgradeAvailable: false,
    conditions: standardTechConditions,
    storages: [
      { label: 'Body Only', priceDelta: 0 },
      { label: '+ 28-70mm Kit Lens', priceDelta: 210 },
    ],
    colors: [{ name: 'Matte Black', hex: '#222325', finishHex: '#35373a', accentBg: '#f6f6f4' }],
    specs: {
      chip: '24.2MP Full-Frame Exmor R',
      display: '693-Point Fast Hybrid AF',
      highlight: '4K HDR Video · 5-Axis IBIS',
      connectivity: 'Dual SD Slots · Low shutter count',
    },
  },
  {
    id: 21,
    slug: 'magsafe-charger-kit',
    name: 'Apple MagSafe Charger + 20W',
    brand: 'Apple',
    category: 'Accessories',
    artKind: 'magsafe-kit',
    image: '/products/magsafe-charger-kit.png',
    imageFit: 'cover',
    isGoodDeal: false,
    subtitleSpec: 'Excellent · White · 1m USB-C Cable',
    basePrice: 29,
    newPrice: 58,
    lastLowestPrice: 34,
    rating: 4.7,
    reviews: 890,
    popularOrder: 21,
    seller: 'LoopMobile USA',
    sellerRating: '4.9',
    batteryUpgradeAvailable: false,
    conditions: standardTechConditions.slice(1),
    storages: [{ label: '1m Braided USB-C', priceDelta: 0 }],
    colors: [{ name: 'Silver / White', hex: '#d7dadf', finishHex: '#f6f7f9', accentBg: '#f6f6f4' }],
    specs: {
      chip: '15W Magnetic Qi2/MagSafe',
      display: 'Includes 20W USB-C Adapter',
      highlight: 'Tested genuine Apple OEM',
      connectivity: 'iPhone 12–16 & AirPods Pro',
    },
  },
];

export const brandPartners = [
  { name: 'Apple', display: 'Apple', styleClass: 'brand-apple' },
  { name: 'Dyson', display: 'dyson', styleClass: 'brand-dyson' },
  { name: 'Ninja', display: 'NINJA', styleClass: 'brand-ninja' },
  { name: 'Shark', display: 'Shark', styleClass: 'brand-shark' },
];

export const customerReviews: CustomerReview[] = [
  {
    id: 1,
    quote:
      'For anyone else that was super worried to purchase from Back Market because of bad reviews or uncertainty of buying refurbished...',
    author: 'Gunnar P.',
    device: 'MacBook Air (2022) 13-inch - Apple M2 - 8-core GPU - 256GB SSD',
    rating: 5,
    photo: '/products/macbook-air-m2.jpg',
    thumb: '/products/macbook-air-m2.jpg',
    productSlug: 'macbook-air-m2',
  },
  {
    id: 2,
    quote:
      'I wanted to get the Switch 2/3, thinking this one lowered the entry barrier of the digital console. It arrived at the expected condition.',
    author: 'Rubén M.',
    device: 'Switch OLED 64GB - Neon Red / Blue + Dock',
    rating: 5,
    photo: '/products/switch-oled.jpg',
    thumb: '/products/switch-oled.jpg',
    productSlug: 'switch-oled',
  },
  {
    id: 3,
    quote:
      'We love this device! I wanted to get my husband an Apple Watch for Father’s Day and this watch worked out perfectly for those wonders...',
    author: 'Andrea G.',
    device: 'Apple Watch Series 9 GPS - 41mm Starlight Sport Band',
    rating: 5,
    photo: '/products/apple-watch-series-9.jpg',
    thumb: '/products/apple-watch-series-9.jpg',
    productSlug: 'apple-watch-series-9',
  },
  {
    id: 4,
    quote:
      'This Dyson cordless vacuum is a nice addition to our small house & removes cooking dust and pet hair like brand new right out of the box.',
    author: 'Sue S.',
    device: 'Dyson V11 Cordless Stick Vacuum - Nickel / Purple',
    rating: 5,
    photo: '/products/dyson-vacuum.jpg',
    thumb: '/products/dyson-vacuum.jpg',
    productSlug: 'dyson-v11-vacuum',
  },
];

export const serviceCards: ServiceCardItem[] = [
  {
    id: 'backup-protection',
    title: 'Protect your tech',
    description:
      'Get BackUp — protection plans with fast repairs, and without complicated claims.',
    cta: 'Stop worrying',
    image: lifestyleImages.heroPhone,
    imageAlt: 'Protected smartphone ready for everyday drops',
    action: 'warranty',
  },
  {
    id: 'repair-diy',
    title: 'Repair DIY',
    description:
      "It's no secret that your tech works better and lasts longer if you take care of it.",
    cta: 'Repair your tech',
    image: lifestyleImages.repairDiy,
    imageAlt: 'Smartphone battery and motherboard repair workstation',
    action: 'repair',
  },
  {
    id: 'express-replacement',
    title: 'Express Replacement',
    description:
      'Not happy with your device? We ship your replacement first. For free.',
    cta: 'Replace device',
    image: lifestyleImages.workspace,
    imageAlt: 'Person checking delivered replacement device on table',
    action: 'returns',
  },
];

export const pressMentions: PressMention[] = [
  {
    id: 'wired',
    outlet: 'WIRED',
    quote:
      '“These Official ChromeOS Flex USB Sticks Can Give Your Old Mac or Windows PC a Second Life”',
    date: '4/4/26',
  },
  {
    id: 'time',
    outlet: 'TIME',
    quote: '“100 Most Influential Companies of 2026”',
    date: '6/25/26',
  },
  {
    id: 'forbes',
    outlet: 'Forbes',
    quote:
      '“This Tech Marketplace Cuts Smartphone Carbon Impact While Saving Shoppers Up to 70%”',
    date: '8/12/26',
  },
];

export const techJournalArticles: TechJournalArticle[] = [
  {
    id: 'fair-vs-good-vs-excellent',
    category: 'Buying Guide',
    readTime: '3 min read',
    title: 'Fair vs. Good vs. Excellent: Which condition saves the most?',
    summary:
      'All grades work 100% the same inside—here is how cosmetic wear differs so you do not overpay.',
    image: lifestyleImages.flatLay,
    imageAlt: 'Refurbished smartphone and camera setup on clean surface',
    takeaways: [
      'Every grade passes the same 25+ point hardware & battery inspection.',
      'Good and Excellent have zero screen scratches—only Fair may show faint marks when off.',
      'If you put a case on day one, Fair saves an extra $50–$90 immediately.',
    ],
    body: [
      'When shopping refurbished on Back Market, condition grades strictly describe outer cosmetic appearance—never internal performance, water seals, or warranty coverage.',
      'Fair devices may have light body marks visible at arm’s length, making them the smart value play if your phone lives inside a protective case. Good devices look clean from 20 inches away with zero screen scratches, while Excellent and Premium are virtually indistinguishable from brand new.',
    ],
  },
  {
    id: 'battery-health-explained',
    category: 'Quality Check',
    readTime: '4 min read',
    title: 'How our battery standards and "New Battery" boost work',
    summary:
      'Every smartphone ships with 80%+ battery health—plus how to guarantee 100% out of the box.',
    image: lifestyleImages.workspace,
    imageAlt: 'Tech workspace testing battery performance',
    takeaways: [
      'Standard devices are tested to exceed 80% original design capacity.',
      'Premium tier devices always include genuine OEM batteries at 90%+ health.',
      'Select phones offer a Brand-New Battery upgrade right on the product selector.',
    ],
    body: [
      'A common myth about refurbished phones is worn-out batteries. Before any listing goes live, refurbishers run multi-cycle diagnostic tests to verify cell health, peak voltage, and charging IC stability.',
      'For power users keeping a phone 3+ years, choosing the New Battery add-on installs a fresh battery prior to dispatch so you start at 100% capacity at a fraction of retail MSRP.',
    ],
  },
  {
    id: 'refurbished-carbon-impact',
    category: 'Our Impact',
    readTime: '3 min read',
    title: 'Why refurbished tech cuts carbon emissions by up to 80%',
    summary:
      'Manufacturing a single new phone accounts for most of its lifetime footprint. Here is the math.',
    image: lifestyleImages.heroLaptop,
    imageAlt: 'Refurbished laptop on clean minimalist desk',
    takeaways: [
      'Up to 80% of a smartphone’s lifetime CO2e comes from raw mining and assembly.',
      'Buying one refurbished smartphone saves ~55 kg of CO2e and keeps 170g of e-waste out of landfills.',
      'Back Market is a Certified B Corporation audited for circular impact.',
    ],
    body: [
      'The greenest device is the one that already exists. Mining rare-earth metals, refining silicon wafers, and global air freight account for the vast majority of electronics emissions before a new phone is ever turned on.',
      'Extending a device’s lifespan by just two extra years slashes its annual carbon footprint while keeping top-tier Apple, Samsung, and Google hardware affordable.',
    ],
  },
];

export const helpFaqs: FaqItem[] = [
  {
    id: 'warranty',
    question: 'What does the 1-year warranty cover?',
    answer:
      'Every device bought on Back Market includes a free 12-month warranty covering hardware failures, battery defects, screen malfunctions, and charging issues—not accidental drops or liquid spills.',
  },
  {
    id: 'returns',
    question: 'How does the 30-day return policy (extended until Jan 31) work?',
    answer:
      'Test your gift or device at home risk-free. Orders placed during the holiday window enjoy extended free returns through Jan 31 with a prepaid shipping label.',
  },
  {
    id: 'unlocked',
    question: 'Are unlocked phones compatible with my US carrier?',
    answer:
      'Yes. All Unlocked listings work seamlessly with AT&T, Verizon, T-Mobile, Visible, Tello, Noble, and international SIM/eSIM networks.',
  },
  {
    id: 'qa-fee',
    question: 'What is the Quality Assurance fee at checkout?',
    answer:
      'The small Quality Assurance fee ($5.99) funds ongoing mystery shopping, lab verification audits, and strict seller scorecards so every refurbisher maintains high standards.',
  },
];

export const tradeInModels: TradeInEstimateModel[] = [
  { id: 'ti-15pm', category: 'Smartphone', name: 'iPhone 15 Pro Max', storages: ['256GB', '512GB', '1TB'], maxCash: 640 },
  { id: 'ti-14p', category: 'Smartphone', name: 'iPhone 14 Pro', storages: ['128GB', '256GB', '512GB'], maxCash: 430 },
  { id: 'ti-13', category: 'Smartphone', name: 'iPhone 13', storages: ['128GB', '256GB'], maxCash: 255 },
  { id: 'ti-s23u', category: 'Smartphone', name: 'Samsung Galaxy S23 Ultra', storages: ['256GB', '512GB'], maxCash: 390 },
  { id: 'ti-mba-m1', category: 'Laptop', name: 'MacBook Air 13" (M1)', storages: ['256GB', '512GB'], maxCash: 465 },
  { id: 'ti-mbp-14', category: 'Laptop', name: 'MacBook Pro 14" (M2 Pro)', storages: ['512GB', '1TB'], maxCash: 890 },
  { id: 'ti-ipad-pro', category: 'Tablet', name: 'iPad Pro 11" (M2)', storages: ['128GB', '256GB'], maxCash: 440 },
  { id: 'ti-ps5', category: 'Gaming', name: 'PlayStation 5 Console', storages: ['825GB / 1TB'], maxCash: 265 },
];
