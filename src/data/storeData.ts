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
  name: string;
  brand: string;
  badge?: string;
  badgeVariant?: 'gold' | 'forest' | 'terracotta' | 'olive';
  rating: number;
  reviewCount: number;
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
  productCount: number;
  subtitle: string;
  iconName: 'zap' | 'brain' | 'bone' | 'shield' | 'flower';
}

export interface ReviewItem {
  id: string;
  quote: string;
  productName: string;
  author: string;
  initials: string;
  city: string;
  rating: number;
}

export interface OrderRecord {
  id: string;
  date: string;
  status: 'Confirmed — Preparing Shipment' | 'In Transit' | 'Delivered';
  paymentMethod: string;
  total: number;
  customerName: string;
  city: string;
  items: { name: string; packLabel: string; quantity: number; price: number }[];
}

export const BRAND_LOGO_URL =
  '/assets/aistudio/Arogyansh_Ayurvedic_Logo1_main_e3e8cee9.png';

export const HERO_IMAGE_URL =
  '/src/assets/images/arogyansh_hero_showcase_1796051232920.jpg';

export const PRODUCTS: Product[] = [
  {
    id: 'arogyansh-boost-medicine',
    name: 'Arogyansh Boost Medicine',
    brand: 'AROGYANSH AYURVEDIC',
    badge: 'Popular',
    badgeVariant: 'gold',
    rating: 4.9,
    reviewCount: 1247,
    price: 2499,
    mrp: 4999,
    discountPercent: 50,
    image: '/src/assets/images/arogyansh_boost_medicine_1796051234091.jpg',
    concerns: ['energy-fitness', 'men-health'],
    shortDescription:
      'High-potency nano-formulated Ashwagandha, Himalayan Shilajit, and Safed Musli blend engineered for sustained stamina, strength, and cellular recovery.',
    keyIngredients: [
      'KSM-66 Ashwagandha Root',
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
    id: 'arogyansh-high-power-combo',
    name: 'High Power Combo',
    brand: 'AROGYANSH AYURVEDIC',
    badge: 'Best Seller',
    badgeVariant: 'forest',
    rating: 4.8,
    reviewCount: 2143,
    price: 3499,
    mrp: 5499,
    discountPercent: 36,
    image: '/src/assets/images/arogyansh_power_combo_1796051234332.jpg',
    concerns: ['energy-fitness', 'men-health'],
    shortDescription:
      'Complete dual-action Ayurvedic wellness regimen combining daily nano-vitality capsules with our fast-absorbing botanical active spray.',
    keyIngredients: [
      'Ashwagandha & Gokshura Blend',
      'Cardamom & Clove Distillate',
      'Kaunch Beej Extract',
      'Pure Aqueous Tulsi Base',
    ],
    dosage:
      'Capsules: 1 twice daily. Herbal Spray: Apply 2-3 mists topically as directed.',
    netQuantity: '60 Capsules + 50 ml Active Spray',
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
    id: 'arogyansh-insane-power-combo',
    name: 'Insane Power Combo',
    brand: 'AROGYANSH AYURVEDIC',
    badge: 'Special Offer',
    badgeVariant: 'terracotta',
    rating: 4.9,
    reviewCount: 984,
    price: 2999,
    mrp: 4499,
    discountPercent: 33,
    image: '/src/assets/images/arogyansh_hero_showcase_1796051232920.jpg',
    imageClassName: 'object-[46%_50%]',
    concerns: ['energy-fitness', 'men-health', 'brain-care'],
    shortDescription:
      'Our signature flagship pairing of Arogyansh Nutraceutical Capsules and Herbal Active Spray designed for peak daily performance and focus.',
    keyIngredients: [
      'Kashmiri Saffron Stigma',
      'Nano-Emulsified Shilajit',
      'Brahmi & Shankhpushpi',
      'Wild Ashwagandha Extract',
    ],
    dosage: 'Take 1 capsule morning and night; pair with active botanical spray.',
    netQuantity: '60 Capsules + 100 ml Herbal Spray',
    packOptions: [
      { label: 'Complete Kit', supply: '1 Month Supply', price: 2999, mrp: 4499 },
      {
        label: 'Transformation Kit',
        supply: '2 Months Supply',
        price: 5599,
        mrp: 8998,
        savingsNote: 'Most Chosen',
      },
    ],
  },
  {
    id: 'arogyansh-daily-vitality',
    name: 'Arogyansh Daily Vitality',
    brand: 'AROGYANSH AYURVEDIC',
    badge: 'New Arrival',
    badgeVariant: 'olive',
    rating: 4.8,
    reviewCount: 672,
    price: 1999,
    mrp: 2799,
    discountPercent: 29,
    image: '/src/assets/images/arogyansh_daily_vitality_1796051237566.jpg',
    concerns: ['brain-care', 'women-health', 'energy-fitness'],
    isNewArrival: true,
    shortDescription:
      'Gentle everyday adaptogenic formulation with Amla, Brahmi, Shatavari, and sacred lotus extract to support immunity, mental clarity, and hormonal balance.',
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
    id: 'arogyansh-vitality-stamina-combo',
    name: 'Vitality & Stamina Combo',
    brand: 'AROGYANSH AYURVEDIC',
    badge: 'Popular',
    badgeVariant: 'gold',
    rating: 4.9,
    reviewCount: 1432,
    price: 3499,
    mrp: 4999,
    discountPercent: 30,
    image: '/src/assets/images/arogyansh_vitality_combo_1796051236166.jpg',
    concerns: ['energy-fitness', 'men-health', 'women-health'],
    shortDescription:
      'Twin-pack nano-bioavailable Shilajit, Kashmiri Saffron, and Ashwagandha capsules curated for couples and long-term endurance support.',
    keyIngredients: [
      'Gold-Grade Shilajit Extract',
      'Mongra Saffron Threads',
      'Nagori Ashwagandha',
      'Gokshura Fruit Concentrate',
    ],
    dosage: '1 capsule daily after dinner with warm milk or plant milk.',
    netQuantity: '2 × 60 Veg. Capsules (120 Total)',
    packOptions: [
      { label: 'Twin Pack', supply: '120 Capsules', price: 3499, mrp: 4999 },
      {
        label: 'Family Quad Pack',
        supply: '240 Capsules',
        price: 6499,
        mrp: 9998,
        savingsNote: 'Save extra ₹499',
      },
    ],
  },
  {
    id: 'arogyansh-herbal-oil',
    name: 'High Power Herbal Oil',
    brand: 'AROGYANSH AYURVEDIC',
    badge: 'Hot Seller',
    badgeVariant: 'forest',
    rating: 4.8,
    reviewCount: 3120,
    price: 999,
    mrp: 1499,
    discountPercent: 33,
    image: '/src/assets/images/arogyansh_herbal_oil_1796051239039.jpg',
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
    netQuantity: '200 ml Amber Glass Bottle',
    packOptions: [
      { label: '1 Bottle (200 ml)', supply: '1 Month', price: 999, mrp: 1499 },
      {
        label: 'Pack of 2 (400 ml)',
        supply: '2 Months',
        price: 1799,
        mrp: 2998,
        savingsNote: 'Free Shipping Included',
      },
    ],
  },
  {
    id: 'arogyansh-fast-relief-spray',
    name: 'Fast Relief Active Spray',
    brand: 'AROGYANSH AYURVEDIC',
    badge: 'Instant Action',
    badgeVariant: 'terracotta',
    rating: 4.7,
    reviewCount: 845,
    price: 1499,
    mrp: 1999,
    discountPercent: 25,
    image: '/src/assets/images/arogyansh_hero_showcase_1796051232920.jpg',
    imageClassName: 'object-[70%_48%] scale-125',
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
    netQuantity: '100 ml Fine-Mist Glass Bottle',
    packOptions: [
      { label: '1 Spray (100 ml)', supply: '100 ml', price: 1499, mrp: 1999 },
      {
        label: 'Twin Spray Pack',
        supply: '200 ml Total',
        price: 2699,
        mrp: 3998,
        savingsNote: 'Save ₹299',
      },
    ],
  },
];

export const CONCERNS: ConcernItem[] = [
  {
    id: 'energy-fitness',
    title: 'Energy & Fitness',
    productCount: 8,
    subtitle: 'Natural stamina & recovery',
    iconName: 'zap',
  },
  {
    id: 'brain-care',
    title: 'Brain Care',
    productCount: 5,
    subtitle: 'Focus, calm & memory',
    iconName: 'brain',
  },
  {
    id: 'bone-joint',
    title: 'Bone & Joint',
    productCount: 6,
    subtitle: 'Mobility & soothing relief',
    iconName: 'bone',
  },
  {
    id: 'men-health',
    title: 'Men Health',
    productCount: 7,
    subtitle: 'Vitality & strength',
    iconName: 'shield',
  },
  {
    id: 'women-health',
    title: 'Women Health',
    productCount: 9,
    subtitle: 'Balance & daily radiance',
    iconName: 'flower',
  },
];

export const SCIENCE_PILLARS = [
  {
    title: 'Nano-Particle Conversion',
    description:
      'Ayurvedic botanical extracts refined into 50–200nm micro-particles for superior cellular uptake.',
    icon: 'atom' as const,
  },
  {
    title: 'Aqueous Extraction',
    description:
      'Pure water-based extraction preserves delicate bioactive alkaloids without harsh chemical solvents.',
    icon: 'droplet' as const,
  },
  {
    title: 'Targeted Delivery',
    description:
      'Bio-enhanced particles cross cellular barriers efficiently for faster, sustained everyday results.',
    icon: 'target' as const,
  },
  {
    title: 'Zero Synthetic Carriers',
    description:
      'No artificial binders, heavy metals, or chemical fillers — just pure classical plant intelligence, perfected.',
    icon: 'leaf' as const,
  },
];

export const SCIENCE_STATS = [
  { value: '5X', label: 'Better Absorption' },
  { value: '50K+', label: 'Happy Customers' },
  { value: '100%', label: 'Plant Based' },
  { value: '4.8★', label: 'Avg Rating' },
];

export const WHY_AROGYANSH = [
  {
    title: 'BioEnhance Nano Technology',
    description:
      'Our proprietary nano-particle extraction boosts herbal bioavailability up to 5X compared to conventional raw powders.',
    icon: 'microscope' as const,
  },
  {
    title: 'Zero Artificial Additives',
    description:
      'Every herb is ethically harvested from nature. Zero synthetic preservatives, artificial colors, or chemical fillers.',
    icon: 'sprout' as const,
  },
  {
    title: 'GMP & FSSAI Certified',
    description:
      'Formulated in WHO-GMP & AYUSH compliant facilities following strict safety standards approved by FSSAI.',
    icon: 'badge-check' as const,
  },
  {
    title: 'Aqueous Extraction',
    description:
      'Gentle water-based extraction retains full-spectrum phytonutrients without petroleum or alcohol residues.',
    icon: 'droplets' as const,
  },
  {
    title: 'Clean Label Promise',
    description:
      'Every botanical extract and milligram is disclosed clearly on the bottle. Complete honesty in every capsule.',
    icon: 'file-check' as const,
  },
  {
    title: 'Third Party Tested',
    description:
      'Every production batch is verified by NABL-accredited laboratories for purity, heavy-metal safety, and potency.',
    icon: 'flask' as const,
  },
];

export const CUSTOMER_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    quote:
      'Been taking Arogyansh Boost Medicine for 3 months and the difference in my daily stamina is remarkable. Clean Ayurvedic ingredients and zero heaviness.',
    productName: 'Arogyansh Boost Medicine',
    author: 'Rohit Sharma',
    initials: 'RS',
    city: 'Delhi',
    rating: 5,
  },
  {
    id: 'rev-2',
    quote:
      'Excellent product! My afternoon fatigue dropped significantly within three weeks. Love that it is 100% plant based, FSSAI certified, and completely transparent.',
    productName: 'Arogyansh Daily Vitality',
    author: 'Priya M.',
    initials: 'PM',
    city: 'Mumbai',
    rating: 5,
  },
  {
    id: 'rev-3',
    quote:
      'Premium packaging and genuine results. I feel noticeably more energetic during morning workouts and recover faster. The nano formulation truly absorbs better.',
    productName: 'High Power Combo',
    author: 'Arjun K.',
    initials: 'AK',
    city: 'Bengaluru',
    rating: 5,
  },
  {
    id: 'rev-4',
    quote:
      'Ordered the High Power Herbal Oil for my mother’s knee stiffness and she loves the warm Dashamula aroma. Fast delivery and authentic Ayurvedic quality.',
    productName: 'High Power Herbal Oil',
    author: 'Anita R.',
    initials: 'AR',
    city: 'Chennai',
    rating: 5,
  },
  {
    id: 'rev-5',
    quote:
      'Finally an Ayurvedic brand that backs classical herbs with modern lab testing. The Vitality & Stamina Combo helped restore my sleep and overall energy.',
    productName: 'Vitality & Stamina Combo',
    author: 'Vikram S.',
    initials: 'VS',
    city: 'Hyderabad',
    rating: 5,
  },
  {
    id: 'rev-6',
    quote:
      'The Fast Relief Active Spray absorbs in seconds without leaving stains on clothes. Natural, effective, and fairly priced — Arogyansh is now our family staple.',
    productName: 'Fast Relief Active Spray',
    author: 'Meena T.',
    initials: 'MT',
    city: 'Pune',
    rating: 5,
  },
];

export const INITIAL_ORDERS: OrderRecord[] = [
  {
    id: 'ARG-2026-8412',
    date: 'Nov 24, 2026',
    status: 'Delivered',
    paymentMethod: 'UPI (Paid)',
    total: 3499,
    customerName: 'Aarav Patel',
    city: 'Ahmedabad',
    items: [
      {
        name: 'High Power Combo',
        packLabel: 'Single Combo',
        quantity: 1,
        price: 3499,
      },
    ],
  },
];
