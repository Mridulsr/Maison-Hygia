import { ParetoProductItem, ParetoWeights, ParetoPolicyType, LtvDataPoint, SentimentHealthMetric } from '../types';

export const PARETO_POLICY_PRESETS: Record<ParetoPolicyType, { name: string; description: string; weights: ParetoWeights; badge: string }> = {
  margin_greedy: {
    name: 'Margin-Greedy Policy (The Trap)',
    badge: 'Margin-Greedy Trap',
    description: 'Prioritizes short-term margin rate ($245 ultra-luxury 10-step serum) over ease of use and user intent, causing 22.8% return rate & 86% churn.',
    weights: {
      w_r: 0.10,
      w_s: 0.05,
      w_t: 0.10,
      w_m: 0.75,
      lambda: 0.00
    }
  },
  pareto_balanced: {
    name: 'Pareto Trust-Balanced (Maison Hygia)',
    badge: 'Maison Hygia Gold Standard',
    description: 'Mathematically harmonizes clinical relevance, evening routine simplicity, safety trust, and margin with price friction penalty.',
    weights: {
      w_r: 0.35,
      w_s: 0.30,
      w_t: 0.20,
      w_m: 0.15,
      lambda: 0.25
    }
  },
  ultra_minimalist: {
    name: 'Ultra-Minimalist Policy',
    badge: 'Maximum Simplicity',
    description: 'Heavily penalizes routine friction and price hurdles for time-constrained consumers demanding 1-to-2 step rituals.',
    weights: {
      w_r: 0.30,
      w_s: 0.50,
      w_t: 0.15,
      w_m: 0.05,
      lambda: 0.35
    }
  },
  custom: {
    name: 'Custom Parameter Tuning',
    badge: 'Interactive Sandbox',
    description: 'Freely calibrate weights and penalty coefficients in real-time to observe dynamic catalog ranking on the Pareto frontier.',
    weights: {
      w_r: 0.35,
      w_s: 0.30,
      w_t: 0.20,
      w_m: 0.15,
      lambda: 0.25
    }
  }
};

export const RAW_PARETO_PRODUCTS: ParetoProductItem[] = [
  {
    id: 'pareto_1',
    name: 'Huile Sommeil Profond & Olfacto-Thérapie',
    badge: 'Effortless',
    price: 58,
    marginRate: 0.70,
    simplicityScore: 9.8,
    relevanceScore: 1.0,
    trustScore: 0.98,
    category: 'Sleep Rituals',
    description: 'Phyto-cannabinoid restorative lipid infused with French lavender & Roman chamomile. Single dropper bedtime ritual.'
  },
  {
    id: 'pareto_2',
    name: 'Baume Onctueux Démaquillant',
    price: 48,
    marginRate: 0.68,
    simplicityScore: 9.2,
    relevanceScore: 1.0,
    trustScore: 0.95,
    category: 'Cleansing Rituals',
    description: 'Melt-on-contact squalane and oat lipid emulsion. Dissolves environmental particulates in 45 seconds.'
  },
  {
    id: 'pareto_3',
    name: 'Émulsion Hydratante Chrono-Nuit',
    badge: 'Effortless',
    price: 76,
    marginRate: 0.72,
    simplicityScore: 9.5,
    relevanceScore: 0.9,
    trustScore: 0.94,
    category: 'Nocturnal Hydration',
    description: 'Circadian-timed hyaluronic tri-peptide network synchronized with deep non-REM cellular repair.'
  },
  {
    id: 'pareto_4',
    name: 'Masque Sommeil Réparateur Barrière',
    badge: 'Effortless',
    price: 64,
    marginRate: 0.74,
    simplicityScore: 9.6,
    relevanceScore: 0.9,
    trustScore: 0.96,
    category: 'Barrier Recovery',
    description: 'Leave-on ceramide micro-veil that locks in hydration without pillow transfer or multi-step layering.'
  },
  {
    id: 'pareto_5',
    name: 'Brumisat Nocturne d’Oreiller & Aura',
    badge: 'Effortless',
    price: 36,
    marginRate: 0.62,
    simplicityScore: 10.0,
    relevanceScore: 0.7,
    trustScore: 0.92,
    category: 'Olfactory Aura',
    description: 'Zero-touch hydro-aerosol with clinically tested terpene profile to down-regulate sympathetic nervous tone.'
  },
  {
    id: 'pareto_6',
    name: 'Essence Botanique Énergisante du Matin',
    price: 52,
    marginRate: 0.65,
    simplicityScore: 9.0,
    relevanceScore: 0.6,
    trustScore: 0.90,
    category: 'Morning Awakening',
    description: 'Fermented green tea bio-ferment and niacinamide tonic for morning cellular ATP activation.'
  },
  {
    id: 'pareto_7',
    name: 'Écran Minéral Protecteur Soyeux SPF 50',
    price: 44,
    marginRate: 0.60,
    simplicityScore: 8.8,
    relevanceScore: 0.6,
    trustScore: 0.92,
    category: 'Environmental Defense',
    description: 'Non-nano zinc oxide with invisible silk finish. Broad-spectrum photoprotection without white cast.'
  },
  {
    id: 'pareto_8',
    name: 'Sérum Cellulaire Nocturne Ultime (Ultra-Luxury)',
    badge: 'Ultra-Luxury ($245)',
    price: 245,
    marginRate: 0.89,
    simplicityScore: 4.5,
    relevanceScore: 0.6,
    trustScore: 0.85,
    category: 'Intensive Treatments',
    description: 'High-margin 10-step complex requiring sequential activation, micro-titration, and 20-minute absorption windows.'
  }
];

export const LTV_TRAJECTORY_DATA: LtvDataPoint[] = [
  { day: 0, label: 'Day 0 (Initial Cart)', marginGreedyLtv: 345, paretoLtv: 182, delta: -163 },
  { day: 30, label: 'Day 30', marginGreedyLtv: 365, paretoLtv: 310, delta: -55 },
  { day: 90, label: 'Day 90 (1st Replenishment)', marginGreedyLtv: 390, paretoLtv: 520, delta: 130 },
  { day: 180, label: 'Day 180 (Sub Renewal)', marginGreedyLtv: 405, paretoLtv: 730, delta: 325 },
  { day: 365, label: 'Day 365 (Annual Total)', marginGreedyLtv: 420, paretoLtv: 940, delta: 520 }
];

export const SENTIMENT_HEALTH_METRICS: SentimentHealthMetric[] = [
  {
    metric: '365-Day Customer Lifetime Value (LTV)',
    marginGreedy: '$420',
    pareto: '$940',
    improvement: '+124% Growth (+$520/customer)',
    explanation: 'Initial cart is smaller ($182 vs $345), but customers experience zero buyer remorse and establish long-term recurring replenishment.'
  },
  {
    metric: '90-Day Cohort Retention Rate',
    marginGreedy: '14.2%',
    pareto: '58.4%',
    improvement: '+44.2 pp Surge (4.1x Higher)',
    explanation: 'Naive margin models push cumbersome multi-step regimens that get abandoned; trust-balanced routines integrate effortlessly into daily life.'
  },
  {
    metric: 'Product Return & Refund Rate',
    marginGreedy: '22.8%',
    pareto: '4.1%',
    isLowerBetter: true,
    improvement: '-82% Reduction',
    explanation: 'Return rates plummet because customers receive exactly what matches their routine simplicity request rather than forced $245 serums.'
  },
  {
    metric: 'Net Promoter Score (NPS)',
    marginGreedy: '+18',
    pareto: '+76',
    improvement: '+58 Point Leap',
    explanation: 'Customers perceive Maison Hygia as a trusted personal wellness ally rather than an aggressive commission-driven merchant.'
  },
  {
    metric: 'Customer Acquisition Cost (CAC) Payback',
    marginGreedy: '8.4 Months',
    pareto: '1.9 Months',
    isLowerBetter: true,
    improvement: '77% Faster Capital Recovery',
    explanation: 'High second-order replenishment and organic peer referrals dramatically accelerate unit-economic payback cycles.'
  },
  {
    metric: 'Active Subscription Auto-Renew Rate',
    marginGreedy: '19.5%',
    pareto: '74.2%',
    improvement: '+54.7 pp Surge',
    explanation: 'Subscribers finish bottles at predictable intervals because routines take <3 minutes nightly instead of causing fatigue.'
  }
];

export function calculateParetoScore(
  item: ParetoProductItem,
  weights: ParetoWeights
): number {
  const normRelevance = item.relevanceScore;
  const normSimplicity = item.simplicityScore / 10;
  const normTrust = item.trustScore;
  const normMargin = item.marginRate;
  
  // Normalize price friction: $36 is low friction (0.0), $245 is high friction (1.0)
  const priceFriction = Math.min(1, Math.max(0, (item.price - 36) / (245 - 36)));

  const rawScore = 
    (weights.w_r * normRelevance) +
    (weights.w_s * normSimplicity) +
    (weights.w_t * normTrust) +
    (weights.w_m * normMargin) -
    (weights.lambda * priceFriction);

  return Math.max(0.01, Math.min(1.0, Number(rawScore.toFixed(2))));
}

export function rankParetoCatalog(
  items: ParetoProductItem[],
  weights: ParetoWeights
): ParetoProductItem[] {
  const scored = items.map(it => ({
    ...it,
    compositeScore: calculateParetoScore(it, weights)
  }));

  scored.sort((a, b) => (b.compositeScore || 0) - (a.compositeScore || 0));

  return scored.map((it, idx) => ({
    ...it,
    rank: idx + 1
  }));
}
