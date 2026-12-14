export type ConcernId =
  | 'all'
  | 'energy-fitness'
  | 'brain-care'
  | 'bone-joint'
  | 'men-health'
  | 'women-health';

export interface PackOption {
  label: string;
  supply: string;
  price: number;
  mrp: number;
  savingsNote?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  badge?: string;
  badgeVariant?: 'gold' | 'forest' | 'terracotta' | 'olive';
  price: number;
  mrp: number;
  discountPercent: number;
  image: string;
  imageClassName?: string;
  concerns: ConcernId[];
  isNewArrival?: boolean;
  shortDescription: string;
  keyIngredients: string[];
  dosage: string;
  netQuantity: string;
  packOptions: PackOption[];
}

export interface ConcernItem {
  id: ConcernId;
  title: string;
  subtitle: string;
  iconName: 'zap' | 'brain' | 'bone' | 'shield' | 'flower';
}

export interface OrderRecord {
  id: string;
  date: string;
  status: 'Sent on WhatsApp — Pending Confirmation';
  paymentMethod: string;
  total: number;
  customerName: string;
  city: string;
  items: { name: string; packLabel: string; quantity: number; price: number }[];
  whatsappUrl: string;
}

export const BRAND_LOGO_URL =
  '/assets/aistudio/Arogyansh_Ayurvedic_Logo1_main_e3e8cee9.png';

export const HERO_IMAGE_URL =
  '/assets/aistudio/Gemini_Generated_Image_wu4ltwu4ltwu4ltw_cf9a2282.png';

export const PRODUCTS: Product[] = [
  {
    id: 'arogyansh-boost-capsules',
    slug: 'arogyansh-boost-capsules',
    name: 'Arogyansh Boost Capsules',
    brand: 'AROGYANSH AYURVEDIC',
    badge: 'Popular',
    badgeVariant: 'gold',
    price: 2499,
    mrp: 4999,
    discountPercent: 50,
    image:
      '/assets/aistudio/Gemini_Generated_Image_3ep9ig3ep9ig3ep9_31de1422.png',
    imageClassName: 'object-center',
    concerns: ['energy-fitness', 'men-health'],
    shortDescription:
      'Nano-formulated Ayurvedic blend of Ashwagandha, Himalayan Shilajit and Safed Musli to support daily energy, strength and active living.',
    keyIngredients: [
      'Ashwagandha Root Extract',
      'Purified Himalayan Shilajit',
      'Safed Musli Extract',
      'Black Pepper Bio-Piperine',
    ],
    dosage: '1 capsule twice daily with warm milk or water after meals.',
    netQuantity: '60 Veg. Capsules (500 mg)',
    packOptions: [
      { label: '1 Month Pack', supply: '60 Capsules', price: 2499, mrp: 4999 },
      {
        label: '2 Months Pack',
        supply: '120 Capsules',
        price: 4499,
        mrp: 9998,
        savingsNote: 'Save extra ₹499',
      },
      {
        label: '3 Months Pack',
        supply: '180 Capsules',
        price: 6299,
        mrp: 14997,
        savingsNote: 'Best Value',
      },
    ],
  },
  {
    id: 'high-power-combo',
    slug: 'high-power-combo',
    name: 'High Power Combo',
    brand: 'AROGYANSH AYURVEDIC',
    badge: 'Best Seller',
    badgeVariant: 'forest',
    price: 3499,
    mrp: 5499,
    discountPercent: 36,
    image:
      '/assets/aistudio/Gemini_Generated_Image_xupyw3xupyw3xupy_459ee6cd.png',
    imageClassName: 'object-[50%_58%]',
    concerns: ['energy-fitness', 'men-health'],
    shortDescription:
      'Ayurvedic daily wellness combo: nano-vitality capsules for everyday energy and strength, plus a fast-absorbing herbal spray for tired muscles.',
    keyIngredients: [
      'Ashwagandha & Gokshura Blend',
      'Cardamom & Clove Distillate',
      'Kaunch Beej Extract',
      'Pure Aqueous Tulsi Base',
    ],
    dosage:
      'Capsules: 1 twice daily after meals. Herbal Spray: Spray 2-3 times on tired muscles (shoulders, back, legs) and let it absorb.',
    netQuantity: '60 Capsules + 15 ml Power Spray',
    packOptions: [
      { label: 'Single Combo', supply: '1 Month Kit', price: 3499, mrp: 5499 },
      {
        label: 'Twin Combo',
        supply: '2 Months Kit',
        price: 6499,
        mrp: 10998,
        savingsNote: 'Save extra ₹499',
      },
    ],
  },
  {
    id: 'insane-power-combo',
    slug: 'insane-power-combo',
    name: 'Insane Power Combo',
    brand: 'AROGYANSH AYURVEDIC',
    badge: 'Special Offer',
    badgeVariant: 'terracotta',
    price: 2999,
    mrp: 4499,
    discountPercent: 33,
    image:
      '/assets/aistudio/Gemini_Generated_Image_dpawk1dpawk1dpaw_ef3f9231.png',
    imageClassName: 'object-[50%_52%]',
    concerns: ['energy-fitness', 'men-health', 'brain-care'],
    shortDescription:
      'Our signature combo of Arogyansh Nutraceutical Capsules and Herbal Active Spray to support daily energy, focus and fitness.',
    keyIngredients: [
      'Kashmiri Saffron Stigma',
      'Nano-Emulsified Shilajit',
      'Brahmi & Shankhpushpi',
      'Wild Ashwagandha Extract',
    ],
    dosage:
      'Take 1 capsule morning and night after meals. Spray 2-3 times on tired muscles after workout or long work hours.',
    netQuantity: '60 Capsules + 15 ml Herbal Oil',
    packOptions: [
      { label: 'Complete Kit', supply: '1 Month Supply', price: 2999, mrp: 4499 },
      {
        label: '2 Months Kit',
        supply: '2 Months Supply',
        price: 5599,
        mrp: 8998,
        savingsNote: 'Value Pack',
      },
    ],
  },
  {
    id: 'daily-vitality',
    slug: 'daily-vitality',
    name: 'Arogyansh Daily Vitality',
    brand: 'AROGYANSH AYURVEDIC',
    badge: 'New Arrival',
    badgeVariant: 'olive',
    price: 1999,
    mrp: 2799,
    discountPercent: 29,
    image:
      '/assets/aistudio/Gemini_Generated_Image_maf0ybmaf0ybmaf0_e88c3cca.png',
    imageClassName: 'object-center',
    concerns: ['brain-care', 'women-health', 'energy-fitness'],
    isNewArrival: true,
    shortDescription:
      'Gentle everyday adaptogenic formulation with Amla, Brahmi, Shatavari, and sacred lotus extract to support everyday wellness, immunity and mental clarity.',
    keyIngredients: [
      'Organic Amla Vitamin-C',
      'Brahmi Cognitive Leaf',
      'Shatavari Root Extract',
      'Sacred Golden Lotus Petals',
    ],
    dosage: '1 capsule after breakfast daily with lukewarm water.',
    netQuantity: '60 Plant-Based Capsules',
    packOptions: [
      { label: '1 Bottle', supply: '60 Capsules', price: 1999, mrp: 2799 },
      {
        label: '2 Bottles',
        supply: '120 Capsules',
        price: 3699,
        mrp: 5598,
        savingsNote: 'Save ₹299',
      },
    ],
  },
  {
    id: 'vitality-stamina-combo',
    slug: 'vitality-stamina-combo',
    name: 'Vitality & Stamina Combo',
    brand: 'AROGYANSH AYURVEDIC',
    badge: 'Popular',
    badgeVariant: 'gold',
    price: 3499,
    mrp: 4999,
    discountPercent: 30,
    image:
      '/assets/aistudio/Gemini_Generated_Image_wjnekrwjnekrwjne_bee83fb5.png',
    imageClassName: 'object-center',
    concerns: ['energy-fitness', 'men-health', 'women-health'],
    shortDescription:
      'Twin-pack of nano-formulated Shilajit, Kashmiri Saffron and Ashwagandha capsules to support daily stamina, strength and fitness.',
    keyIngredients: [
      'Purified Shilajit Extract',
      'Mongra Saffron Threads',
      'Nagori Ashwagandha',
      'Gokshura Fruit Concentrate',
    ],
    dosage: '1 capsule daily after dinner with warm milk or plant milk.',
    netQuantity: '2 × 60 Veg. Capsules (120 Total)',
    packOptions: [
      { label: 'Twin Pack', supply: '120 Capsules', price: 3499, mrp: 4999 },
      {
        label: 'Quad Pack',
        supply: '240 Capsules',
        price: 6499,
        mrp: 9998,
        savingsNote: 'Save extra ₹499',
      },
    ],
  },
  {
    id: 'high-power-herbal-oil',
    slug: 'high-power-herbal-oil',
    name: 'High Power Herbal Oil',
    brand: 'AROGYANSH AYURVEDIC',
    badge: 'Hot Seller',
    badgeVariant: 'forest',
    price: 999,
    mrp: 1499,
    discountPercent: 33,
    image:
      '/assets/aistudio/Gemini_Generated_Image_twugo7twugo7twug_c577532b.png',
    imageClassName: 'object-[50%_58%]',
    concerns: ['bone-joint', 'men-health', 'women-health'],
    shortDescription:
      'Slow-infused classical Dashamula & 24-herb Ayurvedic restorative oil that penetrates deeply to soothe stiff joints, muscle fatigue, and tension.',
    keyIngredients: [
      'Classical Dashamula 10 Roots',
      'Clove & Cinnamon Bark Oil',
      'Mahanarayan Botanical Blend',
      'Cold-Pressed Sesame Oil',
    ],
    dosage:
      'Warm 5-8 drops in palms and massage gently onto targeted joints or muscles.',
    netQuantity: '15 ml Herbal Oil Bottle',
    packOptions: [
      { label: '1 Bottle (15 ml)', supply: '1 Month', price: 999, mrp: 1499 },
      {
        label: 'Pack of 2 (30 ml)',
        supply: '2 Months',
        price: 1799,
        mrp: 2998,
        savingsNote: 'Free Shipping Included',
      },
    ],
  },
  {
    id: 'fast-relief-active-spray',
    slug: 'fast-relief-active-spray',
    name: 'Fast Relief Active Spray',
    brand: 'AROGYANSH AYURVEDIC',
    badge: 'Instant Action',
    badgeVariant: 'terracotta',
    price: 1499,
    mrp: 1999,
    discountPercent: 25,
    image:
      '/assets/aistudio/Gemini_Generated_Image_tbst2etbst2etbst_75a96d39.png',
    imageClassName: 'object-[50%_54%]',
    concerns: ['bone-joint', 'energy-fitness'],
    isNewArrival: true,
    shortDescription:
      'Non-greasy aqueous nano-mist enriched with Nilgiri, Wintergreen, and Mahanarayan extracts for rapid cooling and soothing relief on the go.',
    keyIngredients: [
      'Nano-Wintergreen Essence',
      'Eucalyptus & Camphor',
      'Shallaki (Boswellia) Extract',
      'Aqueous Herbal Micro-Emulsion',
    ],
    dosage:
      'Spray 2-3 times from 10 cm distance onto affected area; absorbs in seconds without massage.',
    netQuantity: '15 ml Fine-Mist Spray Bottle',
    packOptions: [
      { label: '1 Spray (15 ml)', supply: '15 ml', price: 1499, mrp: 1999 },
      {
        label: 'Twin Spray Pack',
        supply: '30 ml Total',
        price: 2699,
        mrp: 3998,
        savingsNote: 'Save ₹299',
      },
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export const CONCERNS: ConcernItem[] = [
  {
    id: 'energy-fitness',
    title: 'Energy & Fitness',
    subtitle: 'Daily stamina & active living',
    iconName: 'zap',
  },
  {
    id: 'brain-care',
    title: 'Brain Care',
    subtitle: 'Focus, calm & mental clarity',
    iconName: 'brain',
  },
  {
    id: 'bone-joint',
    title: 'Bone & Joint',
    subtitle: 'Mobility & soothing relief',
    iconName: 'bone',
  },
  {
    id: 'men-health',
    title: 'Men Health',
    subtitle: 'Daily strength & wellness',
    iconName: 'shield',
  },
  {
    id: 'women-health',
    title: 'Women Health',
    subtitle: 'Everyday vitality & wellness',
    iconName: 'flower',
  },
];

export const SCIENCE_PILLARS = [
  {
    title: 'Nano-Particle Formulation',
    description:
      'Classical Ayurvedic plant extracts refined into ultra-fine particles designed for smooth, efficient absorption.',
    icon: 'atom' as const,
  },
  {
    title: 'Aqueous Extraction',
    description:
      'Pure water-based extraction preserves delicate natural botanicals without harsh chemical solvents.',
    icon: 'droplet' as const,
  },
  {
    title: 'Classical Herb Synergy',
    description:
      'Time-honored herbs like Ashwagandha, Shilajit, Safed Musli, Amla, and Brahmi blended in balanced daily proportions.',
    icon: 'target' as const,
  },
  {
    title: 'Zero Synthetic Fillers',
    description:
      'No artificial binders or unnecessary chemical additives — pure plant-based nutrition crafted for everyday wellness.',
    icon: 'leaf' as const,
  },
];

export const SCIENCE_HIGHLIGHTS = [
  { value: '100%', label: 'Plant Based' },
  { value: 'Nano', label: 'Formulated Extracts' },
  { value: 'FSSAI', label: 'Certified Quality' },
  { value: 'COD', label: 'Cash on Delivery' },
];

export const WHY_AROGYANSH = [
  {
    title: 'Nano-Formulated Absorption',
    description:
      'Our BioEnhance™ nano-formulation refines classical Ayurvedic botanicals for smoother, better daily absorption.',
    icon: 'microscope' as const,
  },
  {
    title: '100% Plant-Based Botanicals',
    description:
      'Crafted from traditional Ayurvedic herbs with zero artificial colors, synthetic preservatives, or harsh chemical fillers.',
    icon: 'sprout' as const,
  },
  {
    title: 'FSSAI Certified',
    description:
      'Formulated and packaged in compliance with FSSAI food safety standards for reliable everyday dietary supplementation.',
    icon: 'badge-check' as const,
  },
  {
    title: 'Aqueous Extraction Process',
    description:
      'Gentle water-based herbal extraction helps retain full-spectrum plant phytonutrients without petroleum solvents.',
    icon: 'droplets' as const,
  },
  {
    title: 'Clean Label Transparency',
    description:
      'Every key botanical ingredient and suggested usage instruction is clearly stated so you know what goes into your daily routine.',
    icon: 'file-check' as const,
  },
  {
    title: 'Easy WhatsApp & COD Ordering',
    description:
      'Place orders directly on WhatsApp with Cash on Delivery available across India and responsive support on +91 83688 68993.',
    icon: 'message' as const,
  },
];
