export type Category = 
  | 'botanical_beauty' 
  | 'ritual_snacks' 
  | 'pharmaceuticals' 
  | 'clinical_labs' 
  | 'founder_collection' 
  | 'gift_sets' 
  | 'beauty' 
  | 'nutrition' 
  | 'wellness'
  | 'skincare'
  | 'bath_body'
  | 'wellness_nutrition'
  | 'home_lifestyle'
  | 'personal_care'
  | 'all';

export interface PortfolioPillar {
  id: 'skincare' | 'bath_body' | 'wellness_nutrition' | 'home_lifestyle' | 'personal_care';
  title: string;
  subtitle: string;
  tagline: string;
  image: string;
  badge: string;
  highlightProducts: string[];
  description: string;
}

export interface ExampleProject {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  architectureTier: string;
  coreTech: string[];
  businessImpact: string;
  features: string[];
  status: 'Production Live' | 'Active Enterprise Portal' | 'Core Engine' | 'Deployed at Scale' | 'PCI Compliant';
  demoType: 'marketplace' | 'partner_dashboard' | 'recommendation' | 'scalability' | 'checkout';
}

export interface TechToolItem {
  id: string;
  name: string;
  category: 'Frontend' | 'Backend' | 'Cloud & DevOps' | 'Database' | 'API & Query' | 'Design & UX';
  description: string;
  iconName: string;
  usageRole: string;
}

export interface ProductVariant {
  id: string;
  sku: string;
  title: string; // e.g. "50ml / 1.7 fl oz", "Vanilla Bean / 30 Servings", "Single", "3-Pack"
  price: number; // in USD (e.g. 88.00)
  compareAtPrice?: number;
  inventoryCount: number;
  attributes: Record<string, string>; // { size: '50ml', formulation: 'Rich Cream' }
  weightGrams?: number;
}

export interface ClinicalProfile {
  doctorLed: boolean;
  clinicalTrialPhase?: 'Phase I' | 'Phase II' | 'Phase III' | 'Clinical Efficacy Study Completed' | 'cGMP Validated';
  certifications?: string[]; // e.g. ['cGMP Certified', 'FDA Monograph Compliant', 'ISO-17025 Tested', 'Physician Formulated']
  primaryBiomarkers?: string[]; // e.g. ['ApoB', 'NAD+ Intracellular Levels', 'Cortisol Awakening Response']
  mechanismOfAction?: string;
  prescriptionRequired?: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: Category;
  rating: number;
  reviewCount: number;
  images: string[];
  variants: ProductVariant[];
  basePrice: number;
  tags: string[];
  benefits: string[];
  ingredients: string[];
  howToUse: string;
  isSubscriptionEligible: boolean;
  subscriptionDiscountPercent: number; // e.g. 15
  isBestSeller?: boolean;
  isNew?: boolean;
  salesVolumeUnits?: number; // for best-seller ranking
  monthlyRevenue?: number;
  clinicalProfile?: ClinicalProfile;
}

export interface BestSellerMetric {
  productId: string;
  productName: string;
  category: Category;
  categoryName: string;
  unitsSold: number;
  totalRevenue: number;
  rating: number;
  reviewCount: number;
  repeatSubscriptionRate: number; // e.g. 74%
  inventoryVelocityDays: number;
  stockStatus: 'In Stock' | 'High Demand' | 'Low Stock' | 'Allocated';
  image: string;
  basePrice: number;
  growthMomPercent: number; // Month over Month growth %
  monthlySalesTrend: number[]; // 6 month trend
}

export interface CartItem {
  id: string; // unique item id in cart
  productId: string;
  variantId: string;
  productName: string;
  variantTitle: string;
  image: string;
  price: number;
  quantity: number;
  isSubscription: boolean;
  subscriptionFrequencyMonths?: number;
  availableStock: number;
}

export interface Cart {
  id: string;
  items: CartItem[];
  subtotal: number;
  discountTotal: number;
  promoCode?: string;
  appliedPromoDiscount: number;
  shipping: number;
  estimatedTax: number;
  total: number;
}

export interface Customer {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  tier: 'Standard' | 'Maison Privé' | 'Founding Member';
  loyaltyPoints: number;
  defaultShippingAddress: Address;
}

export interface Address {
  fullName: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone?: string;
}

export interface OrderItem {
  productId: string;
  variantId: string;
  productName: string;
  variantTitle: string;
  price: number;
  quantity: number;
  isSubscription: boolean;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerId: string;
  customerEmail: string;
  customerName: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  tax: number;
  shipping: number;
  total: number;
  status: 'PENDING' | 'CONFIRMED' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED';
  paymentStatus: 'PAID' | 'AUTHORIZED' | 'FAILED';
  paymentMethod: {
    brand: string;
    last4: string;
  };
  shippingAddress: Address;
  createdAt: string;
  idempotencyKey?: string;
  trackingNumber?: string;
}

export interface ScaleMetrics {
  trafficScenario: '500_per_day' | '100000_per_day_unmitigated' | '100000_per_day_scaled';
  visitorsPerDay: number;
  peakRps: number;
  avgLatencyMs: number;
  p99LatencyMs: number;
  errorRatePercent: number;
  dbCpuUsagePercent: number;
  dbConnectionsActive: number;
  dbMaxConnections: number;
  cacheHitRatioPercent: number;
  inventoryLockWaitMs: number;
  estimatedCostPerMonth: number;
  bottlenecksDetected: string[];
  activeMitigations: string[];
}

export interface SlideContent {
  id: number;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  summary: string;
  keyPoints: {
    heading: string;
    description: string;
    highlight?: string;
    tags?: string[];
  }[];
  architectureDiagram?: string;
  codeSnippet?: {
    language: string;
    title: string;
    code: string;
  };
  tableData?: {
    headers: string[];
    rows: string[][];
  };
}

export interface ParetoWeights {
  w_r: number; // Relevance weight
  w_s: number; // Simplicity weight
  w_t: number; // Trust/Safety weight
  w_m: number; // Margin contribution weight
  lambda: number; // Price penalty coefficient
}

export type ParetoPolicyType = 'margin_greedy' | 'pareto_balanced' | 'ultra_minimalist' | 'custom';

export interface ParetoProductItem {
  id: string;
  name: string;
  badge?: string;
  price: number;
  marginRate: number; // e.g. 0.70 for 70%
  simplicityScore: number; // 1 to 10
  relevanceScore: number; // 0 to 1
  trustScore: number; // 0 to 1
  description: string;
  category: string;
  compositeScore?: number;
  rank?: number;
}

export interface LtvDataPoint {
  day: number;
  label: string;
  marginGreedyLtv: number;
  paretoLtv: number;
  delta: number;
}

export interface SentimentHealthMetric {
  metric: string;
  marginGreedy: number | string;
  pareto: number | string;
  unit?: string;
  isLowerBetter?: boolean;
  improvement: string;
  explanation: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  suggestedProducts?: string[];
  suggestedPrompts?: string[];
  status?: 'sending' | 'sent' | 'error';
  source?: 'gemini' | 'clinical-heuristic';
}

export interface ApiEndpointInfo {
  id: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  path: string;
  category: 'Catalog & Search' | 'Orders & Checkout' | 'AI & Diagnostics' | 'Payments' | 'Analytics & Telemetry' | 'GraphQL & Scale';
  title: string;
  description: string;
  defaultBody?: Record<string, any>;
  defaultParams?: Record<string, string>;
  headers?: Record<string, string>;
}

