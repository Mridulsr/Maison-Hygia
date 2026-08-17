import React, { useState } from 'react';
import { BEST_SELLER_METRICS } from '../data/catalog';
import { Product, ProductVariant, BestSellerMetric, Category } from '../types';
import { 
  TrendingUp, 
  Award, 
  DollarSign, 
  Package, 
  RefreshCw, 
  Sparkles, 
  ArrowUpRight, 
  ShoppingBag, 
  Star, 
  Activity, 
  FlaskConical, 
  CheckCircle2, 
  Zap,
  BarChart3,
  Layers,
  ChevronRight,
  Eye,
  Percent
} from 'lucide-react';

interface BestSellersDashboardProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, variant: ProductVariant, isSubscription: boolean) => void;
  onNavigateToPharmaceuticals: () => void;
}

export const BestSellersDashboard: React.FC<BestSellersDashboardProps> = ({
  products,
  onSelectProduct,
  onAddToCart,
  onNavigateToPharmaceuticals
}) => {
  const [selectedDivision, setSelectedDivision] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'revenue' | 'units' | 'growth' | 'retention' | 'rating'>('revenue');
  const [timeRange, setTimeRange] = useState<'30d' | 'quarter' | 'ytd'>('quarter');

  // Filtered & Sorted Best Sellers
  const filteredMetrics = BEST_SELLER_METRICS.filter(item => {
    if (selectedDivision === 'all') return true;
    if (selectedDivision === 'botanical_beauty') return item.category === 'botanical_beauty';
    if (selectedDivision === 'ritual_snacks') return item.category === 'ritual_snacks';
    if (selectedDivision === 'pharmaceuticals') return item.category === 'pharmaceuticals';
    if (selectedDivision === 'founder_collection') return item.category === 'founder_collection';
    return true;
  }).sort((a, b) => {
    if (sortBy === 'revenue') return b.totalRevenue - a.totalRevenue;
    if (sortBy === 'units') return b.unitsSold - a.unitsSold;
    if (sortBy === 'growth') return b.growthMomPercent - a.growthMomPercent;
    if (sortBy === 'retention') return b.repeatSubscriptionRate - a.repeatSubscriptionRate;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0;
  });

  // Calculate totals
  const totalRevenue = BEST_SELLER_METRICS.reduce((acc, it) => acc + it.totalRevenue, 0);
  const totalUnits = BEST_SELLER_METRICS.reduce((acc, it) => acc + it.unitsSold, 0);
  const avgRetention = (BEST_SELLER_METRICS.reduce((acc, it) => acc + it.repeatSubscriptionRate, 0) / BEST_SELLER_METRICS.length).toFixed(1);

  // Division breakdowns based on timeframe (Botanical Beauty is dominant flagship revenue driver)
  const timeframeData = {
    '30d': {
      total: 1.80,
      beauty: { pct: 63, rev: '$1.13M' },
      pharma: { pct: 18, rev: '$324K' },
      sets: { pct: 12, rev: '$216K' },
      snacks: { pct: 7, rev: '$126K' }
    },
    'quarter': {
      total: 17.24,
      beauty: { pct: 63, rev: '$10.80M' },
      pharma: { pct: 18, rev: '$3.07M' },
      sets: { pct: 12, rev: '$2.14M' },
      snacks: { pct: 7, rev: '$1.23M' }
    },
    'ytd': {
      total: 32.00,
      beauty: { pct: 64, rev: '$20.48M' },
      pharma: { pct: 18, rev: '$5.76M' },
      sets: { pct: 12, rev: '$3.84M' },
      snacks: { pct: 6, rev: '$1.92M' }
    }
  };

  const currentTF = timeframeData[timeRange];
  const beautyPct = currentTF.beauty.pct;
  const pharmaPct = currentTF.pharma.pct;
  const snacksPct = currentTF.snacks.pct;
  const setsPct = currentTF.sets.pct;

  return (
    <div className="space-y-12 pb-24 animate-fadeIn">
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-[#1C1A17] via-[#2A2621] to-[#1C1A17] text-[#FAF8F5] p-8 sm:p-12 rounded-3xl border border-[#3E3A34] shadow-2xl relative overflow-hidden">
        {/* Subtle Decorative Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#C5A880]/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#4A7C59]/10 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20"></div>

        <div className="relative z-10 max-w-4xl space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#FAF8F5]/10 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase text-[#D1B896] border border-[#FAF8F5]/15">
            <Award className="w-3.5 h-3.5" />
            <span>Maison Hygia Executive Intelligence & Commerce Suite</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-light tracking-tight text-[#FAF8F5] leading-tight">
            Best-Selling Products & <br className="hidden sm:inline" />
            <span className="italic font-normal text-[#D1B896]">Bounty Commerce Velocity</span>
          </h1>

          <p className="text-[#D5CEBF] text-sm sm:text-base font-light leading-relaxed max-w-2xl">
            Real-time sales telemetry anchored by our flagship <strong className="text-[#FAF8F5] font-medium">Botanical Beauty & Bounty Skincare</strong> (63% revenue share), complemented by our specialized 
            <strong className="text-[#FAF8F5] font-medium"> Clinical Diagnostics & Labs</strong>, Founder Collections, and Ritual Snacks.
          </p>

          {/* Quick pill stats */}
          <div className="pt-4 flex flex-wrap gap-4 text-xs">
            <div className="bg-[#FAF8F5]/5 border border-[#FAF8F5]/10 px-4 py-2 rounded-xl flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#48BB78] animate-pulse"></span>
              <span className="text-[#A69E94]">Global Data Sync:</span>
              <span className="font-semibold text-[#FAF8F5]">India (HQ) • US • France • Switzerland</span>
            </div>
            <div className="bg-[#FAF8F5]/5 border border-[#FAF8F5]/10 px-4 py-2 rounded-xl flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#D1B896]" />
              <span className="text-[#A69E94]">Top Revenue Driver:</span>
              <span className="font-semibold text-[#D1B896]">Botanical Beauty & Elixirs (63% / $10.80M)</span>
            </div>
          </div>
        </div>
      </section>

      {/* Top Level Key Performance Indicator Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Card 1: Total Gross Revenue */}
        <div className="bg-[#FAF8F5] p-6 rounded-2xl border border-[#E7E2D8] shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
          <div className="flex items-center justify-between text-xs font-semibold tracking-wider text-[#7A7265] uppercase">
            <span>Best-Sellers Revenue</span>
            <DollarSign className="w-4 h-4 text-[#8C6D46]" />
          </div>
          <div className="mt-3 font-serif text-3xl text-[#1C1A17] font-normal">
            ${(totalRevenue / 1000000).toFixed(2)}M
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-xs text-[#2F6B3D] font-medium">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+38.4% YoY Commerce Volume</span>
          </div>
          <p className="mt-1 text-[11px] text-[#8C8375]">
            Aggregate revenue from top 8 global SKUs
          </p>
        </div>

        {/* Card 2: Units Dispatched */}
        <div className="bg-[#FAF8F5] p-6 rounded-2xl border border-[#E7E2D8] shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between text-xs font-semibold tracking-wider text-[#7A7265] uppercase">
            <span>Units Dispatched</span>
            <Package className="w-4 h-4 text-[#8C6D46]" />
          </div>
          <div className="mt-3 font-serif text-3xl text-[#1C1A17] font-normal">
            {totalUnits.toLocaleString()}
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-xs text-[#2F6B3D] font-medium">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>111.9k+ units across 25+ countries</span>
          </div>
          <p className="mt-1 text-[11px] text-[#8C8375]">
            Average order payload: 2.6 items
          </p>
        </div>

        {/* Card 3: Repeat Subscription Cohort */}
        <div className="bg-[#FAF8F5] p-6 rounded-2xl border border-[#E7E2D8] shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between text-xs font-semibold tracking-wider text-[#7A7265] uppercase">
            <span>Subscription Retention</span>
            <RefreshCw className="w-4 h-4 text-[#2F6B3D]" />
          </div>
          <div className="mt-3 font-serif text-3xl text-[#1C1A17] font-normal">
            {avgRetention}%
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-xs text-[#2F6B3D] font-medium">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Industry Benchmark: 34% (2.2x higher)</span>
          </div>
          <p className="mt-1 text-[11px] text-[#8C8375]">
            15% savings auto-replenish adoption
          </p>
        </div>

        {/* Card 4: Clinical Pharma Expansion Momentum */}
        <div className="bg-gradient-to-br from-[#F5EFEB] to-[#FAF8F5] p-6 rounded-2xl border border-[#D5CEBF] shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between text-xs font-semibold tracking-wider text-[#8C6D46] uppercase">
            <span>Pharma Expansion</span>
            <FlaskConical className="w-4 h-4 text-[#8C6D46]" />
          </div>
          <div className="mt-3 font-serif text-3xl text-[#1C1A17] font-normal">
            44.6%
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-xs text-[#8C6D46] font-medium">
            <Zap className="w-3.5 h-3.5 text-[#C5A880]" />
            <span>Fastest growing revenue category</span>
          </div>
          <button
            onClick={onNavigateToPharmaceuticals}
            className="mt-2 text-[11px] font-semibold text-[#8C6D46] hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>Explore Clinical Pipeline</span>
            <ChevronRight className="w-3 h-3" />
          </button>
        </div>
      </section>

      {/* Revenue Breakdown by Division Bar */}
      <section className="bg-[#FAF8F5] p-6 sm:p-8 rounded-3xl border border-[#E7E2D8] shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-xl sm:text-2xl text-[#1C1A17]">
              Division Revenue Contribution Breakdown
            </h2>
            <p className="text-xs text-[#7A7265] mt-0.5">
              Portfolio distribution showing the accelerated rise of Clinical Pharmaceuticals alongside core Botanical Beauty and Snacks.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#8C8375]">Timeframe:</span>
            {(['30d', 'quarter', 'ytd'] as const).map(tf => (
              <button
                key={tf}
                onClick={() => setTimeRange(tf)}
                className={`px-3 py-1 text-xs rounded-full font-medium uppercase tracking-wider transition-all cursor-pointer ${
                  timeRange === tf
                    ? 'bg-[#1C1A17] text-[#FAF8F5]'
                    : 'bg-[#EAE5DB] text-[#5A5348] hover:bg-[#D5CEBF]'
                }`}
              >
                {tf === '30d' ? '30 Days' : tf === 'quarter' ? 'Q1-Q2 2026' : 'YTD'}
              </button>
            ))}
          </div>
        </div>

        {/* Multi-segment Progress Bar */}
        <div className="w-full h-5 rounded-full bg-[#E7E2D8] overflow-hidden flex shadow-inner">
          <div 
            style={{ width: `${beautyPct}%` }} 
            className="bg-[#C5A880] h-full transition-all duration-700 relative group cursor-pointer"
            title={`Botanical Beauty & Bounty Skincare: ${beautyPct}% (${currentTF.beauty.rev})`}
          ></div>
          <div 
            style={{ width: `${pharmaPct}%` }} 
            className="bg-[#8C6D46] h-full transition-all duration-700 relative group cursor-pointer"
            title={`Clinical Pharmaceuticals & Labs: ${pharmaPct}% (${currentTF.pharma.rev})`}
          ></div>
          <div 
            style={{ width: `${setsPct}%` }} 
            className="bg-[#2A2621] h-full transition-all duration-700 relative group cursor-pointer"
            title={`Founder Collection & Sets: ${setsPct}% (${currentTF.sets.rev})`}
          ></div>
          <div 
            style={{ width: `${snacksPct}%` }} 
            className="bg-[#4A7C59] h-full transition-all duration-700 relative group cursor-pointer"
            title={`Ritual Snacks & Nutrition: ${snacksPct}% (${currentTF.snacks.rev})`}
          ></div>
        </div>

        {/* Division Legend */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs pt-2">
          <div className="flex items-center gap-2.5">
            <div className="w-3.5 h-3.5 rounded bg-[#C5A880]"></div>
            <div>
              <span className="font-semibold text-[#1C1A17]">Botanical Beauty & Care</span>
              <span className="block text-[#7A7265]">{beautyPct}% ({currentTF.beauty.rev})</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="w-3.5 h-3.5 rounded bg-[#8C6D46]"></div>
            <div>
              <span className="font-semibold text-[#1C1A17]">Pharmaceuticals & Labs</span>
              <span className="block text-[#7A7265]">{pharmaPct}% ({currentTF.pharma.rev})</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="w-3.5 h-3.5 rounded bg-[#2A2621]"></div>
            <div>
              <span className="font-semibold text-[#1C1A17]">Founder's Sets</span>
              <span className="block text-[#7A7265]">{setsPct}% ({currentTF.sets.rev})</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="w-3.5 h-3.5 rounded bg-[#4A7C59]"></div>
            <div>
              <span className="font-semibold text-[#1C1A17]">Ritual Snacks & Nutrition</span>
              <span className="block text-[#7A7265]">{snacksPct}% ({currentTF.snacks.rev})</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Filter & Sort Controls for Best-Sellers Grid */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E7E2D8] pb-4">
          {/* Division Filter Chips */}
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-2 md:pb-0">
            {[
              { id: 'all', label: 'All Best Sellers' },
              { id: 'pharmaceuticals', label: '🧬 Pharmaceuticals & Labs' },
              { id: 'botanical_beauty', label: '🌿 Botanical Beauty' },
              { id: 'ritual_snacks', label: '✨ Ritual Snacks' },
              { id: 'founder_collection', label: '👑 Founder Sets' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setSelectedDivision(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider whitespace-nowrap transition-all cursor-pointer ${
                  selectedDivision === tab.id
                    ? 'bg-[#1C1A17] text-[#FAF8F5] shadow-sm'
                    : 'bg-[#FAF8F5] text-[#5A5348] border border-[#E7E2D8] hover:border-[#1C1A17]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Sort selector */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#8C8375] whitespace-nowrap">Sort By:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-[#FAF8F5] border border-[#D5CEBF] text-[#1C1A17] text-xs rounded-xl px-3 py-2 font-medium focus:outline-none focus:ring-1 focus:ring-[#8C6D46] cursor-pointer"
            >
              <option value="revenue">Highest Gross Revenue ($)</option>
              <option value="units">Most Units Dispatched (Volume)</option>
              <option value="growth">Fastest MoM Growth (%)</option>
              <option value="retention">Highest Subscription Retention (%)</option>
              <option value="rating">Highest Customer Rating</option>
            </select>
          </div>
        </div>

        {/* Best-Sellers Ranked Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMetrics.map((item, index) => {
            const matchedProduct = products.find(p => p.id === item.productId);
            const rank = index + 1;

            return (
              <div 
                key={item.productId}
                className="bg-[#FAF8F5] rounded-3xl border border-[#E7E2D8] hover:border-[#C5A880] p-6 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Rank Badge */}
                <div className="absolute top-4 left-4 z-10 flex items-center gap-1 bg-[#1C1A17] text-[#FAF8F5] px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wider shadow-md">
                  <Award className="w-3 h-3 text-[#D1B896]" />
                  <span>#{rank} BEST SELLER</span>
                </div>

                {/* MoM Growth Pill */}
                <div className="absolute top-4 right-4 z-10 bg-[#2F6B3D] text-white px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wider flex items-center gap-1 shadow-md">
                  <TrendingUp className="w-3 h-3" />
                  <span>{item.growthMomPercent}% MoM</span>
                </div>

                {/* Product Image & Thumbnail */}
                <div className="pt-8 pb-4 flex justify-center">
                  <div className="w-44 h-44 rounded-2xl overflow-hidden bg-[#F0EBE1] border border-[#E7E2D8] group-hover:scale-105 transition-transform duration-500 relative">
                    <img
                      src={item.image}
                      alt={item.productName}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute bottom-2 left-2 bg-[#1C1A17]/80 backdrop-blur-sm text-[#FAF8F5] text-[10px] px-2 py-0.5 rounded-md uppercase tracking-widest">
                      {item.categoryName.split(' ')[0]}
                    </div>
                  </div>
                </div>

                {/* Product Name & Category */}
                <div className="space-y-2 mt-2">
                  <div className="text-[11px] font-bold uppercase tracking-widest text-[#8C6D46]">
                    {item.categoryName}
                  </div>
                  <h3 className="font-serif text-lg text-[#1C1A17] font-medium leading-snug line-clamp-1">
                    {item.productName}
                  </h3>
                  
                  {/* Rating */}
                  <div className="flex items-center gap-1.5 text-xs text-[#7A7265]">
                    <div className="flex items-center text-[#C5A880]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <span className="font-semibold text-[#1C1A17]">{item.rating}</span>
                    <span>({item.reviewCount} verified reviews)</span>
                  </div>
                </div>

                {/* Key Commerce Telemetry Box */}
                <div className="mt-4 bg-[#F5EFEB] p-4 rounded-2xl border border-[#E7E2D8] space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#7A7265]">Gross Revenue:</span>
                    <span className="font-bold text-[#1C1A17] font-serif text-base">
                      ${item.totalRevenue.toLocaleString()}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#7A7265]">Units Dispatched:</span>
                    <span className="font-semibold text-[#1C1A17]">
                      {item.unitsSold.toLocaleString()} units
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#7A7265]">Subscription Retention:</span>
                      <span className="font-bold text-[#2F6B3D]">{item.repeatSubscriptionRate}%</span>
                    </div>
                    <div className="w-full bg-[#E7E2D8] h-1.5 rounded-full overflow-hidden">
                      <div 
                        style={{ width: `${item.repeatSubscriptionRate}%` }} 
                        className="bg-[#2F6B3D] h-full rounded-full"
                      ></div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[11px] pt-1 text-[#8C8375] border-t border-[#E7E2D8]">
                    <span>Stock Turnaround: <strong>{item.inventoryVelocityDays} days</strong></span>
                    <span className={`px-2 py-0.5 rounded-md font-semibold ${
                      item.stockStatus === 'In Stock' 
                        ? 'bg-[#E6F4EA] text-[#137333]' 
                        : item.stockStatus === 'High Demand' 
                        ? 'bg-[#FEF7E0] text-[#B06000]' 
                        : 'bg-[#FCE8E6] text-[#C5221F]'
                    }`}>
                      {item.stockStatus}
                    </span>
                  </div>
                </div>

                {/* 6-Month Sales Trend Visualizer */}
                <div className="mt-3 pt-2">
                  <div className="flex items-center justify-between text-[10px] text-[#8C8375] uppercase tracking-wider mb-1">
                    <span>6-Month Sales Trajectory</span>
                    <span className="text-[#2F6B3D] font-bold">Trending Upward</span>
                  </div>
                  <div className="flex items-end gap-1 h-8 bg-[#EAE5DB]/40 p-1.5 rounded-xl">
                    {item.monthlySalesTrend.map((val, idx) => {
                      const maxVal = Math.max(...item.monthlySalesTrend);
                      const heightPct = Math.round((val / maxVal) * 100);
                      return (
                        <div 
                          key={idx} 
                          className="flex-1 bg-[#8C6D46] hover:bg-[#1C1A17] rounded-sm transition-all relative group cursor-pointer"
                          style={{ height: `${heightPct}%` }}
                          title={`Month ${idx + 1}: ${val.toLocaleString()} units`}
                        ></div>
                      );
                    })}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-5 pt-3 border-t border-[#E7E2D8] flex items-center gap-2">
                  <button
                    onClick={() => {
                      if (matchedProduct) {
                        onSelectProduct(matchedProduct);
                      }
                    }}
                    className="flex-1 py-2.5 px-3 rounded-xl border border-[#D5CEBF] hover:border-[#1C1A17] text-xs font-semibold text-[#1C1A17] flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Details</span>
                  </button>

                  <button
                    onClick={() => {
                      if (matchedProduct && matchedProduct.variants[0]) {
                        onAddToCart(matchedProduct, matchedProduct.variants[0], false);
                      }
                    }}
                    className="flex-1 py-2.5 px-3 rounded-xl bg-[#1C1A17] hover:bg-[#332F2B] text-[#FAF8F5] text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-sm cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Add (${item.basePrice})</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Cross-Promotion to Pharmaceuticals Division */}
      <section className="bg-gradient-to-r from-[#2A2621] via-[#1C1A17] to-[#2A2621] text-[#FAF8F5] p-8 sm:p-10 rounded-3xl border border-[#4A443D] shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-[#D1B896]/20 text-[#D1B896] px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase border border-[#D1B896]/30">
            <FlaskConical className="w-3.5 h-3.5" />
            <span>Division Expansion Spotlight</span>
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl text-[#FAF8F5]">
            Maison Hygia Pharmaceuticals & Clinical Diagnostics
          </h3>
          <p className="text-[#D5CEBF] text-sm leading-relaxed">
            Our newest division represents the future of preventative healthcare: CLIA-certified at-home metabolic blood panels, 99.8% pharmaceutical-grade longevity bio-ceuticals, and doctor-led personalized health protocols.
          </p>
        </div>

        <button
          onClick={onNavigateToPharmaceuticals}
          className="px-6 py-3.5 rounded-full bg-[#C5A880] hover:bg-[#B3956E] text-[#1C1A17] font-semibold text-xs tracking-widest uppercase transition-all shadow-lg flex items-center gap-2 whitespace-nowrap cursor-pointer"
        >
          <span>Explore Clinical Pharmaceuticals</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </section>
    </div>
  );
};
