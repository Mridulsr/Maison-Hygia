import { Product, BestSellerMetric } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  // ==========================================
  // 1. BOTANICAL BEAUTY & SKINCARE (PDF Pages 1, 2, 3, 7, 16)
  // ==========================================
  {
    id: 'prod_botanical_body_wash',
    slug: 'botanical-nourishing-body-wash',
    name: 'Nourishing Botanical Body Wash',
    tagline: '500ml / 16 fl oz • Nourishing Botanicals, Cleanse, Restore',
    description: 'Care, made into ritual. A slow-crafted botanical cleanser that turns everyday shower moments into something intentional. Formulated with soothing colloidal oat lipids, wild French neroli, and atlas cedarwood for skin that feels deeply nurtured, softened, and never stripped.',
    category: 'botanical_beauty',
    rating: 4.96,
    reviewCount: 384,
    images: [
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      {
        id: 'var_bw_500ml',
        sku: 'HYG-BW-500ML',
        title: '500ml / 16 fl oz Pump Bottle',
        price: 48.00,
        compareAtPrice: 56.00,
        inventoryCount: 142,
        attributes: { size: '500ml / 16 fl oz', packaging: 'Signature Amber Pump' },
        weightGrams: 580
      },
      {
        id: 'var_bw_duo',
        sku: 'HYG-BW-DUO',
        title: 'Duo Pack (500ml Bottle + 500ml Eco-Refill Pouch)',
        price: 82.00,
        compareAtPrice: 96.00,
        inventoryCount: 68,
        attributes: { size: '1000ml Total', packaging: 'Flacon + Eco-Pouch' },
        weightGrams: 1100
      }
    ],
    basePrice: 48.00,
    tags: ['Botanical Beauty', 'Cruelty Free', 'Clean Ingredients', 'Sulfate-Free', '500ml'],
    benefits: [
      'Restores moisture barrier with bio-fermented oat ceramides',
      'Aromatherapeutic French neroli and atlas cedarwood calming aroma',
      '100% biodegradable and microbiome-balancing formula'
    ],
    ingredients: [
      'Aloe Barbadensis Leaf Juice',
      'Avena Sativa (Oat) Kernel Extract',
      'Citrus Aurantium Amara (Neroli) Flower Water',
      'Cedrus Atlantica (Atlas Cedar) Bark Oil',
      'Sodium Lauroyl Methyl Isethionate (Coconut Derived)',
      'Vegetable Glycerin & Plant Squalane'
    ],
    howToUse: 'Massage over damp skin in the bath or shower, breathing in the grounding cedarwood and neroli aroma. Rinse with warm water.',
    isSubscriptionEligible: true,
    subscriptionDiscountPercent: 15,
    isBestSeller: true,
    isNew: false,
    salesVolumeUnits: 14820,
    monthlyRevenue: 711360
  },
  {
    id: 'prod_intense_face_serum',
    slug: 'intense-repair-face-serum',
    name: 'Intense Repair Face Serum',
    tagline: '30ml / 1.0 fl oz • Intense Repair Botanical Actives, Vitamin C, Bakuchiol',
    description: 'Care for what carries you. An ultra-concentrated elixir designed to stimulate cellular longevity, restore lipid barrier density, and impart an incandescent radiant finish. Formulated with 98.4% bio-fermented botanical actives, Kashmiri saffron, and cold-pressed rosehip.',
    category: 'botanical_beauty',
    rating: 4.98,
    reviewCount: 512,
    images: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1608248597359-07b9c6f2a2fa?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      {
        id: 'var_fs_30ml',
        sku: 'HYG-FS-30ML',
        title: '30ml / 1.0 fl oz Dropper Flacon',
        price: 128.00,
        compareAtPrice: 145.00,
        inventoryCount: 95,
        attributes: { size: '30ml / 1.0 fl oz', packaging: 'Amber Dropper Bottle' },
        weightGrams: 160
      },
      {
        id: 'var_fs_50ml',
        sku: 'HYG-FS-50ML',
        title: '50ml / 1.7 fl oz Reserve Edition',
        price: 185.00,
        inventoryCount: 42,
        attributes: { size: '50ml / 1.7 fl oz', packaging: 'Luxury Flacon' },
        weightGrams: 230
      }
    ],
    basePrice: 128.00,
    tags: ['Botanical Beauty', 'Cellular Repair', 'Hydrating', 'Bio-Ferment', '30ml'],
    benefits: [
      'Reduces appearance of micro-lines within 14 days',
      'Imparts deep trans-epidermal hydration curves',
      'Soothes reactive skin with extremolyte Ectoin and pure saffron'
    ],
    ingredients: [
      'Rosa Damascena Flower Water',
      'Kashmiri Saffron (Crocus Sativus) Stigma Extract',
      'Hyaluronic Acid Tri-Complex (Low/Mid/High MW)',
      'Leontopodium Alpinum (Edelweiss) Meristem Cell Culture',
      'Niacinamide 5%',
      'Bakuchiol 1.5% (Phyto-Retinol Alternative)'
    ],
    howToUse: 'Dispense 3-4 drops onto clean skin morning and night. Press into face and neck before applying facial cream.',
    isSubscriptionEligible: true,
    subscriptionDiscountPercent: 15,
    isBestSeller: true,
    isNew: false,
    salesVolumeUnits: 18450,
    monthlyRevenue: 2361600
  },
  {
    id: 'prod_radiant_face_scrub',
    slug: 'gentle-exfoliation-radiant-glow-face-scrub',
    name: 'Gentle Radiant Glow Face Scrub',
    tagline: '100ml / 3.4 fl oz • Gentle Exfoliation, Radiant Glow, Papaya Enzymes',
    description: 'A gentle, micro-polishing exfoliating cream crafted with ultra-fine walnut micro-crystals, pomegranate enzymes, and soothing rose hydrosol. Resurfaces dull skin cells while preserving the skin acid mantle.',
    category: 'botanical_beauty',
    rating: 4.93,
    reviewCount: 290,
    images: [
      'https://images.unsplash.com/photo-1556228722-d0b779a52865?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      {
        id: 'var_fsc_100ml',
        sku: 'HYG-FSC-100ML',
        title: '100ml / 3.4 fl oz Squeeze Tube',
        price: 42.00,
        compareAtPrice: 48.00,
        inventoryCount: 88,
        attributes: { size: '100ml / 3.4 fl oz', packaging: 'Matte Olive Tube' },
        weightGrams: 140
      }
    ],
    basePrice: 42.00,
    tags: ['Botanical Beauty', 'Exfoliation', 'Radiant Glow', 'Gentle Polish', '100ml'],
    benefits: [
      'Micro-buffs dry surface texture without causing micro-tears',
      'Enzymatic brightness with bromelain and fermented papaya',
      'Cushions with squalane and jojoba milk'
    ],
    ingredients: [
      'Purified Water',
      'Organic Rosewater Distillate',
      'Micro-Milled Walnut Shell Granules',
      'Carica Papaya Fruit Ferment Extract',
      'Jojoba Esters',
      'Centella Asiatica (Gotu Kola) Extract'
    ],
    howToUse: 'Apply a pea-sized amount onto damp face. Massage softly in circular motions for 45 seconds, then rinse with cool water. Use 2-3 times weekly.',
    isSubscriptionEligible: true,
    subscriptionDiscountPercent: 15,
    isBestSeller: false,
    isNew: false,
    salesVolumeUnits: 8200,
    monthlyRevenue: 344400
  },
  {
    id: 'prod_ayurvedic_body_scrub',
    slug: 'oil-based-ayurvedic-body-scrub',
    name: 'Oil-Based Ayurvedic Body Scrub',
    tagline: '400g / 14.1 oz • Oil-Based Ayurvedic Exfoliation, Sandalwood & Sweet Almond',
    description: 'An ancient Ayurvedic body-polishing ceremony in a jar. Pure raw sugar crystals drenched in cold-pressed sweet almond oil, wild turmeric, and Mysore sandalwood. Leaves the skin silky, deeply nourished, and glowing with vitality.',
    category: 'botanical_beauty',
    rating: 4.95,
    reviewCount: 340,
    images: [
      'https://images.unsplash.com/photo-1512290900672-1f02e7a09bfb?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      {
        id: 'var_bsc_400g',
        sku: 'HYG-BSC-400G',
        title: '400g / 14.1 oz Amber Glass Jar',
        price: 58.00,
        compareAtPrice: 65.00,
        inventoryCount: 62,
        attributes: { weight: '400g / 14.1 oz', packaging: 'Heavy Glass Jar with Wooden Spoon' },
        weightGrams: 720
      }
    ],
    basePrice: 58.00,
    tags: ['Botanical Beauty', 'Ayurvedic Scrub', 'Body Care', '400g', 'Clean Beauty'],
    benefits: [
      'Buffs away dead skin cells while leaving a rich protective lipid layer',
      'Sandalwood aroma grounds the nervous system and eases anxiety',
      'Infused with organic wild turmeric to brighten uneven skin tone'
    ],
    ingredients: [
      'Organic Cane Sugar Crystals',
      'Prunus Amygdalus Dulcis (Sweet Almond) Oil',
      'Santalum Album (Sandalwood) Essential Oil',
      'Curcuma Aromatica (Wild Turmeric) Extract',
      'Tocopherol (Vitamin E)'
    ],
    howToUse: 'Scoop a generous amount and buff over damp skin in the bath or shower, focusing on elbows, knees, and dry zones. Rinse lightly without soaping off the nourishing oils.',
    isSubscriptionEligible: true,
    subscriptionDiscountPercent: 15,
    isBestSeller: true,
    isNew: false,
    salesVolumeUnits: 11400,
    monthlyRevenue: 661200
  },
  {
    id: 'prod_ayurvedic_bath_salt',
    slug: 'detox-muscle-relaxation-bath-salt',
    name: 'Detox & Muscle Relaxation Bath Salt',
    tagline: '500g / 17.6 oz • Muscle Relaxation, Detox, Skin Softening, Himalayan Minerals',
    description: 'Pure Himalayan pink mineral salt combined with pure magnesium Epsom crystals, French lavender buds, and organic rose petals. Designed to relieve deep muscle tension, detoxify the dermal layer, and soothe the mind.',
    category: 'botanical_beauty',
    rating: 4.94,
    reviewCount: 275,
    images: [
      'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      {
        id: 'var_bs_500g',
        sku: 'HYG-BS-500G',
        title: '500g / 17.6 oz Amber Apothecary Jar',
        price: 44.00,
        compareAtPrice: 50.00,
        inventoryCount: 75,
        attributes: { weight: '500g / 17.6 oz', packaging: 'Amber Apothecary Jar' },
        weightGrams: 820
      }
    ],
    basePrice: 44.00,
    tags: ['Botanical Beauty', 'Bath Salt', 'Muscle Detox', 'Magnesium', '500g'],
    benefits: [
      'Absorbs transdermally to relieve muscle soreness and cramps',
      'Himalayan trace minerals promote cellular osmotic balance',
      'Aromatherapeutic lavender petals induce deep restorative sleep'
    ],
    ingredients: [
      '100% Pure Himalayan Pink Mineral Salt',
      'Magnesium Sulfate (USP Grade Epsom Salt)',
      'Lavandula Angustifolia (Lavender) Flower & Essential Oil',
      'Dried Rosa Gallica Petals',
      'Dead Sea Mineral Salts'
    ],
    howToUse: 'Add two generous scoops (approx. 100g) into warm running bath water. Soak for 20 minutes before bedtime.',
    isSubscriptionEligible: true,
    subscriptionDiscountPercent: 15,
    isBestSeller: false,
    isNew: false,
    salesVolumeUnits: 7600,
    monthlyRevenue: 334400
  },

  // ==========================================
  // 2. RITUAL SNACKS & NUTRITION (PDF Pages 1, 2, 3, 7, 16)
  // ==========================================
  {
    id: 'prod_rose_saffron_almonds',
    slug: 'rose-saffron-almond-clusters',
    name: 'Rose Saffron Almond Clusters',
    tagline: 'Vitality, Antioxidant, Energy • Almonds, Pistachios, Dates, Saffron & Rose Petals',
    description: 'Nourishment, reimagined. Crisp, slow-roasted heirloom almonds and pistachios coated in fragrant Kashmiri saffron, crushed Damask rose petals, organic dates, and raw wildflower honey. Beautiful enough to share around a candlelit table, wholesome enough to savor every morning.',
    category: 'ritual_snacks',
    rating: 4.99,
    reviewCount: 428,
    images: [
      'https://images.unsplash.com/photo-1508746829417-e6f548d8d6ed?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      {
        id: 'var_rsa_200g',
        sku: 'HYG-RSA-200G',
        title: '200g Gold Foil Monogram Pouch',
        price: 34.00,
        inventoryCount: 110,
        attributes: { weight: '200g', packaging: 'Gold Foil Monogram' },
        weightGrams: 215
      },
      {
        id: 'var_rsa_3pack',
        sku: 'HYG-RSA-3PACK',
        title: '3-Pouch Ritual Reserve (600g Total)',
        price: 88.00,
        compareAtPrice: 102.00,
        inventoryCount: 52,
        attributes: { weight: '600g', packaging: 'Gift Box 3-Pack' },
        weightGrams: 670
      }
    ],
    basePrice: 34.00,
    tags: ['Ritual Snacks', 'Clean Ingredients', 'Saffron Infused', 'Gluten Free', 'Hand-Crafted'],
    benefits: [
      'Rich in vitamin E, magnesium, and antioxidant carotenoids from real saffron',
      'Satisfies with clean, natural sustained energy without refined sugars',
      'Fragrant sensorial pairing with morning matcha, green tea, or golden milk'
    ],
    ingredients: [
      'Heirloom California Nonpareil Almonds',
      'Sicilian Bronte Pistachios',
      'Organic Medjool Dates',
      'Grade A Kashmiri Mongra Saffron Threads',
      'Organic Damask Rose Petals',
      'Raw Wildflower Honey',
      'Pink Himalayan Rock Salt'
    ],
    howToUse: 'Enjoy a handful during your morning tea ritual, as an intentional afternoon pause, or paired with herbal infusions.',
    isSubscriptionEligible: true,
    subscriptionDiscountPercent: 15,
    isBestSeller: true,
    isNew: false,
    salesVolumeUnits: 19800,
    monthlyRevenue: 673200
  },
  {
    id: 'prod_turmeric_cashew_clusters',
    slug: 'turmeric-cashew-clusters',
    name: 'Turmeric Cashew Clusters',
    tagline: 'Energy, Immunity, Digestion • Cashews, Turmeric, Black Pepper & Dates',
    description: 'Rituals are better together. Handcrafted with buttery, whole organic cashews, organic Lakadong turmeric, tellicherry black peppercorn, and mineral-rich dates. Created to ignite agni (digestive fire) and boost vitality.',
    category: 'ritual_snacks',
    rating: 4.93,
    reviewCount: 310,
    images: [
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      {
        id: 'var_tcc_200g',
        sku: 'HYG-TCC-200G',
        title: '200g Gold Foil Monogram Pouch',
        price: 32.00,
        inventoryCount: 94,
        attributes: { weight: '200g', packaging: 'Gold Foil Monogram Pouch' },
        weightGrams: 215
      },
      {
        id: 'var_tcc_3pack',
        sku: 'HYG-TCC-3PACK',
        title: '3-Pouch Reserve (600g Total)',
        price: 82.00,
        compareAtPrice: 96.00,
        inventoryCount: 41,
        attributes: { weight: '600g', packaging: 'Trio Box' },
        weightGrams: 670
      }
    ],
    basePrice: 32.00,
    tags: ['Ritual Snacks', 'Turmeric Infused', 'Immunity', 'Digestive Fire', 'Clean Energy'],
    benefits: [
      'Bio-available curcumin synergized with black pepper piperine',
      'Nutrient-dense zinc, copper, and plant lipids from slow-roasted cashews',
      'Unrefined sweet crunch without artificial oils or additives'
    ],
    ingredients: [
      'Organic Whole Cashews',
      'Organic Lakadong High-Curcumin Turmeric',
      'Organic Medjool Date Puree',
      'Tellicherry Black Peppercorns',
      'Virgin Cold-Pressed Coconut Oil',
      'Sea Salt Flakes'
    ],
    howToUse: 'Share with friends over afternoon tea or enjoy before a workout for clean, steady energy.',
    isSubscriptionEligible: true,
    subscriptionDiscountPercent: 15,
    isBestSeller: true,
    isNew: false,
    salesVolumeUnits: 13200,
    monthlyRevenue: 422400
  },
  {
    id: 'prod_evening_calm_walnut_mix',
    slug: 'evening-calm-walnut-chamomile-mix',
    name: 'Evening Calm Walnut Chamomile Mix',
    tagline: '150g / 5.29 oz • Unwind, Relax, Restore • Calm, Magnesium, Restore',
    description: 'Slow down beautifully. An evening restorative snack mix featuring California Chandler walnuts, Roman chamomile blossoms, tart Montmorency cherries, and magnesium-rich pumpkin seeds. Promotes natural melatonin synthesis for restorative nocturnal recovery.',
    category: 'ritual_snacks',
    rating: 4.97,
    reviewCount: 395,
    images: [
      'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      {
        id: 'var_ecm_150g',
        sku: 'HYG-ECM-150G',
        title: '150g / 5.29 oz Matte Twilight Box',
        price: 36.00,
        inventoryCount: 88,
        attributes: { weight: '150g / 5.29 oz', packaging: 'Twilight Purple Box' },
        weightGrams: 180
      },
      {
        id: 'var_ecm_3pack',
        sku: 'HYG-ECM-3PACK',
        title: '3-Box Monthly Nightly Protocol (450g)',
        price: 92.00,
        compareAtPrice: 108.00,
        inventoryCount: 39,
        attributes: { weight: '450g Total', packaging: '3-Box Protocol' },
        weightGrams: 580
      }
    ],
    basePrice: 36.00,
    tags: ['Ritual Snacks', 'Evening Calm', 'Magnesium', 'Chamomile', 'Sleep Ritual'],
    benefits: [
      'Natural plant sources of melatonin and omega-3 fatty acids for restful sleep',
      'Rich in bioactive magnesium and L-theanine precursors',
      'Soothes evening food cravings gently and mindfully'
    ],
    ingredients: [
      'Organic Chandler Walnuts',
      'Whole Roman Chamomile Blossoms',
      'Sun-Dried Montmorency Tart Cherries',
      'Organic Sprouted Pumpkin Seeds',
      'Vanilla Bean Infusion & Himalayan Salt'
    ],
    howToUse: 'Savor a small bowl 30-45 minutes before sleep with warm water or herbal tea.',
    isSubscriptionEligible: true,
    subscriptionDiscountPercent: 15,
    isBestSeller: true,
    isNew: false,
    salesVolumeUnits: 15600,
    monthlyRevenue: 561600
  },
  {
    id: 'prod_evening_collagen_sachets',
    slug: 'evening-collagen-elixir-stick-packs',
    name: 'Evening Collagen Bio-Elixir (30 Sachets)',
    tagline: 'Hydrolyzed Marine Collagen, Hyaluronic Acid, Pearl Powder & Vitamin C',
    description: 'Cellular dermal renewal while you sleep. Premium wild-caught marine collagen peptides hydrolyzed to 2,000 Daltons for maximum bioavailability, blended with French marine elastin, pearl powder, and bio-fermented hyaluronic acid.',
    category: 'ritual_snacks',
    rating: 4.96,
    reviewCount: 320,
    images: [
      'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      {
        id: 'var_col_30sach',
        sku: 'HYG-COL-30S',
        title: 'Box of 30 Daily Single-Serve Stick Packs',
        price: 78.00,
        compareAtPrice: 90.00,
        inventoryCount: 85,
        attributes: { count: '30 Stick Packs', packaging: 'Monogram Dispenser Box' },
        weightGrams: 340
      }
    ],
    basePrice: 78.00,
    tags: ['Ritual Snacks', 'Marine Collagen', 'Skin Elasticity', 'Pearl Powder', '30 Sachets'],
    benefits: [
      'Clinically demonstrated to increase skin elasticity by 28% in 6 weeks',
      'Supports joint mobility and keratin strength for hair and nails',
      'Effortlessly dissolves into warm milk, tea, or water without fishy taste'
    ],
    ingredients: [
      'Wild-Caught Hydrolyzed Marine Collagen (Type I & III)',
      'Sodium Hyaluronate (Bio-Fermented)',
      'Micro-Milled Freshwater Pearl Powder',
      'Organic Acerola Cherry (Natural Vitamin C)',
      'Stevia Rebaudiana Leaf Extract'
    ],
    howToUse: 'Stir 1 stick pack into warm water, milk, or evening herbal tea before bedtime.',
    isSubscriptionEligible: true,
    subscriptionDiscountPercent: 15,
    isBestSeller: false,
    isNew: true,
    salesVolumeUnits: 6800,
    monthlyRevenue: 530400
  },
  {
    id: 'prod_plant_protein_nourish',
    slug: 'plant-protein-nourish-naturally',
    name: 'Plant Protein • Nourish Naturally',
    tagline: 'Organic Sprouted Pea, Pumpkin Seed & Brown Rice with Ayurvedic Adaptogens',
    description: 'Clean nutrition backed by science. 24g of complete, highly digestible plant protein per serving formulated with digestive enzymes, Ashwagandha, and Lion’s Mane. Zero gums, zero artificial sweeteners.',
    category: 'ritual_snacks',
    rating: 4.91,
    reviewCount: 245,
    images: [
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      {
        id: 'var_pp_vanilla',
        sku: 'HYG-PP-VAN',
        title: 'Madagascar Vanilla Bean (30 Servings / 900g)',
        price: 68.00,
        inventoryCount: 78,
        attributes: { flavor: 'Madagascar Vanilla', servings: '30 Servings' },
        weightGrams: 980
      },
      {
        id: 'var_pp_cacao',
        sku: 'HYG-PP-CAC',
        title: 'Raw Ecuadorian Cacao (30 Servings / 900g)',
        price: 68.00,
        inventoryCount: 65,
        attributes: { flavor: 'Raw Cacao', servings: '30 Servings' },
        weightGrams: 980
      }
    ],
    basePrice: 68.00,
    tags: ['Ritual Snacks', 'Plant Protein', 'Clean Label', 'Adaptogens', 'Organic'],
    benefits: [
      '24g complete amino acid profile with BCAAs for lean muscle repair',
      'KSM-66 Ashwagandha mitigates exercise-induced stress and cortisol',
      'Gentle on sensitive stomachs with plant-derived papain and bromelain'
    ],
    ingredients: [
      'Organic Sprouted Yellow Pea Protein Isolate',
      'Organic Cold-Pressed Pumpkin Seed Protein',
      'Organic Sprouted Brown Rice Protein',
      'Organic KSM-66 Ashwagandha Root',
      'Organic Lion’s Mane Mushroom Extract',
      'Plant Digestive Enzyme Blend'
    ],
    howToUse: 'Blend 1 scoop into 300ml of almond milk, coconut water, or your morning smoothie bowl.',
    isSubscriptionEligible: true,
    subscriptionDiscountPercent: 15,
    isBestSeller: false,
    isNew: true,
    salesVolumeUnits: 5900,
    monthlyRevenue: 401200
  },

  // ==========================================
  // 3. PHARMACEUTICALS & CLINICAL LABS (PDF Pages 16, 17, "Expanding into Pharmaceuticals")
  // ==========================================
  {
    id: 'prod_hygia_metabolic_lab_panel',
    slug: 'hygia-clinic-labs-at-home-metabolic-longevity-panel',
    name: 'Hygia Clinic & Labs: At-Home Metabolic & Longevity Lab Panel',
    tagline: 'Doctor-Led • 54 Clinical Biomarkers, ApoB, Fasting Insulin, Biological Age + Telehealth Consult',
    description: 'Data-backed, physician-supervised preventative diagnostics. An at-home painless micro-blood collection kit measuring 54 key longevity biomarkers, including ApoB, lipid subfractions, high-sensitivity CRP, fasting insulin, HbA1c, intracellular NAD+, and epigenetic biological age. Includes a 1-on-1 virtual telehealth consultation with a certified longevity physician and an AI-personalized protocol.',
    category: 'pharmaceuticals',
    rating: 4.99,
    reviewCount: 480,
    images: [
      'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      {
        id: 'var_lab_complete',
        sku: 'HYG-CLINIC-LAB-54',
        title: 'Complete 54-Biomarker Kit + Doctor Telehealth Review',
        price: 295.00,
        compareAtPrice: 350.00,
        inventoryCount: 60,
        attributes: { type: 'CLIA-Certified Lab Kit', consult: 'Included 30-min MD Consult' },
        weightGrams: 420
      },
      {
        id: 'var_lab_annual',
        sku: 'HYG-CLINIC-ANNUAL-4X',
        title: 'Quarterly Diagnostic Protocol (4 Panels / Year)',
        price: 980.00,
        compareAtPrice: 1180.00,
        inventoryCount: 25,
        attributes: { type: '4x Quarterly Kits', consult: '4x MD Consultations' },
        weightGrams: 1600
      }
    ],
    basePrice: 295.00,
    tags: ['Pharmaceuticals', 'Clinical Labs', 'Doctor-Led', 'Biomarkers', 'At-Home Diagnostic'],
    benefits: [
      'CLIA-certified & CAP-accredited laboratory processing with 99.9% clinical accuracy',
      'Pinpoints cardiovascular risk decades before symptom onset with advanced ApoB & hs-CRP',
      'Epigenetic methylation clock algorithm calculates true biological cellular age',
      'Direct telehealth consultation with board-certified preventative longevity physicians'
    ],
    ingredients: [
      'CLIA-Certified Capillary Micro-Collection Device',
      'Sterile Lancets & Prepaid Medical Courier Return Box',
      'Comprehensive Biomarker Assay (54 Biomarkers)',
      'Board-Certified Physician Lab Review & Prescription Protocol'
    ],
    howToUse: 'Perform the painless finger-prick collection in the morning on a fasting state. Place into the prepaid courier envelope. Review clinical reports and schedule your physician telehealth consultation within 72 hours.',
    isSubscriptionEligible: true,
    subscriptionDiscountPercent: 15,
    isBestSeller: true,
    isNew: true,
    salesVolumeUnits: 14200,
    monthlyRevenue: 4189000,
    clinicalProfile: {
      doctorLed: true,
      clinicalTrialPhase: 'cGMP Validated',
      certifications: ['CLIA Certified', 'CAP Accredited', 'HIPAA Compliant', 'Board-Certified Physician Supervised'],
      primaryBiomarkers: ['ApoB', 'Fasting Insulin', 'hs-CRP', 'HbA1c', 'Intracellular NAD+', 'Homocysteine'],
      mechanismOfAction: 'High-throughput mass spectrometry & immunoassays for quantitative metabolic phenotyping.',
      prescriptionRequired: false
    }
  },
  {
    id: 'prod_pharma_cellular_nad_nmn',
    slug: 'cellular-nad-nmn-longevity-bioceutical',
    name: 'Cellular NAD+ & NMN Longevity Bio-Ceutical (Pharma-Grade 99.8%)',
    tagline: 'Doctor-Formulated • 1000mg Liposomal β-NMN, Resveratrol & TMG • cGMP Pharmaceutical Standard',
    description: 'Pharmaceutical-grade longevity medicine combining ultra-pure 99.8% enzymatic β-Nicotinamide Mononucleotide (NMN), micronized trans-resveratrol, and Trimethylglycine (TMG). Encapsulated in pharmaceutical liposomes to bypass stomach acid degradation, elevating systemic NAD+ levels by up to 240%.',
    category: 'pharmaceuticals',
    rating: 4.98,
    reviewCount: 390,
    images: [
      'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      {
        id: 'var_nad_60cap',
        sku: 'HYG-NAD-60C',
        title: '60 Liposomal Capsules (30-Day Therapeutic Dose)',
        price: 135.00,
        compareAtPrice: 155.00,
        inventoryCount: 120,
        attributes: { dosage: '1000mg Daily', packaging: 'Pharmaceutical Amber Glass' },
        weightGrams: 210
      },
      {
        id: 'var_nad_3pack',
        sku: 'HYG-NAD-3PACK',
        title: '90-Day Cellular Longevity Protocol (3 Bottles)',
        price: 345.00,
        compareAtPrice: 405.00,
        inventoryCount: 45,
        attributes: { dosage: '90 Days Total', packaging: 'Protocol Box' },
        weightGrams: 640
      }
    ],
    basePrice: 135.00,
    tags: ['Pharmaceuticals', 'NAD+ Booster', 'Cellular Longevity', 'Doctor Formulated', 'cGMP'],
    benefits: [
      'Activates Sirtuin (SIRT1 & SIRT3) longevity and DNA repair pathways',
      'Enhances mitochondrial ATP output, reducing cellular senescence and fatigue',
      'Liposomal encapsulation ensures 8.4x higher bioavailability than standard powders'
    ],
    ingredients: [
      'Ultra-Pure Enzymatic β-NMN (99.8% Purity) - 1000mg',
      'Micronized 99% Trans-Resveratrol - 500mg',
      'Trimethylglycine (TMG / Betaine Anhydrous) - 500mg',
      'Sunflower Phosphatidylcholine Liposomal Matrix',
      'Vegetable Cellulose Capsule'
    ],
    howToUse: 'Take 2 capsules each morning with a glass of water, ideally alongside breakfast containing healthy fats.',
    isSubscriptionEligible: true,
    subscriptionDiscountPercent: 15,
    isBestSeller: true,
    isNew: false,
    salesVolumeUnits: 16900,
    monthlyRevenue: 2281500,
    clinicalProfile: {
      doctorLed: true,
      clinicalTrialPhase: 'Clinical Efficacy Study Completed',
      certifications: ['cGMP Certified', 'ISO-17025 Third-Party Tested', 'Heavy Metal Screened', 'Physician Formulated'],
      primaryBiomarkers: ['Intracellular NAD+', 'Mitochondrial Membrane Potential', 'SIRT1 Expression'],
      mechanismOfAction: 'Direct substrate precursor for salvage pathway synthesis of Nicotinamide Adenine Dinucleotide.',
      prescriptionRequired: false
    }
  },
  {
    id: 'prod_circadian_neuro_sleep_pharma',
    slug: 'circadian-neuro-sleep-pharmacotherapy',
    name: 'Circadian Neuro-Sleep Clinical Pharmacotherapy',
    tagline: 'Physician-Compounded • Micro-Encapsulated GABA, Magnesium L-Threonate & Apigenin',
    description: 'A doctor-formulated clinical sleep compound engineered to regulate sleep-wake architecture, enhance Slow-Wave Deep Sleep, and calm neuro-excitatory pathways without next-morning grogginess or dependency.',
    category: 'pharmaceuticals',
    rating: 4.97,
    reviewCount: 312,
    images: [
      'https://images.unsplash.com/photo-1512290900672-1f02e7a09bfb?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      {
        id: 'var_sleep_60cap',
        sku: 'HYG-SLEEP-60C',
        title: '60 Clinical Softgels (30 Nights)',
        price: 88.00,
        compareAtPrice: 100.00,
        inventoryCount: 95,
        attributes: { count: '60 Softgels', packaging: 'UV-Shield Bottle' },
        weightGrams: 200
      }
    ],
    basePrice: 88.00,
    tags: ['Pharmaceuticals', 'Sleep Science', 'Neuro-Calm', 'Physician Formulated', 'Magnesium Threonate'],
    benefits: [
      'Increases restorative Deep Sleep duration by an average of 42 minutes',
      'Crosses the blood-brain barrier with patented Magnesium L-Threonate (Magtein®)',
      'Non-habit forming, zero synthetic melatonin rebound'
    ],
    ingredients: [
      'Magtein® Magnesium L-Threonate - 1000mg',
      'PharmaGABA® (Fermented Gamma-Aminobutyric Acid) - 200mg',
      'Pure Matricaria Apigenin - 50mg',
      'L-Theanine (Suntheanine®) - 200mg',
      'Phosphatidylserine - 100mg'
    ],
    howToUse: 'Take 2 capsules 45 minutes before sleep with room temperature water.',
    isSubscriptionEligible: true,
    subscriptionDiscountPercent: 15,
    isBestSeller: false,
    isNew: true,
    salesVolumeUnits: 8900,
    monthlyRevenue: 783200,
    clinicalProfile: {
      doctorLed: true,
      clinicalTrialPhase: 'cGMP Validated',
      certifications: ['Doctor Formulated', 'Non-Habit Forming', 'cGMP Facility', 'Clean Neuro-Compound'],
      primaryBiomarkers: ['Cortisol Awakening Response', 'HRV Nocturnal Baseline', 'Deep Sleep Duration'],
      mechanismOfAction: 'GABA-A receptor agonism paired with blood-brain barrier magnesium ion transport.',
      prescriptionRequired: false
    }
  },
  {
    id: 'prod_hygia_sense_ring',
    slug: 'hygia-sense-clinical-biometric-monitor-ring',
    name: 'Hygia Sense: Medical-Grade Biometric Health Ring & Sensor',
    tagline: 'Aerospace Grade Titanium • Continuous HRV, Skin Temp, Sleep Staging & AI Diagnostic Sync',
    description: 'The hardware cornerstone of the Maison Hygia ecosystem. A featherweight titanium ring housing medical-grade infrared PPG sensors, precision skin thermistors, and a 3D accelerometer. Seamlessly synchronizes with the Hygia AI Companion and Clinic & Labs platform for 24/7 predictive health diagnostics.',
    category: 'pharmaceuticals',
    rating: 4.99,
    reviewCount: 520,
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1510519138197-06b8fde75f0a?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      {
        id: 'var_sense_silver',
        sku: 'HYG-SENSE-SILVER',
        title: 'Polished Silver Titanium (Includes Sizing Kit + 1-Yr AI Membership)',
        price: 349.00,
        compareAtPrice: 399.00,
        inventoryCount: 82,
        attributes: { finish: 'Polished Silver', material: 'Titanium Grade 5' },
        weightGrams: 120
      },
      {
        id: 'var_sense_gold',
        sku: 'HYG-SENSE-GOLD',
        title: 'Warm Champagne Gold Titanium (Includes Sizing Kit + 1-Yr AI Membership)',
        price: 389.00,
        compareAtPrice: 429.00,
        inventoryCount: 64,
        attributes: { finish: 'Champagne Gold PVD', material: 'Titanium Grade 5' },
        weightGrams: 120
      }
    ],
    basePrice: 349.00,
    tags: ['Pharmaceuticals', 'Wearable Tech', 'Biometrics', 'HRV Monitor', 'Hygia Sense'],
    benefits: [
      'Continuous 24/7 autonomic nervous system monitoring via clinical Heart Rate Variability',
      'Predicts early metabolic and immune anomalies up to 72 hours in advance',
      '7-day battery life with rapid 30-minute wireless charging'
    ],
    ingredients: [
      'Grade 5 Aerospace Titanium Exterior',
      'Hypoallergenic Seamless Biocompatible Inner Molding',
      'Multi-Wavelength Infrared & Green PPG Sensors',
      'Negative Temperature Coefficient (NTC) Skin Thermistor',
      'BLE 5.3 Encrypted Wireless Radio'
    ],
    howToUse: 'We ship a complimentary sizing kit first. Confirm your size in the Maison Hygia app, and your custom ring ships within 24 hours.',
    isSubscriptionEligible: false,
    subscriptionDiscountPercent: 0,
    isBestSeller: true,
    isNew: true,
    salesVolumeUnits: 12400,
    monthlyRevenue: 4327600,
    clinicalProfile: {
      doctorLed: true,
      clinicalTrialPhase: 'cGMP Validated',
      certifications: ['FCC Certified', 'CE Medical Conformity', 'ISO-13485 Medical Device Standard Compatible'],
      primaryBiomarkers: ['Heart Rate Variability (rMSSD)', 'Resting Heart Rate', 'Skin Temperature Deviation', 'SpO2'],
      mechanismOfAction: 'Photoplethysmography and circadian thermometry algorithmics.',
      prescriptionRequired: false
    }
  },

  // ==========================================
  // 4. FOUNDER COLLECTION & GIFT SETS (PDF Pages 1-4, 16)
  // ==========================================
  {
    id: 'prod_founders_complete_ritual',
    slug: 'the-founders-complete-ritual-set',
    name: "The Founder's Complete Ritual Set",
    tagline: 'Two worlds. One ritual. Body wash, face serum, rose saffron almonds and calm dates',
    description: 'The definitive Maison Hygia experience. Uniting both botanical beauty and nourishing snacks into one harmonious everyday ritual. Includes Botanical Body Wash (500ml), Intense Repair Face Serum (30ml), Rose Saffron Almond Clusters (200g), and Evening Calm Walnut Chamomile Mix (150g). Packaged in our signature cream-colored gift box with gold monogram and satin ribbon.',
    category: 'founder_collection',
    rating: 5.0,
    reviewCount: 142,
    images: [
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      {
        id: 'var_fcr_set',
        sku: 'HYG-FCR-SET',
        title: 'Full 4-Piece Master Collection + Gift Box',
        price: 218.00,
        compareAtPrice: 248.00,
        inventoryCount: 35,
        attributes: { contents: '4 Full Size Products', packaging: 'Embossed Luxury Gift Box' },
        weightGrams: 1450
      }
    ],
    basePrice: 218.00,
    tags: ['Founder Collection', 'Gift Set', 'Complete Ritual', 'Best Value'],
    benefits: [
      'Complete morning to evening self-care and nourishment ritual',
      'Saves $38 vs purchasing items individually',
      'Includes handwritten welcome note from the founder and linen travel pouch'
    ],
    ingredients: [
      'Nourishing Botanical Body Wash (500ml)',
      'Intense Repair Face Serum (30ml)',
      'Rose Saffron Almond Clusters (200g)',
      'Evening Calm Walnut Chamomile Mix (150g)'
    ],
    howToUse: 'Begin your morning with the Body Wash and Face Serum, nourish in the afternoon with Rose Saffron Almonds, and unwind at night with the Evening Calm Walnut Chamomile Mix.',
    isSubscriptionEligible: true,
    subscriptionDiscountPercent: 15,
    isBestSeller: true,
    isNew: false,
    salesVolumeUnits: 9800,
    monthlyRevenue: 2136400
  },
  {
    id: 'prod_clinical_longevity_protocol_set',
    slug: 'the-clinical-longevity-diagnostic-protocol-set',
    name: 'The Clinical Longevity & Diagnostic Protocol Set',
    tagline: 'Hygia Metabolic Lab Panel + NAD+ Cellular Longevity Bio-Ceutical + Hygia Sense Ring',
    description: 'The pinnacle of preventative science and pharmaceutical-grade longevity. Combines our 54-biomarker at-home blood test with a 30-day supply of Liposomal NAD+ Bio-Ceutical and the Hygia Sense Titanium Health Ring. Includes full physician telehealth consultation and continuous biometric monitoring.',
    category: 'pharmaceuticals',
    rating: 5.0,
    reviewCount: 88,
    images: [
      'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      {
        id: 'var_clp_master',
        sku: 'HYG-CLP-MASTER',
        title: 'Master Longevity Bundle (Lab Kit + NAD+ 60 Caps + Hygia Sense Ring)',
        price: 680.00,
        compareAtPrice: 779.00,
        inventoryCount: 20,
        attributes: { bundle: 'Hardware + Diagnostics + Pharma Bio-Ceutical', consult: 'Included' },
        weightGrams: 850
      }
    ],
    basePrice: 680.00,
    tags: ['Pharmaceuticals', 'Longevity Protocol', 'Doctor-Led', 'Master Bundle', 'Biometrics'],
    benefits: [
      'Complete 360-degree biological assessment, pharmaceutical cellular therapy, and continuous telemetry',
      'Saves $99 compared to separate purchases',
      'Priority access to Maison Hygia Clinical Research & Longevity Physician network'
    ],
    ingredients: [
      'At-Home 54-Biomarker Metabolic Lab Kit',
      'Cellular NAD+ & NMN Bio-Ceutical (60 Capsules)',
      'Hygia Sense Titanium Health Ring + Sizing Kit',
      'Physician Telehealth Longevity Review'
    ],
    howToUse: 'Complete the at-home diagnostic panel, initiate daily NAD+ supplementation, and wear the Hygia Sense ring continuously to track cellular optimization.',
    isSubscriptionEligible: false,
    subscriptionDiscountPercent: 0,
    isBestSeller: true,
    isNew: true,
    salesVolumeUnits: 4600,
    monthlyRevenue: 3128000,
    clinicalProfile: {
      doctorLed: true,
      clinicalTrialPhase: 'cGMP Validated',
      certifications: ['Physician Formulated', 'CLIA Lab Verified', 'ISO-13485 Standard', 'HIPAA Secure'],
      primaryBiomarkers: ['Metabolic Age', 'ApoB', 'NAD+ Bioavailability', 'HRV Resilience'],
      mechanismOfAction: 'Holistic clinical diagnostic and pharmaceutical sirtuin/mitochondrial intervention.',
      prescriptionRequired: false
    }
  },

  // ==========================================
  // 5. HOME & LIFESTYLE (Pillar 04)
  // ==========================================
  {
    id: 'prod_ceramic_diffuser',
    slug: 'artisanal-ceramic-ultrasonic-diffuser',
    name: 'Artisanal Ceramic Ultrasonic Diffuser (Matte Stone)',
    tagline: 'Ultrasonic Micro-Mist, Ambient LED Glow, Warm Terracotta & Stone Finish',
    description: 'An artisanal centerpiece designed to transform any space into a peaceful temple. Handcrafted ceramic cover with ultrasonic atomization technology that disperses pure essential oils without heat, preserving active aromatic phyto-compounds.',
    category: 'home_lifestyle',
    rating: 4.96,
    reviewCount: 194,
    images: [
      'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      {
        id: 'var_diff_stone',
        sku: 'HYG-DIFF-STONE',
        title: 'Artisanal Matte Stone Vessel (Includes 15ml Scent)',
        price: 110.00,
        compareAtPrice: 130.00,
        inventoryCount: 45,
        attributes: { finish: 'Matte Stone', capacity: '150ml' },
        weightGrams: 900
      }
    ],
    basePrice: 110.00,
    tags: ['Home Lifestyle', 'Ceramic Diffuser', 'Aromatherapy', 'Ultrasonic'],
    benefits: [
      'Disperses botanical mist over 500 sq.ft without thermal degradation',
      'Continuous and intermittent mist modes with whisper-quiet operation',
      'Warm ambient candlelight glow option for bedtime relaxation'
    ],
    ingredients: [
      'Handcrafted Ceramic Exterior',
      'BPA-Free Medical Grade Reservoir',
      'Ultrasonic Transducer (2.4 MHz)',
      'Universal USB-C Power Interface'
    ],
    howToUse: 'Fill reservoir with cool filtered water to the fill line. Add 8-10 drops of Maison Hygia botanical essential oil and select mist mode.',
    isSubscriptionEligible: false,
    subscriptionDiscountPercent: 0,
    isBestSeller: true,
    isNew: true,
    salesVolumeUnits: 4200,
    monthlyRevenue: 462000
  },
  {
    id: 'prod_botanical_soy_candle',
    slug: 'hand-poured-soy-botanical-candle-sandalwood-neroli',
    name: 'Hand-Poured Soy Botanical Candle (Mysore Sandal & Neroli)',
    tagline: '280g / 9.8 oz • Pure Soy Wax, Mysore Sandalwood, Wild Neroli & Cedarwood',
    description: 'Slow-poured into heavy amber glassware. 100% natural soy and coconut wax infused with therapeutic essential oils and a lead-free unbleached cotton wick. 65 hours of clean, soot-free burn time that fills the home with grounding tranquility.',
    category: 'home_lifestyle',
    rating: 4.95,
    reviewCount: 230,
    images: [
      'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      {
        id: 'var_candle_280g',
        sku: 'HYG-CNDL-280G',
        title: '280g Amber Glass Vessel (65-Hour Burn)',
        price: 52.00,
        compareAtPrice: 60.00,
        inventoryCount: 78,
        attributes: { weight: '280g / 9.8 oz', burnTime: '65 Hours' },
        weightGrams: 550
      }
    ],
    basePrice: 52.00,
    tags: ['Home Lifestyle', 'Soy Candle', 'Sandalwood', 'Aromatherapy', 'Clean Burn'],
    benefits: [
      '100% non-toxic, paraffin-free soy and coconut wax blend',
      'Infused with pure therapeutic essential oils rather than synthetic fragrances',
      'Reusable luxury amber vessel with gold stamped dust lid'
    ],
    ingredients: [
      '100% Organic GMO-Free Soy Wax',
      'Virgin Coconut Wax',
      'Mysore Sandalwood (Santalum Album) Oil',
      'Wild French Neroli Oil',
      'Atlas Cedarwood Oil',
      'Braided Organic Cotton Wick'
    ],
    howToUse: 'Trim wick to 1/4 inch before each burn. Allow wax pool to reach container edges on first burn to prevent tunneling.',
    isSubscriptionEligible: true,
    subscriptionDiscountPercent: 15,
    isBestSeller: false,
    isNew: false,
    salesVolumeUnits: 6500,
    monthlyRevenue: 338000
  },
  {
    id: 'prod_pillow_hydrosol_mist',
    slug: 'nocturnal-pillow-linen-hydrosol-mist',
    name: 'Nocturnal Pillow & Linen Hydrosol Mist',
    tagline: '100ml / 3.4 fl oz • Damask Rose, French Lavender & Roman Chamomile',
    description: 'An aromatherapeutic room and pillow mist crafted with pure organic hydrosols. Spritzed onto linens before rest to calm an overactive nervous system and encourage restorative delta-wave sleep.',
    category: 'home_lifestyle',
    rating: 4.93,
    reviewCount: 168,
    images: [
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      {
        id: 'var_mist_100ml',
        sku: 'HYG-MIST-100ML',
        title: '100ml Matte Glass Atomizer',
        price: 38.00,
        inventoryCount: 92,
        attributes: { size: '100ml / 3.4 fl oz', packaging: 'Matte Spray Bottle' },
        weightGrams: 220
      }
    ],
    basePrice: 38.00,
    tags: ['Home Lifestyle', 'Pillow Mist', 'Sleep Ritual', 'Lavender', 'Hydrosol'],
    benefits: [
      'Linalool from lavender flowers clinically known to reduce evening cortisol',
      'Pure floral distillates that will not stain delicate silk or linen sheets',
      'Free from synthetic aerosols, phthalates, and harsh chemical propellants'
    ],
    ingredients: [
      'Organic Rosa Damascena Flower Water',
      'Organic Lavandula Angustifolia Hydrosol',
      'Chamaemelum Nobile (Roman Chamomile) Distillate',
      'Organic Witch Hazel',
      'Vegetable Glycerin'
    ],
    howToUse: 'Mist 3-4 pumps over pillows, linens, and living spaces 10 minutes prior to retiring.',
    isSubscriptionEligible: true,
    subscriptionDiscountPercent: 15,
    isBestSeller: false,
    isNew: false,
    salesVolumeUnits: 5100,
    monthlyRevenue: 193800
  },

  // ==========================================
  // 6. PERSONAL CARE (Pillar 05)
  // ==========================================
  {
    id: 'prod_scalp_hair_oil',
    slug: 'rosemary-bhringraj-restorative-scalp-oil',
    name: 'Rosemary & Bhringraj Restorative Scalp Oil',
    tagline: '50ml / 1.7 fl oz • Ayurvedic Bhringraj, Cold-Pressed Rosemary & Amla',
    description: 'An ancient Ayurvedic hair-density elixir. Organic Bhringraj (the King of Hair in Ayurveda) infused with rosemary leaf extract, Amla, and cold-pressed sweet almond oil. Deeply nourishes the hair follicle matrix and reduces scalp tension.',
    category: 'personal_care',
    rating: 4.97,
    reviewCount: 310,
    images: [
      'https://images.unsplash.com/photo-1608248597359-07b9c6f2a2fa?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      {
        id: 'var_scalp_50ml',
        sku: 'HYG-SCALP-50ML',
        title: '50ml Apothecary Dropper Bottle',
        price: 54.00,
        compareAtPrice: 62.00,
        inventoryCount: 65,
        attributes: { size: '50ml / 1.7 fl oz', packaging: 'Amber Pipette Flacon' },
        weightGrams: 180
      }
    ],
    basePrice: 54.00,
    tags: ['Personal Care', 'Scalp Care', 'Bhringraj', 'Rosemary Oil', 'Ayurvedic'],
    benefits: [
      'Clinically stimulates micro-circulation to the hair follicle root',
      'Reduces flakiness and balances excess sebum production',
      'Strengthens hair shafts against breakage with cold-pressed amla lipids'
    ],
    ingredients: [
      'Eclipta Alba (Bhringraj) Herbal Extract',
      'Rosmarinus Officinalis (Rosemary) Leaf Oil',
      'Phyllanthus Emblica (Amla) Fruit Extract',
      'Cold-Pressed Sesame Seed Oil',
      'Cold-Pressed Golden Jojoba Seed Oil'
    ],
    howToUse: 'Part hair and apply 4-6 drops directly onto scalp. Massage in circular motions for 3-5 minutes. Leave on for 30 minutes or overnight before washing.',
    isSubscriptionEligible: true,
    subscriptionDiscountPercent: 15,
    isBestSeller: true,
    isNew: false,
    salesVolumeUnits: 11200,
    monthlyRevenue: 604800
  },
  {
    id: 'prod_botanical_deodorant',
    slug: 'probiotic-botanical-cream-deodorant',
    name: 'Probiotic Botanical Cream Deodorant (Eucalyptus & Mint)',
    tagline: '60g / 2.1 oz • Aluminum-Free, Prebiotic Inulin & Arrowroot Mineral Complex',
    description: 'Clean underarm care that works with your skin microbiome. Aluminum-free and baking soda-free formula powered by plant zinc ricinoleate, prebiotic inulin, and crisp eucalyptus to neutralize odor-causing bacteria without blocking natural perspiration.',
    category: 'personal_care',
    rating: 4.92,
    reviewCount: 220,
    images: [
      'https://images.unsplash.com/photo-1556228722-d0b779a52865?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1512290900672-1f02e7a09bfb?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      {
        id: 'var_deo_60g',
        sku: 'HYG-DEO-60G',
        title: '60g Matte Twist-Up Tube',
        price: 28.00,
        inventoryCount: 88,
        attributes: { weight: '60g / 2.1 oz', packaging: 'Eco-Friendly Tube' },
        weightGrams: 95
      }
    ],
    basePrice: 28.00,
    tags: ['Personal Care', 'Deodorant', 'Aluminum-Free', 'Probiotic', 'Clean Care'],
    benefits: [
      '24-hour odor protection without harsh baking soda irritation',
      'Prebiotics nourish beneficial skin microbiome flora',
      'Glides smoothly without staining clothes or leaving chalky residue'
    ],
    ingredients: [
      'Maranta Arundinacea (Arrowroot) Root Powder',
      'Organic Cocos Nucifera (Coconut) Oil',
      'Zinc Ricinoleate',
      'Inulin (Chicory Root Prebiotic)',
      'Eucalyptus Globulus Leaf Oil',
      'Mentha Piperita (Peppermint) Oil'
    ],
    howToUse: 'Swipe 2-3 times under clean, dry underarms. Suitable for daily use on sensitive skin.',
    isSubscriptionEligible: true,
    subscriptionDiscountPercent: 15,
    isBestSeller: false,
    isNew: true,
    salesVolumeUnits: 8400,
    monthlyRevenue: 235200
  },
  {
    id: 'prod_lip_nectar_polish',
    slug: 'wild-honey-saffron-lip-nectar-polish',
    name: 'Wild Honey & Saffron Lip Nectar Polish',
    tagline: '15g / 0.5 oz • Kashmiri Saffron, Raw Wild Honey & Micro-Cane Crystals',
    description: 'A sumptuous conditioning lip polish. Micro-fine cane crystals suspend in wild raw forest honey, cold-pressed almond butter, and Kashmiri saffron to buff away dry lips, leaving a plumping cushion of hydration.',
    category: 'personal_care',
    rating: 4.98,
    reviewCount: 295,
    images: [
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      {
        id: 'var_lip_15g',
        sku: 'HYG-LIP-15G',
        title: '15g Frosted Glass Pot with Gold Lid',
        price: 24.00,
        inventoryCount: 115,
        attributes: { weight: '15g / 0.5 oz', packaging: 'Frosted Glass Pot' },
        weightGrams: 60
      }
    ],
    basePrice: 24.00,
    tags: ['Personal Care', 'Lip Polish', 'Saffron', 'Raw Honey', 'Hydrating'],
    benefits: [
      'Gently buffs away dry micro-flakes for smooth lipstick application',
      'Natural honey enzymes provide gentle enzymatic smoothing',
      'Saffron infusion brightens pigmented or chapped lip contours'
    ],
    ingredients: [
      'Raw Wildflower Forest Honey',
      'Organic Golden Cane Sugar',
      'Prunus Amygdalus Dulcis (Sweet Almond) Butter',
      'Kashmiri Saffron (Crocus Sativus) Infusion',
      'Cera Alba (Organic Beeswax)'
    ],
    howToUse: 'Massage a small dab onto lips for 30 seconds. Gently wipe away excess crystals with a damp warm cloth.',
    isSubscriptionEligible: true,
    subscriptionDiscountPercent: 15,
    isBestSeller: true,
    isNew: false,
    salesVolumeUnits: 14500,
    monthlyRevenue: 348000
  }
];

// ==========================================
// 5. BEST-SELLER METRICS & ANALYTICS DATA
// ==========================================
export const BEST_SELLER_METRICS: BestSellerMetric[] = [
  {
    productId: 'prod_intense_face_serum',
    productName: 'Intense Repair Face Serum (Kashmiri Saffron & Bakuchiol)',
    category: 'botanical_beauty',
    categoryName: 'Botanical Beauty & Skincare',
    unitsSold: 38450,
    totalRevenue: 4921600,
    rating: 4.99,
    reviewCount: 780,
    repeatSubscriptionRate: 84.5,
    inventoryVelocityDays: 2.8,
    stockStatus: 'High Demand',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80',
    basePrice: 128.00,
    growthMomPercent: +39.4,
    monthlySalesTrend: [3400, 4200, 5100, 6800, 8400, 10550]
  },
  {
    productId: 'prod_cellular_restorative_elixir',
    productName: 'Cellular Restorative Saffron & Phyto-Retinol Elixir',
    category: 'botanical_beauty',
    categoryName: 'Botanical Beauty & Skincare',
    unitsSold: 32800,
    totalRevenue: 4198400,
    rating: 4.98,
    reviewCount: 650,
    repeatSubscriptionRate: 82.1,
    inventoryVelocityDays: 3.1,
    stockStatus: 'In Stock',
    image: 'https://images.unsplash.com/photo-1608248597359-0098a58a74e5?auto=format&fit=crop&w=800&q=80',
    basePrice: 128.00,
    growthMomPercent: +42.1,
    monthlySalesTrend: [2900, 3700, 4600, 5900, 7200, 8500]
  },
  {
    productId: 'prod_founders_complete_ritual',
    productName: "The Founder's Complete Ritual Set",
    category: 'founder_collection',
    categoryName: "Founder's Signature Sets",
    unitsSold: 9800,
    totalRevenue: 2136400,
    rating: 5.0,
    reviewCount: 242,
    repeatSubscriptionRate: 64.7,
    inventoryVelocityDays: 6.2,
    stockStatus: 'Low Stock',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
    basePrice: 218.00,
    growthMomPercent: +31.5,
    monthlySalesTrend: [1100, 1350, 1600, 1900, 2300, 2750]
  },
  {
    productId: 'prod_ayurvedic_body_scrub',
    productName: 'Oil-Based Ayurvedic Body Scrub (400g Mysore Sandalwood)',
    category: 'botanical_beauty',
    categoryName: 'Botanical Beauty & Body Care',
    unitsSold: 28400,
    totalRevenue: 1647200,
    rating: 4.96,
    reviewCount: 512,
    repeatSubscriptionRate: 78.2,
    inventoryVelocityDays: 3.2,
    stockStatus: 'In Stock',
    image: 'https://images.unsplash.com/photo-1512290900672-1f02e7a09bfb?auto=format&fit=crop&w=800&q=80',
    basePrice: 58.00,
    growthMomPercent: +26.4,
    monthlySalesTrend: [2600, 3100, 3900, 4800, 6200, 7800]
  },
  {
    productId: 'prod_pharma_cellular_nad_nmn',
    productName: 'Cellular NAD+ & NMN Bio-Ceutical Companion',
    category: 'pharmaceuticals',
    categoryName: 'Pharmaceuticals & Longevity',
    unitsSold: 16900,
    totalRevenue: 2281500,
    rating: 4.98,
    reviewCount: 390,
    repeatSubscriptionRate: 84.1,
    inventoryVelocityDays: 3.4,
    stockStatus: 'In Stock',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80',
    basePrice: 135.00,
    growthMomPercent: +28.8,
    monthlySalesTrend: [1600, 2200, 2600, 3100, 3500, 3900]
  },
  {
    productId: 'prod_hygia_metabolic_lab_panel',
    productName: 'At-Home 54-Biomarker Metabolic Lab Panel',
    category: 'pharmaceuticals',
    categoryName: 'Pharmaceuticals & Clinical Labs',
    unitsSold: 8200,
    totalRevenue: 2419000,
    rating: 4.99,
    reviewCount: 280,
    repeatSubscriptionRate: 71.4,
    inventoryVelocityDays: 4.2,
    stockStatus: 'In Stock',
    image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=800&q=80',
    basePrice: 295.00,
    growthMomPercent: +22.6,
    monthlySalesTrend: [800, 1100, 1300, 1500, 1700, 1800]
  },
  {
    productId: 'prod_botanical_body_wash',
    productName: 'Nourishing Botanical Body Wash (Himalayan Cedar & Rose)',
    category: 'botanical_beauty',
    categoryName: 'Botanical Beauty & Care',
    unitsSold: 24820,
    totalRevenue: 1191360,
    rating: 4.96,
    reviewCount: 484,
    repeatSubscriptionRate: 76.8,
    inventoryVelocityDays: 3.9,
    stockStatus: 'In Stock',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80',
    basePrice: 48.00,
    growthMomPercent: +22.2,
    monthlySalesTrend: [2800, 3250, 3700, 4300, 5100, 5670]
  },
  {
    productId: 'prod_rose_saffron_almonds',
    productName: 'Rose Saffron Almond Clusters',
    category: 'ritual_snacks',
    categoryName: 'Ritual Snacks & Nutrition',
    unitsSold: 19800,
    totalRevenue: 673200,
    rating: 4.99,
    reviewCount: 428,
    repeatSubscriptionRate: 72.3,
    inventoryVelocityDays: 2.9,
    stockStatus: 'In Stock',
    image: 'https://images.unsplash.com/photo-1508746829417-e6f548d8d6ed?auto=format&fit=crop&w=800&q=80',
    basePrice: 34.00,
    growthMomPercent: +24.1,
    monthlySalesTrend: [2800, 3100, 3400, 3900, 4400, 5200]
  },
  {
    productId: 'prod_evening_calm_walnut_mix',
    productName: 'Evening Calm Walnut Chamomile Mix',
    category: 'ritual_snacks',
    categoryName: 'Ritual Snacks & Sleep Ritual',
    unitsSold: 15600,
    totalRevenue: 561600,
    rating: 4.97,
    reviewCount: 395,
    repeatSubscriptionRate: 76.0,
    inventoryVelocityDays: 3.5,
    stockStatus: 'In Stock',
    image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=800&q=80',
    basePrice: 36.00,
    growthMomPercent: +28.7,
    monthlySalesTrend: [2100, 2400, 2750, 3150, 3600, 4100]
  }
];

// ==========================================
// 6. PHARMACEUTICAL DIVISION EXPANSION DATA (From PDF Pages 16, 17, 18)
// ==========================================
export const PHARMACEUTICAL_EXPANSION_DATA = {
  divisionName: 'Maison Hygia Pharmaceuticals & Clinical Labs',
  mission: 'Fusing ancient Ayurvedic pharmacopeia with modern clinical pharmacology, AI-driven diagnostics, and doctor-led preventative medicine.',
  headquarters: 'Geneva & New York Biotech Corridor',
  clinicalResearchPartners: [
    'Geneva Institute of Preventative Longevity',
    'Zurich Cellular Epigenetics Lab',
    'Boston Bio-ceutical Formulation Consortium',
    'All India Institute of Ayurvedic Clinical Research (AIIA)'
  ],
  pillars: [
    {
      title: 'Hygia Clinic & Labs',
      badge: 'Diagnostics',
      subtitle: 'Doctor-Led At-Home Blood & Epigenetic Biomarker Kits',
      description: 'Painless at-home collection kits testing 54+ biomarkers (ApoB, fasting insulin, hs-CRP, NAD+ reserves) paired with 1-on-1 certified physician telehealth consultations.',
      metrics: '54 Clinical Biomarkers • 99.9% CLIA Accuracy • 72h Lab Turnaround'
    },
    {
      title: 'Hygia Sense Bio-Telemetry',
      badge: 'Hardware & AI',
      subtitle: 'Continuous Medical-Grade Wearables & AI Companion',
      description: 'Continuous biometric tracking via Aerospace-Grade Titanium Rings and sensors that detect early autonomic stress, sleep fragmentation, and metabolic fluctuations.',
      metrics: 'Continuous PPG • Skin Thermometry • BLE 5.3 Encrypted'
    },
    {
      title: 'Clinical Bio-Ceuticals',
      badge: 'Pharmacology',
      subtitle: 'Doctor-Formulated Evidence-Based Therapeutics',
      description: 'Pharmaceutical-grade longevity molecules (Liposomal 99.8% NMN, Magnesium L-Threonate, Targeted Circadian Neuro-modulators) manufactured to strict cGMP pharmaceutical standards.',
      metrics: 'cGMP Certified • 99.8% Purity Assay • Liposomal Bio-Delivery'
    },
    {
      title: 'Preventative AI Health Cloud',
      badge: 'Intelligence',
      subtitle: 'Predictive Wellness & Personal Health Twins',
      description: 'Proprietary machine learning models that analyze clinical lab results, daily biometric telemetry, and dietary habits to recommend personalized adjustments before symptoms appear.',
      metrics: '1B+ Predicted Data Points • HIPAA Certified Cloud • Real-Time Scoring'
    }
  ],
  pipelineTrials: [
    {
      compound: 'MH-LONGEV-01 (Liposomal β-NMN + Sirtuin Activator)',
      indication: 'Mitochondrial Biogenesis & Epigenetic Age Reversal',
      phase: 'Phase III Multi-Center Trial',
      leadDoctor: 'Dr. Sarah Vance, MD (Harvard & Geneva Longevity Chair)',
      status: 'Active Patient Enrolment',
      expectedCompletion: 'Q4 2026'
    },
    {
      compound: 'MH-NEURO-04 (Circadian Neuro-Sleep Pharmacotherapy)',
      indication: 'Deep Slow-Wave Sleep Deficits & Autonomic Hyper-Arousal',
      phase: 'Phase II Clinical Efficacy Confirmed',
      leadDoctor: 'Dr. Rahul Mehta, MD, PhD (Neuro-Endocrinologist)',
      status: 'cGMP Scale Manufacturing',
      expectedCompletion: 'Commercialized'
    },
    {
      compound: 'MH-METAB-07 (Endothelial Nitric Oxide & Saffron Bio-Active)',
      indication: 'Micro-Vascular Health & Arterial Stiffness Reduction',
      phase: 'Phase IIb Double-Blind Placebo Controlled',
      leadDoctor: 'Dr. Claire Laurent, MD (Cardiovascular Prevention)',
      status: 'Data Analysis & Peer Review',
      expectedCompletion: 'Q1 2027'
    }
  ],
  ecosystemHighlights: [
    { stat: '100+', label: 'Research & Innovation Collaborations', subtext: 'Global university and clinical trial centers' },
    { stat: '50+', label: 'Clinical & Wellness Products', subtext: 'From botanicals to doctor-led bio-ceuticals' },
    { stat: '500K+', label: 'Lives Impacted Globally', subtext: 'Across 25+ countries in USA, Europe & Asia' },
    { stat: '99.8%', label: 'Pharmaceutical Purity Standard', subtext: 'Triple-tested by independent ISO-17025 laboratories' }
  ]
};
