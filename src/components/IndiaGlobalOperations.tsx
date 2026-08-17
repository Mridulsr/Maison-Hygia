import React, { useState } from 'react';
import { 
  Building2, 
  MapPin, 
  Globe2, 
  ShieldCheck, 
  Activity, 
  TrendingUp, 
  Layers, 
  Cpu, 
  Trees, 
  FlaskConical, 
  Truck, 
  Clock, 
  Users, 
  Award, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Zap, 
  BarChart3, 
  BadgeCheck, 
  Compass, 
  ExternalLink,
  ChevronRight,
  Package,
  HeartHandshake,
  ShoppingBag,
  Star,
  DollarSign,
  Sun,
  Droplets,
  Leaf,
  Filter
} from 'lucide-react';
import { Product, ProductVariant } from '../types';
import { INITIAL_PRODUCTS } from '../data/catalog';

interface IndiaGlobalOperationsProps {
  onNavigateToStorefront: () => void;
  onNavigateToPharmaceuticals: () => void;
  onNavigateToScaleTest: () => void;
  onSelectProduct?: (product: Product) => void;
  onAddToCart?: (product: Product, variant: ProductVariant, isSubscription: boolean) => void;
}

// Global region and hub data structure
interface OperationalHub {
  id: string;
  name: string;
  country: 'india' | 'usa' | 'france' | 'switzerland' | 'uk_japan';
  countryName: string;
  flag: string;
  cityState: string;
  tagline: string;
  role: string;
  coordinates: string;
  headcount: string;
  areaSqFt: string;
  highlights: string[];
  kpis: { label: string; value: string; trend: string }[];
}

// Top-selling Bounty Natural + Biotech Products
interface BountyProduct {
  id: string;
  name: string;
  tagline: string;
  regionOrigin: 'india' | 'usa' | 'france' | 'switzerland';
  originLabel: string;
  category: 'elixir_serum' | 'body_care' | 'night_creme' | 'hydrosol';
  categoryLabel: string;
  naturalRoots: string;
  modernTech: string;
  priceUSD: number;
  priceINR: number;
  priceEUR: number;
  priceGBP: number;
  unitsSold: number;
  rating: number;
  reviewCount: number;
  repeatRate: number;
  growthMoM: string;
  image: string;
  badge: string;
  description: string;
  clinicalResult: string;
}

export const IndiaGlobalOperations: React.FC<IndiaGlobalOperationsProps> = ({
  onNavigateToStorefront,
  onNavigateToPharmaceuticals,
  onNavigateToScaleTest,
  onSelectProduct,
  onAddToCart
}) => {
  const [selectedRegion, setSelectedRegion] = useState<'india' | 'usa' | 'france' | 'switzerland'>('india');
  const [selectedHubId, setSelectedHubId] = useState<string>('pune');
  const [currencyMode, setCurrencyMode] = useState<'INR' | 'USD' | 'EUR' | 'GBP'>('INR');
  const [selectedProductFilter, setSelectedProductFilter] = useState<'all' | 'elixir_serum' | 'body_care' | 'night_creme' | 'hydrosol'>('all');
  const [addedItemNotice, setAddedItemNotice] = useState<string | null>(null);

  // Currency multiplier & symbol
  const getFormattedPrice = (prod: BountyProduct) => {
    switch (currencyMode) {
      case 'INR':
        return `₹${prod.priceINR.toLocaleString('en-IN')}`;
      case 'EUR':
        return `€${prod.priceEUR}`;
      case 'GBP':
        return `£${prod.priceGBP}`;
      case 'USD':
      default:
        return `$${prod.priceUSD}`;
    }
  };

  // 1. ALL GLOBAL OPERATIONAL HUBS
  const ALL_HUBS: OperationalHub[] = [
    // India Hubs
    {
      id: 'pune',
      name: 'Pune Global Tech & Commerce HQ',
      country: 'india',
      countryName: 'India',
      flag: '🇮🇳',
      cityState: 'Maharashtra, India',
      tagline: 'Cyber City & Baner Global Engineering Command',
      role: 'Global Digital Infrastructure, 100k Multi-Region Edge Core & APAC Commerce Operations',
      coordinates: '18.5204° N, 73.8567° E',
      headcount: '145 Full-Time Engineers & Operations Specialists',
      areaSqFt: '28,500 sq.ft Tier-III Cloud-Synchronized Command Facility',
      highlights: [
        'Multi-region Cloud Run serverless edge gateway with sub-18ms pan-India routing',
        'Real-time automated inventory allocation across 12 domestic and 4 international hubs',
        'AI Concierge & Telehealth routing cluster operating with 99.99% uptime SLA',
        'Multi-currency automated billing gateway supporting INR (₹), USD ($), and EUR (€) with instant GST e-invoicing'
      ],
      kpis: [
        { label: 'Edge Dispatch Latency', value: '18ms', trend: 'Ultra-fast' },
        { label: 'Daily Orders Processed', value: '14,200+', trend: '+42% MoM' },
        { label: 'Cloud Uptime SLA', value: '99.99%', trend: 'Zero Downtime' },
        { label: 'Active Edge Nodes', value: '38 microservices', trend: 'Auto-scaled' }
      ]
    },
    {
      id: 'uttarakhand',
      name: 'Uttarakhand Himalayan Botanical Sanctuary',
      country: 'india',
      countryName: 'India',
      flag: '🇮🇳',
      cityState: 'Rishikesh & Garhwal Foothills, Uttarakhand, India',
      tagline: 'High-Altitude Bio-Sanctuary & Solar Supercritical CO₂ Extraction Lab',
      role: 'Ancient Himalayan Botanical Wildcrafting & Regenerative Ethnobotanical Science',
      coordinates: '30.0869° N, 78.2676° E',
      headcount: '82 Ethnobotanists, Agronomists & Cooperative Cultivators',
      areaSqFt: '450+ Acres High-Altitude Organic Farm & 18,000 sq.ft Solar Extraction Plant',
      highlights: [
        'Wildcrafted harvesting of high-altitude Himalayan Ashwagandha, Kashmiri Saffron, and Seabuckthorn berry',
        'Zero-emission solar-powered supercritical CO₂ fluid extraction preserving 99.4% active phytochemicals',
        'Fair-wage cooperative partnership with 320+ local Himalayan farming families in the Garhwal range',
        'Direct bio-batch traceability with HPLC (High Performance Liquid Chromatography) fingerprinting'
      ],
      kpis: [
        { label: 'Phytochemical Purity', value: '99.4%', trend: 'HPLC Certified' },
        { label: 'Himalayan Organic Yield', value: '45 Metric Tons/Yr', trend: '100% Regenerative' },
        { label: 'Solar Energy Offset', value: '100%', trend: 'Net Zero Carbon' },
        { label: 'Farmer Co-op Members', value: '320+ Families', trend: 'Fair-Trade Certified' }
      ]
    },
    {
      id: 'kanpur',
      name: 'Kanpur Advanced Diagnostics & cGMP Bio-Park',
      country: 'india',
      countryName: 'India',
      flag: '🇮🇳',
      cityState: 'Uttar Pradesh, India',
      tagline: 'Clinical Pathology, Dry-Blood Spot Synthesis & Sterile Compounding',
      role: 'US FDA cGMP & CDSCO-Certified Clinical Pharmaceuticals & Diagnostics Manufacturing',
      coordinates: '26.4499° N, 80.3319° E',
      headcount: '94 Clinical Pathologists, Biochemists & QA Specialists',
      areaSqFt: '35,000 sq.ft ISO Class 5/7 Cleanroom & Analytical Testing Laboratory',
      highlights: [
        'Automated robotic manufacturing of 54-Biomarker at-home dry blood spot (DBS) micro-fluidic testing cards',
        'ISO Class 5 sterile compounding cleanroom for liposomal peptide and NAD+ precursor synthesis',
        'Dual certification under US FDA 21 CFR Part 111/211 and CDSCO Schedule M compliance',
        'Integrated cold-chain packaging facility ensuring +2°C to +8°C temperature integrity during transit'
      ],
      kpis: [
        { label: 'Cleanroom Standard', value: 'ISO Class 5 & 7', trend: 'Sterile Validated' },
        { label: 'Monthly Diagnostic Kits', value: '45,000 Units', trend: '+68% YoY' },
        { label: 'Cold-Chain Compliance', value: '99.94%', trend: 'IoT Monitored' },
        { label: 'FDA / CDSCO Audits', value: '100% Pass', trend: 'Zero Observations' }
      ]
    },
    {
      id: 'expansion_grid',
      name: 'Pan-India Urban Expansion Grid (2026–2027)',
      country: 'india',
      countryName: 'India',
      flag: '🇮🇳',
      cityState: 'Bengaluru • Mumbai • Delhi-NCR • Hyderabad',
      tagline: 'Accelerated Scaling Across Major Indian Metropolitan Economic Zones',
      role: 'Next-Gen Longevity Clinics, AI Diagnostics Centers & Rapid Urban Delivery Hubs',
      coordinates: 'Pan-India Network',
      headcount: '110+ New Specialized Healthcare & Tech Roles',
      areaSqFt: '65,000+ sq.ft Combined Urban Clinical & Logistics Real Estate',
      highlights: [
        'Bengaluru AI Diagnostics Node (Q3 2026): Predictive machine learning for personalized epigenetic trajectory',
        'Mumbai (Bandra/BKC) Flagship Clinic (Q4 2026): High-touch sensory bio-boutique & physician infusion lounge',
        'Delhi-NCR (Aerocity) Rapid Hub (Q4 2026): 4-hour express cold-chain dispatch for northern India & air freight',
        'Hyderabad (Genome Valley) Consortium (Q1 2027): Advanced clinical longevity trials with Indian genomics institutes'
      ],
      kpis: [
        { label: 'Bengaluru AI Lab', value: 'Opening Q3 2026', trend: 'Fit-out Phase' },
        { label: 'Mumbai Flagship', value: 'Opening Q4 2026', trend: 'BKC Location' },
        { label: 'Delhi Aerocity Hub', value: 'Opening Q4 2026', trend: '4-Hr Dispatch' },
        { label: 'Hyderabad Genome Hub', value: 'Opening Q1 2027', trend: 'Consortium' }
      ]
    },

    // United States Hubs
    {
      id: 'boston',
      name: 'Boston Bio-Innovation Corridor & Global Labs',
      country: 'usa',
      countryName: 'United States',
      flag: '🇺🇸',
      cityState: 'Cambridge & Boston, Massachusetts, USA',
      tagline: 'Harvard-MIT Biotech Corridor Clinical Research & Monograph Compliance',
      role: 'Transatlantic Biotechnology Synergy, Sirtuin Activator Trials & Global Regulatory Governance',
      coordinates: '42.3601° N, 71.0589° W',
      headcount: '36 Senior Medical Directors, Clinical Biochemists & Regulatory Counsel',
      areaSqFt: '16,500 sq.ft Cellular Longevity Lab & Transatlantic Governance Office',
      highlights: [
        'Collaboration with Boston Bio-Tech research corridor on cellular sirtuin activators and liposomal peptides',
        'US FDA monograph compliance and clinical efficacy trial protocols validation',
        'Direct corporate governance bridging transatlantic capital, US patents, and high-growth Indian operations',
        'Global cold-chain air cargo coordination connecting North America, Europe, and India'
      ],
      kpis: [
        { label: 'Active Clinical Trials', value: '4 Protocols', trend: 'Phase II / III' },
        { label: 'Patents Filed', value: '14 Global', trend: 'USPTO / WIPO' },
        { label: 'Transatlantic Air Cargo', value: '< 24 Hours', trend: 'Active Cold Chain' },
        { label: 'US Medical Advisory', value: '18 Physicians', trend: 'Harvard / Johns Hopkins' }
      ]
    },
    {
      id: 'newyork',
      name: 'New York 5th Avenue Bio-Boutique & Sensory Studio',
      country: 'usa',
      countryName: 'United States',
      flag: '🇺🇸',
      cityState: 'Manhattan, New York, USA',
      tagline: 'North American Flagship & Experiential Longevity Sanctuary',
      role: 'High-Touch Sensory Retail, Bespoke Botanical Diagnostics & Private Client Consultations',
      coordinates: '40.7580° N, 73.9855° W',
      headcount: '24 Luxury Advisors, Estheticians & Telehealth Coordinators',
      areaSqFt: '8,200 sq.ft Multi-Level Architectural Bio-Boutique',
      highlights: [
        'Real-time skin microbiome diagnostics & bespoke elixir formulation bar',
        'Private VIP consultation suites with certified cellular wellness practitioners',
        'Same-day eco-courier white-glove dispatch throughout the New York Tri-State area',
        'Direct connection with Boston clinical oversight for customized prescription regimens'
      ],
      kpis: [
        { label: 'Annual Retail Footfall', value: '62,000+ Guests', trend: '+34% YoY' },
        { label: 'Custom Elixir Blends', value: '18,500 / Yr', trend: 'Bespoke' },
        { label: 'Client Net Promoter', value: '94 NPS', trend: 'Top Tier' },
        { label: 'Same-Day Dispatch', value: '98.8%', trend: 'Tri-State Area' }
      ]
    },

    // France Hubs
    {
      id: 'grasse',
      name: 'Grasse & Provence Botanical Formulation Atelier',
      country: 'france',
      countryName: 'France',
      flag: '🇫🇷',
      cityState: 'Grasse & Provence, France',
      tagline: 'World Capital of Perfumery & Organic Helichrysum Immortelle Harvesting',
      role: 'Natural Olfactory Science, Phytochemical Bio-Distillation & European Formulation Excellence',
      coordinates: '43.6602° N, 6.9286° E',
      headcount: '28 Master Perfumers, Botanists & Lipid Chemist Specialists',
      areaSqFt: '12,000 sq.ft Solar-Powered Botanical Distillation Facility',
      highlights: [
        'Steam distillation of wild organic Provençal Immortelle (Helichrysum italicum) for cellular chrono-repair',
        'Artisanal extraction of Damask Rose and Grasse Neroli with zero petrochemical solvents',
        'Bio-compatibility validation conforming to strict European Union Cosmetic Regulation (EC 1223/2009)',
        'Direct supply channel into Indian cGMP cleanrooms for luxury lipid infusions'
      ],
      kpis: [
        { label: 'Organic Lavender & Rose', value: '100% ECOCERT', trend: 'Certified' },
        { label: 'Bio-Lipid Purity', value: '99.8%', trend: 'Gas Chromatography' },
        { label: 'EU Safety Assays', value: '100% Pass', trend: 'Zero Microplastics' },
        { label: 'Artisanal Heritage', value: '5th Gen Distillers', trend: 'Provençal Heritage' }
      ]
    },
    {
      id: 'paris',
      name: 'Paris Rue Saint-Honoré Bio-Boutique & European HQ',
      country: 'france',
      countryName: 'France',
      flag: '🇫🇷',
      cityState: 'Paris (1er Arrondissement), France',
      tagline: 'European Flagship Longevity Lounge & Transatlantic Bridge',
      role: 'European Distribution, High-Fashion Editorial Collaborations & Dermal Longevity Lounge',
      coordinates: '48.8666° N, 2.3333° E',
      headcount: '22 Dermal Specialists, Luxury Curators & European Logistics Officers',
      areaSqFt: '7,500 sq.ft Historic Haussmannian Flagship',
      highlights: [
        'Luxury European distribution center serving France, Monaco, Switzerland, and the UK with next-day courier',
        'Private facial longevity treatment rooms pairing Himalayan elixirs with micro-current lymphatic stimulation',
        'Host of the annual Transatlantic Botanical Bio-Summit uniting Ayurveda and European dermatology',
        'Direct coordination with Geneva and Zurich clinical labs for European regulatory compliance'
      ],
      kpis: [
        { label: 'European Delivery SLA', value: '< 24 Hours', trend: 'Western Europe' },
        { label: 'Treatment Room Bookings', value: '98% Occupancy', trend: '3-Month Waitlist' },
        { label: 'Customer Retention Rate', value: '82.4%', trend: 'High Loyalty' },
        { label: 'Carbon Neutral Delivery', value: '100%', trend: 'Zero-Emission' }
      ]
    },

    // Switzerland Hubs
    {
      id: 'geneva',
      name: 'Geneva & Zurich Cellular Longevity Laboratories',
      country: 'switzerland',
      countryName: 'Switzerland',
      flag: '🇨🇭',
      cityState: 'Geneva & Zurich Biotech Parks, Switzerland',
      tagline: 'Swiss Alpine Extremophile Biology & Epigenetic Clock Reversal',
      role: 'Cellular NAD+ Synthesis, Snow Algae Fermentation & Clinical Monograph Toxicology',
      coordinates: '46.2044° N, 6.1432° E',
      headcount: '31 PhD Cellular Biologists, Biochemists & Epigenetic Researchers',
      areaSqFt: '14,200 sq.ft Swissmedic-Compliant Research Facility',
      highlights: [
        'Bio-fermentation of Swiss Alpine Snow Algae (Coenochloris signiensis) to stimulate sirtuin-1 cellular repair',
        'Clinical double-blind epigenetic trials measuring biological age reversal using Horvath DNA methylation clocks',
        'Purity assay testing of all global batches ensuring zero heavy metals and 99.8% bio-active integrity',
        'Joint research protocols with Kanpur cGMP Bio-Park and Boston Innovation Labs'
      ],
      kpis: [
        { label: 'Epigenetic Clinical Trials', value: '3 Active Protocols', trend: 'Published' },
        { label: 'Swiss Purity Standard', value: '99.8% Assay', trend: 'Swissmedic Class' },
        { label: 'Extremophile Bio-Yield', value: '2.4 Tons/Yr', trend: 'Fermented' },
        { label: 'Epigenetic Reversal', value: '-3.8 Yrs Biological', trend: 'Clinically Measured' }
      ]
    }
  ];

  // 2. TOP-SELLING "BOUNTY" BOTANICAL PRODUCTS (NATURAL ROOTS + MODERN TECH)
  const BOUNTY_PRODUCTS: BountyProduct[] = [
    {
      id: 'bounty_saffron_bakuchiol_elixir',
      name: 'Kashmiri Saffron & Bakuchiol Cell-Renewing Elixir',
      tagline: '30ml • #1 Global Best-Seller • Kashmiri Saffron, 2% Phyto-Retinol, Liposomal Peptides',
      regionOrigin: 'india',
      originLabel: '🇮🇳 Kashmiri & Himalayan Roots',
      category: 'elixir_serum',
      categoryLabel: 'Hero Elixir & Serum',
      naturalRoots: 'Wildcrafted Kashmiri Mogra Saffron (Crocus sativus) + Garhwal Ashwagandha roots',
      modernTech: 'Supercritical CO₂ extraction + 2% pharmaceutical-grade Babchi Bakuchiol liposomes (Retinol alternative)',
      priceUSD: 128,
      priceINR: 6400,
      priceEUR: 118,
      priceGBP: 102,
      unitsSold: 38450,
      rating: 4.99,
      reviewCount: 780,
      repeatRate: 84.5,
      growthMoM: '+39.4%',
      image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80',
      badge: '#1 Global Best-Seller',
      description: 'Our crowned flagship creation. Harvested from high-altitude Kashmiri saffron crocus and fused with botanical bakuchiol and liposomal signal peptides to visibly boost collagen synthesis without irritation.',
      clinicalResult: '+48% cellular collagen density in 28 days • 96% reported immediate radiance'
    },
    {
      id: 'bounty_seabuckthorn_nectar',
      name: 'Supercritical Himalayan Seabuckthorn Barrier Nectar',
      tagline: '50ml • Rare Omega-7 Dermal Recovery, Organic Rosehip & Squalane',
      regionOrigin: 'india',
      originLabel: '🇮🇳 Uttarakhand Alpine Sanctuary',
      category: 'elixir_serum',
      categoryLabel: 'Hero Elixir & Serum',
      naturalRoots: 'Wildcrafted high-altitude Himalayan Seabuckthorn berries from 11,000 ft Garhwal ridges',
      modernTech: 'Sub-zero solar CO₂ extraction preserving rare Palmitoleic Acid (Omega-7) & Olive Squalane nanocarriers',
      priceUSD: 98,
      priceINR: 4800,
      priceEUR: 90,
      priceGBP: 78,
      unitsSold: 32800,
      rating: 4.98,
      reviewCount: 650,
      repeatRate: 82.1,
      growthMoM: '+42.1%',
      image: 'https://images.unsplash.com/photo-1608248597359-0098a58a74e5?auto=format&fit=crop&w=800&q=80',
      badge: 'High Velocity',
      description: 'Intense lipid-barrier recovery nectar. Floods dehydrated and compromised skin with essential fatty acids, carotenoids, and vitamin C esters to repair the stratum corneum.',
      clinicalResult: '+94% moisture barrier restoration within 72 hours • Zero redness flare-ups'
    },
    {
      id: 'bounty_ayurvedic_scrub',
      name: 'Oil-Based Ayurvedic Body Scrub (400g Sandalwood)',
      tagline: '400g / 14.1 oz • Pure Mysore Sandalwood, Raw Cane Sugar, Sweet Almond Oil',
      regionOrigin: 'india',
      originLabel: '🇮🇳 Mysore & Pan-India Sourcing',
      category: 'body_care',
      categoryLabel: 'Body Care & Exfoliation',
      naturalRoots: 'Sustainably cultivated Mysore White Sandalwood + Organic Wild Turmeric (Curcuma aromatica)',
      modernTech: 'Osmotic micro-crystal suspension preserving cold-pressed lipid envelope without petrochemical binders',
      priceUSD: 58,
      priceINR: 3200,
      priceEUR: 54,
      priceGBP: 46,
      unitsSold: 28400,
      rating: 4.96,
      reviewCount: 512,
      repeatRate: 78.2,
      growthMoM: '+26.4%',
      image: 'https://images.unsplash.com/photo-1512290900672-1f02e7a09bfb?auto=format&fit=crop&w=800&q=80',
      badge: 'Top Cult Favorite',
      description: 'An ancient Ayurvedic body-polishing ritual in heavy amber glass. Gently buffs away dead keratinized cells while bathing skin in sacred sandalwood oil and vitamin E.',
      clinicalResult: '100% noted softer skin texture • Long-lasting neuro-olfactory calming effect'
    },
    {
      id: 'bounty_immortelle_night_creme',
      name: 'French Immortelle & Alpine Edelweiss Chrono-Night Crème',
      tagline: '50ml • Provençal Helichrysum, Swiss Snow Algae & Liposomal Ceramides',
      regionOrigin: 'france',
      originLabel: '🇫🇷 Grasse & Swiss Alps',
      category: 'night_creme',
      categoryLabel: 'Chrono Night Crème',
      naturalRoots: 'Organic Provençal Immortelle flower (Helichrysum italicum) + Swiss Alpine Leontopodium',
      modernTech: 'Chrono-circadian peptide complex timed to activate nocturnal autophagy and cellular renewal during REM sleep',
      priceUSD: 145,
      priceINR: 7800,
      priceEUR: 132,
      priceGBP: 115,
      unitsSold: 26500,
      rating: 4.99,
      reviewCount: 490,
      repeatRate: 85.2,
      growthMoM: '+33.8%',
      image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80',
      badge: 'European Prestige',
      description: 'Deep overnight restorative velvet crème. Sourced from organic Provençal hills and fortified with Swiss bio-fermented snow algae to smooth fine lines and plump dermal architecture.',
      clinicalResult: '-34% depth of expression lines after 4 weeks • 98% waking elasticity'
    },
    {
      id: 'bounty_rose_lotus_dew',
      name: 'Wild Himalayan Rose & Blue Lotus Hydrating Dew',
      tagline: '120ml • Copper-Distilled Mountain Floral Hydrosol, Triple Hyaluronic Acid',
      regionOrigin: 'india',
      originLabel: '🇮🇳 Garhwal Valley & Kashmir',
      category: 'hydrosol',
      categoryLabel: 'Bio-Active Hydrosol',
      naturalRoots: 'Steam-distilled Wild Rosa Gallica from Garhwal valleys + Sacred Blue Lotus extract',
      modernTech: 'Triple-weight molecular hyaluronic matrix (5kDa, 50kDa, 1.2MDa) penetrating all 3 skin layers',
      priceUSD: 52,
      priceINR: 2800,
      priceEUR: 48,
      priceGBP: 41,
      unitsSold: 24820,
      rating: 4.97,
      reviewCount: 430,
      repeatRate: 81.0,
      growthMoM: '+28.9%',
      image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80',
      badge: 'Bestseller Mist',
      description: 'Pure high-altitude floral dew collected before sunrise. Provides instant osmotic cellular hydration, refines pores, and grounds mental fatigue with natural aromatherapeutics.',
      clinicalResult: '+112% instant cellular hydration surge • Balances skin pH within 60 seconds'
    },
    {
      id: 'bounty_ashwagandha_nocturne',
      name: 'High-Altitude Ashwagandha & Reishi Nocturne Oil',
      tagline: '30ml • Deep Sleep Calming Lipids, Reishi Beta-Glucans, Lavender Bio-Active',
      regionOrigin: 'india',
      originLabel: '🇮🇳 Uttarakhand Alpine Farm',
      category: 'elixir_serum',
      categoryLabel: 'Hero Elixir & Serum',
      naturalRoots: 'High-potency Withania somnifera (Ashwagandha roots) + Wild Himalayan Reishi mushroom',
      modernTech: 'Liposomal nanocarrier delivery for transdermal adaptogenic absorption and cortisol regulation',
      priceUSD: 110,
      priceINR: 5600,
      priceEUR: 102,
      priceGBP: 88,
      unitsSold: 22100,
      rating: 4.98,
      reviewCount: 388,
      repeatRate: 83.4,
      growthMoM: '+31.2%',
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
      badge: 'Circadian Sleep',
      description: 'A transformative night treatment designed for urban stress. Combines stress-neutralizing adaptogens with neuro-olfactory calming botanicals for deep regenerative sleep.',
      clinicalResult: '92% reported waking with rested, radiant skin • 88% reported deeper sleep'
    }
  ];

  // Filtered hubs by active region
  const filteredHubs = ALL_HUBS.filter(h => {
    if (selectedRegion === 'india') return h.country === 'india';
    if (selectedRegion === 'usa') return h.country === 'usa';
    if (selectedRegion === 'france') return h.country === 'france';
    if (selectedRegion === 'switzerland') return h.country === 'switzerland';
    return true;
  });

  // Active selected hub
  const activeHub = ALL_HUBS.find(h => h.id === selectedHubId) || filteredHubs[0] || ALL_HUBS[0];

  // Filtered Bounty Products
  const filteredProducts = BOUNTY_PRODUCTS.filter(prod => {
    // Check region filter if user switched region
    const matchesRegion = selectedRegion === 'india' ? true : (prod.regionOrigin === selectedRegion || selectedRegion === 'usa');
    // Check category filter
    const matchesCategory = selectedProductFilter === 'all' ? true : prod.category === selectedProductFilter;
    return matchesRegion && matchesCategory;
  });

  // Handle direct cart add
  const handleQuickAdd = (bounty: BountyProduct) => {
    // Find matching catalog item or construct variant
    const matched = INITIAL_PRODUCTS.find(p => p.id === bounty.id || p.name.toLowerCase().includes(bounty.name.slice(0, 10).toLowerCase())) || INITIAL_PRODUCTS[0];
    if (onAddToCart && matched) {
      onAddToCart(matched, matched.variants[0], false);
      setAddedItemNotice(`Added "${bounty.name}" to your cart.`);
      setTimeout(() => setAddedItemNotice(null), 3500);
    } else if (onSelectProduct && matched) {
      onSelectProduct(matched);
    } else {
      onNavigateToStorefront();
    }
  };

  return (
    <div className="space-y-12 pb-24 animate-fadeIn">
      {/* Toast notification */}
      {addedItemNotice && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1C1A17] text-[#FAF8F5] px-4 py-3 rounded-2xl shadow-2xl border border-[#D1B896]/30 flex items-center gap-3 animate-slideUp">
          <CheckCircle2 className="w-4 h-4 text-[#48BB78]" />
          <span className="text-xs font-medium">{addedItemNotice}</span>
          <button 
            onClick={onNavigateToStorefront}
            className="text-xs font-bold text-[#D1B896] underline ml-2 cursor-pointer"
          >
            View Bag
          </button>
        </div>
      )}

      {/* Top Banner: Global US-India-France Transatlantic Operations */}
      <section className="bg-gradient-to-br from-[#1C1A17] via-[#2A2621] to-[#1C1A17] text-[#FAF8F5] p-8 sm:p-12 rounded-3xl border border-[#3E3A34] shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#C5A880]/15 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#4A7C59]/15 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20"></div>

        <div className="relative z-10 max-w-4xl space-y-5">
          <div className="inline-flex items-center gap-2 bg-[#FAF8F5]/10 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase text-[#D1B896] border border-[#FAF8F5]/15">
            <Globe2 className="w-4 h-4 text-[#D1B896]" />
            <span>Global Operations • India HQ, US, France & Switzerland</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-light tracking-tight text-[#FAF8F5] leading-tight">
            Maison Hygia Global Operations & <br className="hidden sm:inline" />
            <span className="italic font-normal text-[#D1B896]">Flagship Indian Headquarters</span>
          </h1>

          <p className="text-[#D5CEBF] text-sm sm:text-base font-light leading-relaxed max-w-3xl">
            Operating at the global pinnacle of US clinical biotechnology and French formulation artistry, deeply rooted in Indian botanical alchemy. Headquartered in <strong className="text-[#FAF8F5] font-medium">Pune (Tech & Commerce HQ)</strong>, <strong className="text-[#FAF8F5] font-medium">Uttarakhand (Himalayan Botanical Sanctuary)</strong>, and <strong className="text-[#FAF8F5] font-medium">Kanpur (cGMP Bio-Park)</strong>, synchronized with our innovation hubs in Boston, New York, Paris, and Geneva.
          </p>

          {/* Quick Metrics Bar & Currency Picker */}
          <div className="pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-white/10">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <div className="bg-[#FAF8F5]/10 border border-[#FAF8F5]/15 px-3.5 py-1.5 rounded-xl flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#48BB78] animate-pulse"></span>
                <span className="text-[#A69E94]">Global Command:</span>
                <span className="font-semibold text-[#FAF8F5]">Pune • Uttarakhand • Kanpur • Boston • Paris</span>
              </div>

              <div className="bg-[#FAF8F5]/10 border border-[#FAF8F5]/15 px-3.5 py-1.5 rounded-xl flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#D1B896]" />
                <span className="text-[#A69E94]">Compliance:</span>
                <span className="font-semibold text-[#D1B896]">US FDA cGMP • CDSCO Schedule M • ISO 22716</span>
              </div>
            </div>

            {/* Currency Selector */}
            <div className="flex items-center gap-1.5 bg-black/40 border border-white/15 p-1 rounded-xl text-xs">
              <span className="text-[10px] text-[#A69E94] uppercase tracking-wider px-2 font-semibold">Currency:</span>
              {(['INR', 'USD', 'EUR', 'GBP'] as const).map(curr => (
                <button
                  key={curr}
                  onClick={() => setCurrencyMode(curr)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    currencyMode === curr
                      ? 'bg-[#D1B896] text-[#1C1A17] shadow-sm'
                      : 'text-[#D5CEBF] hover:text-[#FAF8F5]'
                  }`}
                >
                  {curr === 'INR' ? '₹ INR' : curr === 'USD' ? '$ USD' : curr === 'EUR' ? '€ EUR' : '£ GBP'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Global Region & Country Navigation Tabs */}
      <section className="bg-[#FAF8F5] p-6 sm:p-8 rounded-3xl border border-[#E7E2D8] shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E7E2D8] pb-5">
          <div>
            <span className="text-[11px] font-bold text-[#8C6D46] uppercase tracking-widest block mb-1">
              Transatlantic Footprint & Facility Switcher
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#1C1A17]">
              Explore by Geographic Operations Center
            </h2>
          </div>

          {/* Region Tabs */}
          <div className="flex flex-wrap items-center gap-2 bg-[#EAE5DB]/60 p-1.5 rounded-2xl">
            {[
              { id: 'india', label: '🇮🇳 India (HQ & Labs)', badge: 'Headquarters' },
              { id: 'usa', label: '🇺🇸 United States (Biotech & Retail)', badge: 'Regulatory' },
              { id: 'france', label: '🇫🇷 France (Perfumery Atelier)', badge: 'Formulation' },
              { id: 'switzerland', label: '🇨🇭 Switzerland (Longevity Labs)', badge: 'Epigenetics' }
            ].map(reg => (
              <button
                key={reg.id}
                onClick={() => {
                  setSelectedRegion(reg.id as any);
                  const firstHub = ALL_HUBS.find(h => h.country === reg.id);
                  if (firstHub) setSelectedHubId(firstHub.id);
                }}
                className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wider transition-all flex items-center gap-2 cursor-pointer ${
                  selectedRegion === reg.id
                    ? 'bg-[#1C1A17] text-[#FAF8F5] shadow-md'
                    : 'text-[#5A5348] hover:bg-[#FAF8F5] hover:text-[#1C1A17]'
                }`}
              >
                <span>{reg.label}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded font-mono ${
                  selectedRegion === reg.id ? 'bg-[#D1B896] text-[#1C1A17]' : 'bg-[#D5CEBF] text-[#5A5348]'
                }`}>
                  {reg.badge}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Sub-Hub Selector for the chosen region */}
        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <span className="text-xs font-bold text-[#8C8375] uppercase tracking-wider mr-1">
            Operational Centers in {selectedRegion.toUpperCase()}:
          </span>
          {filteredHubs.map(hub => (
            <button
              key={hub.id}
              onClick={() => setSelectedHubId(hub.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
                activeHub.id === hub.id
                  ? 'bg-[#8C6D46] text-[#FAF8F5] shadow-sm font-semibold'
                  : 'bg-[#EAE5DB] text-[#5A5348] hover:bg-[#D5CEBF]'
              }`}
            >
              <MapPin className="w-3 h-3" />
              <span>{hub.name.split(' ')[0]} - {hub.cityState.split(',')[0]}</span>
            </button>
          ))}
        </div>

        {/* Selected Hub Interactive Detail Display */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-4 border-t border-[#EAE5DB]">
          {/* Left 2 Cols: Comprehensive Overview & Capabilities */}
          <div className="lg:col-span-2 space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-[#8C6D46] uppercase">
                <MapPin className="w-3.5 h-3.5" />
                <span>{activeHub.flag} {activeHub.cityState} • {activeHub.coordinates}</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#1C1A17]">
                {activeHub.name}
              </h3>
              <p className="text-xs sm:text-sm font-medium text-[#8C6D46]">
                {activeHub.tagline}
              </p>
              <p className="text-sm text-[#5A5348] leading-relaxed pt-1">
                {activeHub.role}
              </p>
            </div>

            {/* Facility Specs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#FAF6EE] p-4 rounded-2xl border border-[#E7E2D8]">
                <span className="text-[10px] font-bold text-[#8C8375] uppercase tracking-wider block">
                  Workforce & Specialized Talent
                </span>
                <span className="font-serif text-lg text-[#1C1A17] font-medium block mt-1">
                  {activeHub.headcount}
                </span>
              </div>

              <div className="bg-[#FAF6EE] p-4 rounded-2xl border border-[#E7E2D8]">
                <span className="text-[10px] font-bold text-[#8C8375] uppercase tracking-wider block">
                  Infrastructure Scale & Footprint
                </span>
                <span className="font-serif text-lg text-[#1C1A17] font-medium block mt-1">
                  {activeHub.areaSqFt}
                </span>
              </div>
            </div>

            {/* Strategic Mandates Checklist */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-[#1C1A17] uppercase tracking-wider">
                Key Strategic Capabilities & Protocol Execution:
              </h4>
              <div className="space-y-2.5">
                {activeHub.highlights.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 bg-[#FAF8F5] p-3.5 rounded-xl border border-[#EAE5DB]">
                    <CheckCircle2 className="w-4 h-4 text-[#2F6B3D] shrink-0 mt-0.5" />
                    <span className="text-xs text-[#4A443D] leading-relaxed font-normal">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right 1 Col: Live Hub Telemetry & Quick Navigation */}
          <div className="space-y-6">
            <div className="bg-gradient-to-b from-[#2A2621] to-[#1C1A17] text-[#FAF8F5] p-6 rounded-2xl border border-[#3E3A34] shadow-md space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-xs font-bold text-[#D1B896] uppercase tracking-wider flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5" />
                  <span>Live Hub Telemetry</span>
                </span>
                <span className="text-[10px] bg-[#48BB78]/20 text-[#48BB78] px-2 py-0.5 rounded-full font-mono font-semibold">
                  ONLINE • LIVE
                </span>
              </div>

              <div className="space-y-3">
                {activeHub.kpis.map((kpi, idx) => (
                  <div key={idx} className="bg-white/5 p-3 rounded-xl border border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-[#A69E94] uppercase tracking-wider block">
                        {kpi.label}
                      </span>
                      <span className="font-serif text-lg text-[#FAF8F5] font-normal">
                        {kpi.value}
                      </span>
                    </div>
                    <span className="text-[11px] font-semibold text-[#D1B896] bg-[#D1B896]/10 px-2.5 py-1 rounded-lg">
                      {kpi.trend}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-2 text-[11px] text-[#A69E94] border-t border-white/10 flex items-center justify-between">
                <span>Regulatory Status:</span>
                <strong className="text-[#FAF8F5]">Active & Fully Validated</strong>
              </div>
            </div>

            {/* Cross-System Navigation Action */}
            <div className="bg-[#F0EBE1] p-5 rounded-2xl border border-[#D5CEBF] space-y-3">
              <h5 className="text-xs font-bold text-[#1C1A17] uppercase tracking-wider">
                Enterprise Infrastructure Tests
              </h5>
              <p className="text-xs text-[#5A5348] leading-relaxed">
                Experience our 100k scale serverless edge architecture or browse the full apothecary catalog formulated at our facilities.
              </p>
              <div className="flex flex-col gap-2 pt-1">
                <button
                  onClick={onNavigateToScaleTest}
                  className="w-full py-2.5 px-3 rounded-xl bg-[#1C1A17] hover:bg-[#332F2B] text-[#FAF8F5] text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-sm cursor-pointer"
                >
                  <Activity className="w-3.5 h-3.5 text-[#D1B896]" />
                  <span>Launch 100k Scale Edge Test</span>
                </button>
                <button
                  onClick={onNavigateToStorefront}
                  className="w-full py-2.5 px-3 rounded-xl bg-[#8C6D46] hover:bg-[#785C3A] text-[#FAF8F5] text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-sm cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5 text-[#FAF8F5]" />
                  <span>Explore Full Storefront</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TOP-SELLING "BOUNTY" NATURAL PRODUCTS (ANCIENT ROOTS + MODERN SCIENCE) */}
      <section className="bg-[#FAF8F5] p-6 sm:p-10 rounded-3xl border border-[#E7E2D8] shadow-sm space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E7E2D8] pb-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-[#8C6D46]/10 text-[#8C6D46] px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Flagship Bounty Collection • Real Commercial Sales</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-4xl text-[#1C1A17]">
              Top-Selling Botanical Beauty & Bio-Active Elixirs
            </h2>
            <p className="text-xs sm:text-sm text-[#7A7265] leading-relaxed">
              Our core high-volume products harmonizing <strong className="text-[#1C1A17]">ancient Indian Ayurvedic roots</strong> (Kashmiri Saffron, Garhwal Ashwagandha, Mysore Sandalwood) with <strong className="text-[#1C1A17]">modern clinical biotechnology</strong> (Supercritical CO₂ extraction, Babchi Bakuchiol liposomes, and triple hyaluronic matrices).
            </p>
          </div>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: 'All Best Sellers' },
              { id: 'elixir_serum', label: 'Serums & Elixirs' },
              { id: 'body_care', label: 'Body Care & Scrubs' },
              { id: 'night_creme', label: 'Night Crèmes' },
              { id: 'hydrosol', label: 'Floral Dews' }
            ].map(filter => (
              <button
                key={filter.id}
                onClick={() => setSelectedProductFilter(filter.id as any)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider transition-all cursor-pointer ${
                  selectedProductFilter === filter.id
                    ? 'bg-[#1C1A17] text-[#FAF8F5]'
                    : 'bg-[#EAE5DB] text-[#5A5348] hover:bg-[#D5CEBF]'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Bounty Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map(prod => (
            <div 
              key={prod.id} 
              className="bg-white rounded-2xl border border-[#E7E2D8] overflow-hidden flex flex-col justify-between hover:shadow-xl transition-all duration-300 group"
            >
              {/* Product Image and Badges */}
              <div className="relative aspect-[4/3] bg-[#FAF6EE] overflow-hidden">
                <img
                  src={prod.image}
                  alt={prod.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                  <span className="bg-[#1C1A17]/90 backdrop-blur-md text-[#FAF8F5] text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
                    {prod.badge}
                  </span>
                  <span className="bg-[#FAF8F5]/90 backdrop-blur-md text-[#8C6D46] text-[10px] font-semibold px-2 py-0.5 rounded-full shadow-sm">
                    {prod.originLabel}
                  </span>
                </div>

                <div className="absolute top-3 right-3 bg-[#FAF8F5]/90 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-bold text-[#1C1A17] flex items-center gap-1 shadow-sm">
                  <Star className="w-3 h-3 text-[#D1B896] fill-[#D1B896]" />
                  <span>{prod.rating}</span>
                  <span className="text-[10px] text-[#7A7265] font-normal">({prod.reviewCount})</span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 bg-black/60 backdrop-blur-md text-[#FAF8F5] px-3 py-1.5 rounded-xl text-[11px] flex items-center justify-between">
                  <span className="text-[#D1B896] font-medium">{prod.unitsSold.toLocaleString()} units sold</span>
                  <span className="text-[#48BB78] font-bold">{prod.growthMoM} MoM</span>
                </div>
              </div>

              {/* Product Content Details */}
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="font-serif text-lg font-semibold text-[#1C1A17] leading-snug group-hover:text-[#8C6D46] transition-colors">
                    {prod.name}
                  </h3>
                  <p className="text-xs text-[#7A7265] leading-relaxed line-clamp-2">
                    {prod.description}
                  </p>
                </div>

                {/* Natural Roots vs Modern Tech Dual Matrix */}
                <div className="space-y-2 pt-2 border-t border-[#F0ECE1] text-xs">
                  <div className="bg-[#FAF6EE] p-2.5 rounded-xl border border-[#EAE5DB] space-y-1">
                    <span className="text-[10px] font-bold text-[#4A7C59] uppercase tracking-wider flex items-center gap-1">
                      <Trees className="w-3 h-3" />
                      <span>Natural Himalayan & Ancient Roots:</span>
                    </span>
                    <p className="text-[11px] text-[#4A443D] leading-tight">
                      {prod.naturalRoots}
                    </p>
                  </div>

                  <div className="bg-[#F5F2EB] p-2.5 rounded-xl border border-[#EAE5DB] space-y-1">
                    <span className="text-[10px] font-bold text-[#8C6D46] uppercase tracking-wider flex items-center gap-1">
                      <Cpu className="w-3 h-3" />
                      <span>Modern Biotech Enhancement:</span>
                    </span>
                    <p className="text-[11px] text-[#4A443D] leading-tight">
                      {prod.modernTech}
                    </p>
                  </div>

                  <div className="bg-[#F0F7F2] p-2 rounded-lg text-[11px] text-[#2F6B3D] font-medium flex items-center gap-1.5">
                    <BadgeCheck className="w-3.5 h-3.5 shrink-0 text-[#2F6B3D]" />
                    <span className="truncate">{prod.clinicalResult}</span>
                  </div>
                </div>

                {/* Price and Cart Action */}
                <div className="pt-3 border-t border-[#EAE5DB] flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] text-[#8C8375] uppercase tracking-wider block">Retail Price</span>
                    <span className="font-serif text-xl font-medium text-[#1C1A17]">
                      {getFormattedPrice(prod)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleQuickAdd(prod)}
                      className="px-4 py-2.5 rounded-xl bg-[#1C1A17] hover:bg-[#332F2B] text-[#FAF8F5] text-xs font-semibold tracking-wider flex items-center gap-1.5 transition-all shadow-sm cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5 text-[#D1B896]" />
                      <span>Acquire</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Synthesis of Natural Himalayan Roots & Modern Biotechnology Pillars */}
      <section className="bg-gradient-to-r from-[#FAF6EE] via-[#FAF8F5] to-[#FAF6EE] p-8 sm:p-12 rounded-3xl border border-[#E7E2D8] shadow-sm space-y-8">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 bg-[#4A7C59]/10 text-[#4A7C59] px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase">
            <Trees className="w-3.5 h-3.5" />
            <span>Bio-Botanical Alchemy • Ancient Roots + Modern Science</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-4xl text-[#1C1A17]">
            How We Harmonize Wild Himalayan Botanicals with US Clinical Biotechnology
          </h2>
          <p className="text-xs sm:text-sm text-[#5A5348] leading-relaxed">
            Maison Hygia rejects synthetic compromises and pseudoscience. Every product begins in the high-altitude alpine soil of the Indian Himalayas and is refined through Swiss-grade clinical bio-fermentation and US FDA compliant cGMP compounding.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Sacred Himalayan Sourcing */}
          <div className="bg-[#FAF8F5] p-6 rounded-2xl border border-[#E7E2D8] space-y-4 hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-xl bg-[#4A7C59]/10 text-[#4A7C59] flex items-center justify-center">
              <Trees className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-xl text-[#1C1A17]">
              1. Alpine Himalayan Wildcrafting
            </h3>
            <p className="text-xs text-[#5A5348] leading-relaxed">
              Harvested at 8,000–12,000 ft altitude in Uttarakhand and Kashmir. Plants produce peak concentrations of protective adaptogens, antioxidant flavonoids, and sirtuin-boosting phyto-lipids under intense UV and mountain stress.
            </p>
            <div className="pt-2 text-[11px] font-semibold text-[#4A7C59] flex items-center gap-1">
              <BadgeCheck className="w-3.5 h-3.5" />
              <span>Wildcrafted • Zero Pesticides • USDA Organic</span>
            </div>
          </div>

          {/* Card 2: Clean Bio-Extraction & Fermentation */}
          <div className="bg-[#FAF8F5] p-6 rounded-2xl border border-[#E7E2D8] space-y-4 hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-xl bg-[#8C6D46]/10 text-[#8C6D46] flex items-center justify-center">
              <FlaskConical className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-xl text-[#1C1A17]">
              2. Solar Supercritical CO₂ Extraction
            </h3>
            <p className="text-xs text-[#5A5348] leading-relaxed">
              In our Uttarakhand green facility, we extract botanicals using sub-zero supercritical CO₂ with zero petrochemical solvents. Preserves fragile bio-active esters and terpenes with 99.4% purity.
            </p>
            <div className="pt-2 text-[11px] font-semibold text-[#8C6D46] flex items-center gap-1">
              <BadgeCheck className="w-3.5 h-3.5" />
              <span>Solvent-Free • HPLC Fingerprinted</span>
            </div>
          </div>

          {/* Card 3: cGMP Clinical Compounding */}
          <div className="bg-[#FAF8F5] p-6 rounded-2xl border border-[#E7E2D8] space-y-4 hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-xl bg-[#1C1A17]/10 text-[#1C1A17] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-xl text-[#1C1A17]">
              3. US FDA cGMP Formulation in Kanpur
            </h3>
            <p className="text-xs text-[#5A5348] leading-relaxed">
              Compounded in ISO Class 5 cleanrooms with liposomal nanocarriers, triple molecular weight hyaluronic acids, and clinical bio-peptides. Delivered under continuous cold-chain telemetry.
            </p>
            <div className="pt-2 text-[11px] font-semibold text-[#1C1A17] flex items-center gap-1">
              <BadgeCheck className="w-3.5 h-3.5" />
              <span>US FDA 21 CFR 111/211 • CDSCO Validated</span>
            </div>
          </div>
        </div>
      </section>

      {/* Transatlantic Leadership & Corporate Governance */}
      <section className="bg-[#FAF8F5] p-8 sm:p-12 rounded-3xl border border-[#E7E2D8] shadow-sm space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E7E2D8] pb-6">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#8C6D46]/10 text-[#8C6D46] px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase mb-2">
              <Users className="w-3.5 h-3.5" />
              <span>Executive Leadership</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#1C1A17]">
              Transatlantic Management & Operational Board
            </h2>
            <p className="text-xs sm:text-sm text-[#7A7265] mt-1">
              Guiding clinical excellence, ethical sourcing, and hyper-growth scaling across India, US, and European markets.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              name: 'Dr. Aris Thorne, MD, PhD',
              role: 'Chief Medical & Longevity Officer',
              location: 'Boston Labs & Kanpur Bio-Park',
              background: 'Former Clinical Director at Harvard Aging Consortium; pioneer in cellular sirtuin modulation and metabolic blood testing.',
              certs: ['MD, Harvard Medical', 'Board Certified Clinical Pathology']
            },
            {
              name: 'Rohan Deshmukh, MS',
              role: 'Managing Director & Country Head (India)',
              location: 'Pune Tech & Commerce HQ',
              background: 'Ex-VP Technology & Commerce; scaled pan-India high-reliability e-commerce and multi-region logistics across 10M+ users.',
              certs: ['IIT Bombay Alumni', '15+ Yrs Digital Architecture']
            },
            {
              name: 'Dr. Meera Nautiyal, PhD',
              role: 'Head of Himalayan Ethnobotanical Sciences',
              location: 'Uttarakhand Botanical Sanctuary',
              background: '20+ years researching high-altitude Garhwal flora, organic alpine agriculture, and supercritical phytochemical extraction.',
              certs: ['PhD, Forest Research Institute (FRI)', '30+ Ethnobotany Papers']
            },
            {
              name: 'Camille Laurent, MS',
              role: 'Head of European Formulation & Perfumery',
              location: 'Grasse & Paris Atelier',
              background: 'Master formulation chemist specialized in solvent-free botanical maceration and European cosmetic regulatory dossiers.',
              certs: ['ISIPCA Versailles Alumni', 'Member French Society of Cosmetology']
            }
          ].map((leader, idx) => (
            <div key={idx} className="bg-[#FAF6EE] p-5 rounded-2xl border border-[#E7E2D8] space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="w-10 h-10 rounded-full bg-[#1C1A17] text-[#D1B896] flex items-center justify-center font-serif font-bold text-sm">
                  {leader.name.split(' ')[1]?.[0] || 'M'}
                </div>
                <div>
                  <h4 className="font-serif text-base font-semibold text-[#1C1A17]">
                    {leader.name}
                  </h4>
                  <span className="text-xs font-medium text-[#8C6D46] block">
                    {leader.role}
                  </span>
                  <span className="text-[11px] text-[#8C8375] block mt-0.5">
                    📍 {leader.location}
                  </span>
                </div>
                <p className="text-xs text-[#5A5348] leading-relaxed pt-1">
                  {leader.background}
                </p>
              </div>

              <div className="pt-3 border-t border-[#E7E2D8] space-y-1">
                {leader.certs.map((c, cIdx) => (
                  <span key={cIdx} className="block text-[10px] text-[#7A7265] font-semibold">
                    ✓ {c}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Global Expansion Blueprint */}
      <section className="bg-gradient-to-br from-[#1C1A17] via-[#2A2621] to-[#1C1A17] text-[#FAF8F5] p-8 sm:p-12 rounded-3xl border border-[#3E3A34] shadow-2xl space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#D1B896]/20 text-[#D1B896] px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase mb-2">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Expansion Blueprint 2026–2027</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#FAF8F5]">
              Active Pan-India & Global Expansion Pipeline
            </h2>
            <p className="text-xs sm:text-sm text-[#D5CEBF] mt-1 max-w-2xl">
              Bringing physician-guided diagnostics, 4-hour cold-chain fulfillment, and immersive longevity clinics to India’s leading urban centers and international gateways.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              city: 'Bengaluru',
              timeline: 'Q3 2026',
              type: 'AI Diagnostics Center',
              status: 'Fit-out & Server Deployment',
              desc: 'Personalized metabolic trajectory modeling and predictive biometric AI.'
            },
            {
              city: 'Mumbai (BKC)',
              timeline: 'Q4 2026',
              type: 'Flagship Longevity Clinic',
              status: 'Real Estate Finalized',
              desc: 'Sensory boutique, physician health consultations, and biomarker analysis lounge.'
            },
            {
              city: 'Delhi-NCR (Aerocity)',
              timeline: 'Q4 2026',
              type: 'Rapid Cold-Chain Hub',
              status: 'Automation Setup',
              desc: '4-hour express cold-chain dispatch for North India and transatlantic air cargo.'
            },
            {
              city: 'Hyderabad (Genome Valley)',
              timeline: 'Q1 2027',
              type: 'Epigenetics Consortium',
              status: 'Regulatory Approval',
              desc: 'Collaborative clinical trials on cellular senescence and biological age reversal.'
            }
          ].map((node, idx) => (
            <div key={idx} className="bg-white/5 p-5 rounded-2xl border border-white/10 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#D1B896] font-mono">{node.timeline}</span>
                <span className="bg-[#48BB78]/20 text-[#48BB78] px-2 py-0.5 rounded-md text-[10px] font-semibold">
                  {node.status}
                </span>
              </div>
              <h4 className="font-serif text-lg text-[#FAF8F5]">
                {node.city}
              </h4>
              <span className="text-xs text-[#D1B896] font-medium block">
                {node.type}
              </span>
              <p className="text-xs text-[#A69E94] leading-relaxed">
                {node.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
