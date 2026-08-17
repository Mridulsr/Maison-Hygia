import React, { useState, useMemo } from 'react';
import { 
  Scale, 
  TrendingUp, 
  ShieldAlert, 
  Sparkles, 
  CheckCircle2, 
  Sliders, 
  RotateCcw, 
  ArrowUpRight, 
  AlertTriangle, 
  Info, 
  ChevronRight, 
  DollarSign, 
  HeartHandshake, 
  Flame, 
  Zap, 
  Code2, 
  Layers, 
  Copy, 
  Check, 
  UserCheck, 
  BarChart3 
} from 'lucide-react';
import { 
  PARETO_POLICY_PRESETS, 
  RAW_PARETO_PRODUCTS, 
  LTV_TRAJECTORY_DATA, 
  SENTIMENT_HEALTH_METRICS, 
  rankParetoCatalog, 
  calculateParetoScore 
} from '../data/paretoCaseStudyData';
import { ParetoPolicyType, ParetoWeights, ParetoProductItem } from '../types';

interface ParetoTrustOptimizationProps {
  onNavigateToStorefront?: () => void;
  onSelectProduct?: (productName: string) => void;
}

export const ParetoTrustOptimization: React.FC<ParetoTrustOptimizationProps> = ({
  onNavigateToStorefront,
  onSelectProduct
}) => {
  const [selectedPolicy, setSelectedPolicy] = useState<ParetoPolicyType>('pareto_balanced');
  const [customWeights, setCustomWeights] = useState<ParetoWeights>(PARETO_POLICY_PRESETS.pareto_balanced.weights);
  const [selectedProductInspect, setSelectedProductInspect] = useState<ParetoProductItem | null>(null);
  const [activePersona, setActivePersona] = useState<'busy_exec' | 'minimalist' | 'biohacker'>('busy_exec');
  const [copiedCode, setCopiedCode] = useState<boolean>(false);
  const [activeChartTab, setActiveChartTab] = useState<'ltv' | 'sentiment' | 'radar'>('ltv');

  // Handle Preset Selection
  const handlePolicyChange = (policy: ParetoPolicyType) => {
    setSelectedPolicy(policy);
    setCustomWeights(PARETO_POLICY_PRESETS[policy].weights);
  };

  // Handle manual weight adjust
  const handleWeightChange = (key: keyof ParetoWeights, value: number) => {
    setSelectedPolicy('custom');
    setCustomWeights(prev => ({
      ...prev,
      [key]: value
    }));
  };

  // Calculate live ranked catalog
  const rankedProducts = useMemo(() => {
    return rankParetoCatalog(RAW_PARETO_PRODUCTS, customWeights);
  }, [customWeights]);

  // Persona scenarios
  const personaScenarios = {
    busy_exec: {
      name: 'Stressed Corporate Executive',
      goal: 'Explicitly asked for an effortless <5 min evening winddown routine',
      marginGreedyPick: {
        item: 'Sérum Cellulaire Nocturne Ultime (Ultra-Luxury)',
        price: '$245',
        steps: '10-Step Sequential Layering',
        margin: '89% Gross Margin',
        outcome: 'Abandoned on Day 4 due to complexity; returned for full refund on Day 12. Negative review left on Reddit.'
      },
      paretoPick: {
        item: 'Huile Sommeil Profond & Olfacto-Thérapie + Brumisat Oreiller',
        price: '$94 total',
        steps: '2-Step Effortless Night Ritual',
        margin: '68% Margin ($64)',
        outcome: 'Completed every night; 90-day auto-replenishment subscribed; shared with 3 executive colleagues (NPS +100).'
      }
    },
    minimalist: {
      name: 'Sensitive Skin Minimalist',
      goal: 'Wants single non-reactive barrier repair cream with zero fragrance',
      marginGreedyPick: {
        item: '12-Piece Multi-Acid Transformation System',
        price: '$380',
        steps: 'Complex chemical titration schedule',
        margin: '91% Gross Margin',
        outcome: 'Barrier compromised; $380 refund requested; CAC wasted.'
      },
      paretoPick: {
        item: 'Émulsion Hydratante Chrono-Nuit (Effortless)',
        price: '$76',
        steps: '1-Step Single Dispense Veil',
        margin: '72% Margin',
        outcome: 'Skin barrier restored; retained for 18 consecutive months.'
      }
    },
    biohacker: {
      name: 'Longevity & Metabolic Optimizer',
      goal: 'Requests pure bioavailability with documented biomarkers',
      marginGreedyPick: {
        item: 'Proprietary Mystery Longevity Elixir (Unvalidated)',
        price: '$290',
        steps: 'High-markup proprietary blend',
        margin: '93% Gross Margin',
        outcome: 'Suspicious of lack of COA; cancelled after 1 month.'
      },
      paretoPick: {
        item: 'Liposomal β-NMN Cellular Longevity Complex (99.8% Pure)',
        price: '$145',
        steps: 'CLIA Verified & Clinical Monograph',
        margin: '66% Margin',
        outcome: 'Annual subscriber; joined Hygia Clinic 54-biomarker longitudinal study.'
      }
    }
  };

  const currentScenario = personaScenarios[activePersona];

  const codeSnippet = `/**
 * Maison Hygia - Pareto Multi-Objective Recommendation Scoring
 * Resolves the "Margin Bias Trap" by penalizing friction & rewarding routine ease
 */
export function computeParetoScore(
  item: CatalogProduct,
  weights: { w_r: number; w_s: number; w_t: number; w_m: number; lambda: number }
): number {
  const normRelevance  = item.relevanceVectorDotProduct; // [0..1]
  const normSimplicity = item.simplicityScore / 10.0;     // [0..1] e.g. 9.8 -> 0.98
  const normTrust      = item.clinicalSafetyRating;       // [0..1]
  const normMargin     = item.grossMarginRate;            // [0..1] e.g. 0.70
  
  // Exponential Price Friction Penalty for mismatch above user target
  const priceFriction = Math.min(1.0, Math.max(0.0, (item.price - 36) / (245 - 36)));

  const compositeScore = 
    (weights.w_r * normRelevance) +
    (weights.w_s * normSimplicity) +
    (weights.w_t * normTrust) +
    (weights.w_m * normMargin) -
    (weights.lambda * priceFriction);

  return Math.max(0.0, Math.min(1.0, compositeScore));
}`;

  const copyCode = () => {
    navigator.clipboard.writeText(codeSnippet);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="space-y-12 pb-24 animate-fadeIn">
      {/* 1. Header & Context Banner */}
      <section className="bg-gradient-to-br from-[#1C1A17] via-[#26221D] to-[#1C1A17] text-[#FAF8F5] p-8 sm:p-12 rounded-3xl border border-[#3E3A34] shadow-2xl relative overflow-hidden space-y-6">
        <div className="relative z-10 space-y-4 max-w-4xl">
          <div className="inline-flex items-center gap-2 bg-[#D1B896]/20 text-[#D1B896] px-3.5 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase border border-[#D1B896]/30">
            <Scale className="w-3.5 h-3.5" />
            <span>Case Study 3 • Trust & Business Optimization</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl text-[#FAF8F5] leading-tight tracking-tight">
            Eliminating the <span className="italic text-[#D1B896]">Margin Bias Trap</span>
          </h1>

          <p className="text-[#D5CEBF] text-sm sm:text-base leading-relaxed">
            Why naive margin-maximizing AI recommendation models destroy customer lifetime value, and how Maison Hygia’s multi-objective Pareto scoring aligns consumer relevance, routine simplicity, and sustainable profitability.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2 text-xs">
            <span className="bg-white/10 px-3 py-1 rounded-full text-[#D1B896] border border-white/10">
              Pareto Frontier Re-Ranking
            </span>
            <span className="bg-white/10 px-3 py-1 rounded-full text-[#E5E0D5] border border-white/10">
              +124% 365-Day LTV
            </span>
            <span className="bg-white/10 px-3 py-1 rounded-full text-[#E5E0D5] border border-white/10">
              -82% Return Rate
            </span>
            <span className="bg-white/10 px-3 py-1 rounded-full text-[#E5E0D5] border border-white/10">
              NPS +76 vs +18
            </span>
          </div>
        </div>

        {/* Decorative background glow */}
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#C5A880]/10 rounded-full blur-3xl pointer-events-none" />
      </section>

      {/* 2. Three Core Architectural Pillars */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Pillar 1: The Margin Bias Trap */}
        <div className="bg-[#FAF8F5] border border-[#E7E2D8] p-6 sm:p-8 rounded-3xl shadow-sm flex flex-col justify-between space-y-4 hover:border-[#8C6D46] transition-all">
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-[#B91C1C]/10 text-[#B91C1C] flex items-center justify-center font-bold">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div className="text-xs uppercase font-bold tracking-widest text-[#B91C1C]">The Margin Bias Trap</div>
            <h3 className="font-serif text-xl text-[#1C1A17]">Why Margin-Greedy Fails</h3>
            <p className="text-xs text-[#6A6356] leading-relaxed">
              When AI prioritizes high-margin items (e.g. pushing a <strong>$245 10-step serum</strong>), it violates the customer’s explicit request for an effortless evening routine, leading to sticker shock, routine fatigue, and high return rates.
            </p>
          </div>
          <div className="bg-[#FAF8F5] border border-[#E7E2D8] p-3.5 rounded-2xl text-[11px] text-[#B91C1C] font-mono">
            ⚠️ 22.8% return rate & 86% churn at Day 90
          </div>
        </div>

        {/* Pillar 2: Multi-Objective Scoring */}
        <div className="bg-[#FAF8F5] border-2 border-[#8C6D46] p-6 sm:p-8 rounded-3xl shadow-md flex flex-col justify-between space-y-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-[#8C6D46] text-[#FAF8F5] text-[9px] uppercase tracking-widest px-3 py-1 font-bold rounded-bl-xl">
            Maison Hygia Core
          </div>
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-[#8C6D46]/10 text-[#8C6D46] flex items-center justify-center font-bold">
              <Scale className="w-5 h-5" />
            </div>
            <div className="text-xs uppercase font-bold tracking-widest text-[#8C6D46]">Multi-Objective Scoring</div>
            <h3 className="font-serif text-xl text-[#1C1A17]">The Pareto Formulation</h3>
            <div className="bg-[#F4F1EB] p-3 rounded-xl border border-[#DFD9CE] font-mono text-[11px] text-[#1C1A17] overflow-x-auto">
              Score = w<sub>r</sub>·Rel + w<sub>s</sub>·Simp + w<sub>t</sub>·Trust + w<sub>m</sub>·Margin - λ·PricePenalty
            </div>
            <p className="text-xs text-[#6A6356] leading-relaxed">
              Penalizes complexity and price friction while rewarding active biochemical match and regulatory safety.
            </p>
          </div>
          <div className="bg-[#3A5A40]/10 border border-[#3A5A40]/30 p-3.5 rounded-2xl text-[11px] text-[#3A5A40] font-medium">
            ✓ Balances ease of routine with viable product unit economics
          </div>
        </div>

        {/* Pillar 3: The Long-Term Outcome */}
        <div className="bg-[#FAF8F5] border border-[#E7E2D8] p-6 sm:p-8 rounded-3xl shadow-sm flex flex-col justify-between space-y-4 hover:border-[#8C6D46] transition-all">
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-[#2F6B3D]/10 text-[#2F6B3D] flex items-center justify-center font-bold">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div className="text-xs uppercase font-bold tracking-widest text-[#2F6B3D]">The Long-Term Outcome</div>
            <h3 className="font-serif text-xl text-[#1C1A17]">+124% 365-Day LTV</h3>
            <p className="text-xs text-[#6A6356] leading-relaxed">
              While initial cart value is lower ($182 vs $345), customer 90-day retention surges from <strong>14% to 58%</strong>, yielding more than double the annual customer lifetime value.
            </p>
          </div>
          <div className="bg-[#2F6B3D]/10 border border-[#2F6B3D]/30 p-3.5 rounded-2xl text-[11px] text-[#2F6B3D] font-mono">
            📈 $940 vs $420 cumulative annual net value
          </div>
        </div>
      </section>

      {/* 3. Live Multi-Objective Weight Simulator */}
      <section className="bg-white border border-[#E7E2D8] rounded-3xl p-6 sm:p-10 shadow-lg space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-[#E7E2D8] pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-[#8C6D46]">
              <Sliders className="w-4 h-4" />
              <span>Interactive Calibration Sandbox</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#1C1A17]">
              Live Multi-Objective Weight Simulator
            </h2>
            <p className="text-xs sm:text-sm text-[#7A7265]">
              Adjust weights in real-time or select a policy preset to witness dynamic catalog re-ranking on the Pareto frontier.
            </p>
          </div>

          {/* Policy Preset Selector Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            {(Object.keys(PARETO_POLICY_PRESETS) as ParetoPolicyType[]).map(key => {
              const preset = PARETO_POLICY_PRESETS[key];
              const isSelected = selectedPolicy === key;
              return (
                <button
                  key={key}
                  onClick={() => handlePolicyChange(key)}
                  className={`px-4 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer ${
                    isSelected
                      ? key === 'margin_greedy'
                        ? 'bg-[#B91C1C] text-white shadow-md'
                        : 'bg-[#1C1A17] text-[#FAF8F5] shadow-md'
                      : 'bg-[#F4F1EB] text-[#5A5348] hover:bg-[#EAE5DB]'
                  }`}
                >
                  {preset.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sliders Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 p-6 rounded-2xl bg-[#FAF8F5] border border-[#E7E2D8]">
          {/* w_r */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-[#1C1A17] font-mono">w_r: Relevance</label>
              <span className="text-xs font-mono font-bold text-[#8C6D46]">{customWeights.w_r.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={customWeights.w_r}
              onChange={e => handleWeightChange('w_r', parseFloat(e.target.value))}
              className="w-full accent-[#8C6D46] cursor-pointer"
            />
            <p className="text-[10px] text-[#7A7265] leading-snug">
              Weight for skin & sleep need alignment.
            </p>
          </div>

          {/* w_s */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-[#1C1A17] font-mono">w_s: Simplicity</label>
              <span className="text-xs font-mono font-bold text-[#8C6D46]">{customWeights.w_s.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={customWeights.w_s}
              onChange={e => handleWeightChange('w_s', parseFloat(e.target.value))}
              className="w-full accent-[#8C6D46] cursor-pointer"
            />
            <p className="text-[10px] text-[#7A7265] leading-snug">
              Favors low-friction, effortless application.
            </p>
          </div>

          {/* w_t */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-[#1C1A17] font-mono">w_t: Trust/Safety</label>
              <span className="text-xs font-mono font-bold text-[#8C6D46]">{customWeights.w_t.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={customWeights.w_t}
              onChange={e => handleWeightChange('w_t', parseFloat(e.target.value))}
              className="w-full accent-[#8C6D46] cursor-pointer"
            />
            <p className="text-[10px] text-[#7A7265] leading-snug">
              Rewards clean clinical proof & compliance.
            </p>
          </div>

          {/* w_m */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-[#1C1A17] font-mono">w_m: Margin</label>
              <span className={`text-xs font-mono font-bold ${customWeights.w_m > 0.4 ? 'text-[#B91C1C]' : 'text-[#8C6D46]'}`}>
                {customWeights.w_m.toFixed(2)}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={customWeights.w_m}
              onChange={e => handleWeightChange('w_m', parseFloat(e.target.value))}
              className="w-full accent-[#8C6D46] cursor-pointer"
            />
            <p className="text-[10px] text-[#7A7265] leading-snug">
              Gross margin contribution coefficient.
            </p>
          </div>

          {/* lambda */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-[#1C1A17] font-mono">λ: Price Penalty</label>
              <span className="text-xs font-mono font-bold text-[#8C6D46]">{customWeights.lambda.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={customWeights.lambda}
              onChange={e => handleWeightChange('lambda', parseFloat(e.target.value))}
              className="w-full accent-[#8C6D46] cursor-pointer"
            />
            <p className="text-[10px] text-[#7A7265] leading-snug">
              Penalizes luxury price mismatch friction.
            </p>
          </div>
        </div>

        {/* Live Re-Ranked Catalog Output Table */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h3 className="font-serif text-xl text-[#1C1A17] flex items-center gap-2">
              <span>Live Re-Ranked Catalog Output</span>
              <span className="text-xs font-sans text-[#7A7265] font-normal">(Top to Bottom recommendation sequence)</span>
            </h3>

            <div className="inline-flex items-center gap-2 text-xs font-mono bg-[#F4F1EB] px-3 py-1 rounded-full text-[#5A5348] border border-[#DFD9CE]">
              <span>Policy State:</span>
              <span className="font-bold text-[#1C1A17] uppercase">{selectedPolicy}</span>
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#E7E2D8] bg-white shadow-sm">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF8F5] text-[#7A7265] uppercase text-[10px] tracking-wider border-b border-[#E7E2D8]">
                <tr>
                  <th className="py-3.5 px-4 font-semibold w-16">Rank</th>
                  <th className="py-3.5 px-4 font-semibold">Product</th>
                  <th className="py-3.5 px-4 font-semibold">Price</th>
                  <th className="py-3.5 px-4 font-semibold">Margin Rate</th>
                  <th className="py-3.5 px-4 font-semibold">Simplicity (1-10)</th>
                  <th className="py-3.5 px-4 font-semibold">Relevance</th>
                  <th className="py-3.5 px-4 font-semibold text-right">Composite Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7E2D8]">
                {rankedProducts.map(item => {
                  const isTopRanked = item.rank === 1;
                  const isTrapItem = item.id === 'pareto_8';
                  return (
                    <tr 
                      key={item.id}
                      onClick={() => setSelectedProductInspect(item)}
                      className={`hover:bg-[#F9F7F2] transition-colors cursor-pointer ${
                        isTopRanked ? 'bg-[#FAF6EE]/80 font-medium' : ''
                      }`}
                    >
                      {/* Rank */}
                      <td className="py-4 px-4">
                        <span className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold font-mono ${
                          item.rank === 1
                            ? 'bg-[#1C1A17] text-[#FAF8F5]'
                            : item.rank === 2
                            ? 'bg-[#C5A880] text-[#1C1A17]'
                            : item.rank === 3
                            ? 'bg-[#E5E0D5] text-[#1C1A17]'
                            : 'bg-[#F4F1EB] text-[#7A7265]'
                        }`}>
                          #{item.rank}
                        </span>
                      </td>

                      {/* Product Name & Badges */}
                      <td className="py-4 px-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className={`font-medium ${isTopRanked ? 'text-[#1C1A17] font-semibold' : 'text-[#2C2723]'}`}>
                              {item.name}
                            </span>
                            {item.badge && (
                              <span className={`text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full ${
                                item.badge === 'Effortless'
                                  ? 'bg-[#3A5A40]/10 text-[#3A5A40] border border-[#3A5A40]/20'
                                  : 'bg-[#B91C1C]/10 text-[#B91C1C] border border-[#B91C1C]/20'
                              }`}>
                                {item.badge}
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] text-[#7A7265] max-w-md line-clamp-1">
                            {item.description}
                          </div>
                        </div>
                      </td>

                      {/* Price */}
                      <td className="py-4 px-4 font-mono font-medium text-[#1C1A17]">
                        ${item.price}
                      </td>

                      {/* Margin Rate */}
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[#5A5348]">{(item.marginRate * 100).toFixed(0)}%</span>
                          <div className="w-12 h-1.5 rounded-full bg-[#EFECE6] overflow-hidden">
                            <div 
                              className={`h-full ${item.marginRate > 0.8 ? 'bg-[#B91C1C]' : 'bg-[#8C6D46]'}`}
                              style={{ width: `${item.marginRate * 100}%` }}
                            />
                          </div>
                        </div>
                      </td>

                      {/* Simplicity */}
                      <td className="py-4 px-4">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-mono font-medium ${
                          item.simplicityScore >= 9.0
                            ? 'bg-[#3A5A40]/10 text-[#3A5A40]'
                            : item.simplicityScore <= 5.0
                            ? 'bg-[#B91C1C]/10 text-[#B91C1C]'
                            : 'bg-[#FAF8F5] text-[#5A5348]'
                        }`}>
                          {item.simplicityScore.toFixed(1)} / 10
                        </span>
                      </td>

                      {/* Relevance */}
                      <td className="py-4 px-4 font-mono text-[#5A5348]">
                        {item.relevanceScore.toFixed(1)}
                      </td>

                      {/* Composite Score */}
                      <td className="py-4 px-4 text-right">
                        <div className="inline-flex flex-col items-end">
                          <span className={`font-mono text-sm font-bold ${
                            isTopRanked ? 'text-[#8C6D46]' : 'text-[#1C1A17]'
                          }`}>
                            {(item.compositeScore || 0).toFixed(2)}
                          </span>
                          <div className="w-16 h-1.5 rounded-full bg-[#EFECE6] overflow-hidden mt-1">
                            <div 
                              className="h-full bg-[#8C6D46]"
                              style={{ width: `${(item.compositeScore || 0) * 100}%` }}
                            />
                          </div>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Dynamic Insight Banner */}
          <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E7E2D8] flex items-start gap-3 text-xs text-[#5A5348]">
            <Info className="w-4 h-4 text-[#8C6D46] shrink-0 mt-0.5" />
            <div>
              <strong>Current Policy Outcome: </strong>
              {selectedPolicy === 'margin_greedy' ? (
                <span className="text-[#B91C1C]">
                  Under the Margin-Greedy policy, the <strong>$245 10-step serum is promoted to Rank #1</strong> purely due to its 89% gross margin rate. This creates immediate routine friction, leading to 22.8% product returns and 86% 90-day churn.
                </span>
              ) : selectedPolicy === 'pareto_balanced' ? (
                <span className="text-[#2F6B3D]">
                  Maison Hygia’s Pareto Trust-Balanced policy ranks the <strong>Huile Sommeil Profond ($58, 9.8/10 ease) at Rank #1</strong> and pushes the $245 complex serum down to Rank #8, protecting the client's evening peace and driving a <strong>+124% surge in 365-day cumulative LTV</strong>.
                </span>
              ) : (
                <span>
                  Simplicity and price friction penalties dominate the scoring vector, elevating zero-touch and rapid 1-step rituals to the top of the recommendation hierarchy.
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 4. 365-Day Cumulative LTV Trajectory & Comparative Graph */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: LTV Trajectory Chart */}
        <div className="bg-white border border-[#E7E2D8] rounded-3xl p-6 sm:p-8 shadow-sm space-y-6 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase font-bold tracking-widest text-[#8C6D46]">
                Financial Architecture
              </span>
              <span className="bg-[#2F6B3D]/10 text-[#2F6B3D] font-bold text-xs px-3 py-1 rounded-full border border-[#2F6B3D]/20">
                +$520 LTV Advantage
              </span>
            </div>
            <h3 className="font-serif text-2xl text-[#1C1A17]">
              365-Day Cumulative LTV Trajectory
            </h3>
            <p className="text-xs text-[#7A7265]">
              Trust-Balanced vs Margin-Greedy Recommendation Policy over 12 months.
            </p>
          </div>

          {/* Visual Milestone Progress Bars */}
          <div className="space-y-4 py-2">
            {LTV_TRAJECTORY_DATA.map(pt => {
              const maxLtv = 1000;
              const mgWidth = (pt.marginGreedyLtv / maxLtv) * 100;
              const paretoWidth = (pt.paretoLtv / maxLtv) * 100;
              const isParetoWinning = pt.paretoLtv > pt.marginGreedyLtv;

              return (
                <div key={pt.day} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#1C1A17]">{pt.label}</span>
                    <div className="flex items-center gap-3 font-mono">
                      <span className="text-[#B91C1C] text-[11px]">MG: ${pt.marginGreedyLtv}</span>
                      <span className="text-[#2F6B3D] font-bold text-xs">Pareto: ${pt.paretoLtv}</span>
                    </div>
                  </div>

                  {/* Dual Bar */}
                  <div className="space-y-1">
                    {/* Pareto Bar */}
                    <div className="h-3 rounded-full bg-[#EFECE6] overflow-hidden">
                      <div 
                        className="h-full bg-[#8C6D46] rounded-full transition-all duration-500"
                        style={{ width: `${paretoWidth}%` }}
                      />
                    </div>
                    {/* Margin Greedy Bar */}
                    <div className="h-2 rounded-full bg-[#EFECE6] overflow-hidden opacity-60">
                      <div 
                        className="h-full bg-[#B91C1C] rounded-full transition-all duration-500"
                        style={{ width: `${mgWidth}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Explanatory Callout */}
          <div className="bg-[#FAF8F5] p-4 rounded-2xl border border-[#E7E2D8] text-xs text-[#5A5348] space-y-1">
            <p className="font-semibold text-[#1C1A17]">Key Econometric Finding:</p>
            <p className="leading-relaxed">
              Margin-greedy policies yield high initial carts ($345) but suffer severe churn due to buyer regret. Trust-balanced discovery achieves sustainable recurring replenishment and +58% 90-day retention.
            </p>
          </div>
        </div>

        {/* Right: Operational & Sentiment Health Metrics */}
        <div className="bg-white border border-[#E7E2D8] rounded-3xl p-6 sm:p-8 shadow-sm space-y-6 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase font-bold tracking-widest text-[#2F6B3D]">
                Customer Health
              </span>
              <span className="bg-[#FAF8F5] text-[#1C1A17] font-bold text-xs px-3 py-1 rounded-full border border-[#E7E2D8]">
                NPS +76 vs +18
              </span>
            </div>
            <h3 className="font-serif text-2xl text-[#1C1A17]">
              Operational & Sentiment Health
            </h3>
            <p className="text-xs text-[#7A7265]">
              Conversion, Returns, Retention & NPS comparison.
            </p>
          </div>

          {/* Metric Comparison Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {SENTIMENT_HEALTH_METRICS.slice(0, 4).map((m, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E7E2D8] space-y-2">
                <div className="text-[11px] font-semibold text-[#7A7265]">{m.metric}</div>
                <div className="flex items-baseline justify-between">
                  <div className="text-lg font-serif font-bold text-[#2F6B3D]">{m.pareto}</div>
                  <div className="text-xs font-mono text-[#B91C1C] line-through">{m.marginGreedy}</div>
                </div>
                <div className="text-[10px] font-bold text-[#8C6D46] bg-[#C5A880]/10 px-2 py-0.5 rounded inline-block">
                  {m.improvement}
                </div>
                <p className="text-[10px] text-[#6A6356] leading-tight pt-1">
                  {m.explanation}
                </p>
              </div>
            ))}
          </div>

          {/* Bottom Summary Pill */}
          <div className="bg-[#3A5A40]/10 border border-[#3A5A40]/30 p-4 rounded-2xl text-xs text-[#3A5A40]">
            <strong>Zero Fatigue Advantage: </strong>
            Return rates plummet from 22.8% to 4.1% because customers actually use and finish their 3-step routine rather than abandoning a cumbersome 10-step regimen.
          </div>
        </div>
      </section>

      {/* 5. Persona Simulation Sandbox (Live User Scenarios) */}
      <section className="bg-[#FAF8F5] border border-[#E7E2D8] rounded-3xl p-6 sm:p-10 shadow-sm space-y-6">
        <div className="space-y-2">
          <div className="text-xs uppercase font-bold tracking-widest text-[#8C6D46]">
            Real-World Validation
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl text-[#1C1A17]">
            Persona Scenario Simulation
          </h3>
          <p className="text-xs sm:text-sm text-[#7A7265]">
            Select a consumer archetype to see how naive margin models trigger churn vs how Pareto AI drives trust.
          </p>
        </div>

        {/* Persona Selectors */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'busy_exec', label: '1. Stressed Executive (5-Min Winddown)' },
            { id: 'minimalist', label: '2. Sensitive Skin Minimalist' },
            { id: 'biohacker', label: '3. Longevity & Biomarker Optimizer' }
          ].map(p => (
            <button
              key={p.id}
              onClick={() => setActivePersona(p.id as any)}
              className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer ${
                activePersona === p.id
                  ? 'bg-[#1C1A17] text-[#FAF8F5] shadow-sm'
                  : 'bg-white text-[#5A5348] border border-[#DFD9CE] hover:bg-[#EFECE6]'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* Scenario Card */}
        <div className="bg-white border border-[#E7E2D8] rounded-2xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Margin-Greedy Trap Box */}
          <div className="p-5 rounded-2xl bg-[#FFF5F5] border border-[#FECACA] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase font-bold text-[#B91C1C] flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Margin-Greedy AI Output</span>
              </span>
              <span className="text-xs font-mono font-bold text-[#B91C1C]">{currentScenario.marginGreedyPick.price}</span>
            </div>
            <h4 className="font-serif text-base font-semibold text-[#1C1A17]">
              {currentScenario.marginGreedyPick.item}
            </h4>
            <div className="text-xs text-[#7A7265] space-y-1 font-mono text-[11px]">
              <div>• Cadence: {currentScenario.marginGreedyPick.steps}</div>
              <div>• Margin: {currentScenario.marginGreedyPick.margin}</div>
            </div>
            <div className="p-3 rounded-xl bg-white/80 border border-[#FECACA] text-xs text-[#B91C1C] leading-relaxed">
              <strong>Outcome: </strong>{currentScenario.marginGreedyPick.outcome}
            </div>
          </div>

          {/* Pareto Trust Box */}
          <div className="p-5 rounded-2xl bg-[#F4F9F4] border border-[#BBF7D0] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase font-bold text-[#2F6B3D] flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Pareto Trust-Balanced Output</span>
              </span>
              <span className="text-xs font-mono font-bold text-[#2F6B3D]">{currentScenario.paretoPick.price}</span>
            </div>
            <h4 className="font-serif text-base font-semibold text-[#1C1A17]">
              {currentScenario.paretoPick.item}
            </h4>
            <div className="text-xs text-[#7A7265] space-y-1 font-mono text-[11px]">
              <div>• Cadence: {currentScenario.paretoPick.steps}</div>
              <div>• Margin: {currentScenario.paretoPick.margin}</div>
            </div>
            <div className="p-3 rounded-xl bg-white/80 border border-[#BBF7D0] text-xs text-[#2F6B3D] leading-relaxed">
              <strong>Outcome: </strong>{currentScenario.paretoPick.outcome}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Technical Implementation & Algorithm Code Card */}
      <section className="bg-[#1C1A17] text-[#FAF8F5] rounded-3xl p-6 sm:p-10 border border-[#3E3A34] shadow-2xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#3E3A34] pb-6">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-[#D1B896]">
              <Code2 className="w-4 h-4" />
              <span>Production Algorithm Implementation</span>
            </div>
            <h3 className="font-serif text-2xl text-[#FAF8F5]">
              Pareto Scoring Engine Code
            </h3>
          </div>

          <button
            onClick={copyCode}
            className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-[#FAF8F5] border border-white/20 text-xs font-semibold tracking-wider uppercase transition-all flex items-center gap-2 cursor-pointer w-fit"
          >
            {copiedCode ? <Check className="w-3.5 h-3.5 text-[#3A5A40]" /> : <Copy className="w-3.5 h-3.5 text-[#D1B896]" />}
            <span>{copiedCode ? 'Copied to Clipboard' : 'Copy Algorithm'}</span>
          </button>
        </div>

        <div className="bg-[#121110] p-4 sm:p-6 rounded-2xl border border-[#2D2A26] overflow-x-auto">
          <pre className="font-mono text-xs text-[#D5CEBF] leading-relaxed">
            <code>{codeSnippet}</code>
          </pre>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-xs text-[#A69E94]">
          <div className="bg-white/5 p-4 rounded-xl border border-white/5 space-y-1">
            <span className="font-bold text-[#D1B896] block">Zero Cold-Start Latency</span>
            <p className="text-[11px]">Runs at sub-1.2ms inference time per session on Cloudflare Edge Worker.</p>
          </div>
          <div className="bg-white/5 p-4 rounded-xl border border-white/5 space-y-1">
            <span className="font-bold text-[#D1B896] block">Convex Optimization</span>
            <p className="text-[11px]">Guarantees strict Pareto optimality between merchant margin and user friction.</p>
          </div>
          <div className="bg-white/5 p-4 rounded-xl border border-white/5 space-y-1">
            <span className="font-bold text-[#D1B896] block">A/B Testing Telemetry</span>
            <p className="text-[11px]">Live tracking against Shopify / Commerce Layer cart events & post-order returns.</p>
          </div>
        </div>
      </section>
    </div>
  );
};
