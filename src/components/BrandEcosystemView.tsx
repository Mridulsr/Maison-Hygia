import React, { useState } from 'react';
import { 
  Sparkles, 
  Layers, 
  Cpu, 
  Server, 
  ShieldCheck, 
  Globe, 
  ArrowRight, 
  CheckCircle2, 
  Star, 
  Briefcase, 
  ExternalLink, 
  Code2, 
  Database, 
  Cloud, 
  Package, 
  Terminal, 
  ShoppingBag, 
  Users, 
  Heart, 
  Send, 
  ChevronRight,
  TrendingUp,
  Award,
  SlidersHorizontal,
  Building2,
  FileText,
  Mail,
  Check
} from 'lucide-react';
import { PORTFOLIO_PILLARS, EXAMPLE_PROJECTS, TECH_TOOLS, BRAND_CAREERS_DATA } from '../data/brandProjectsData';
import { INITIAL_PRODUCTS } from '../data/catalog';
import { Product, ProductVariant, ExampleProject } from '../types';

interface BrandEcosystemViewProps {
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, variant: ProductVariant, isSubscription: boolean) => void;
  onOpenAdvisor: () => void;
  onNavigateToStorefront: () => void;
  onNavigateToScaleTest: () => void;
  onNavigateToOperations: () => void;
}

export const BrandEcosystemView: React.FC<BrandEcosystemViewProps> = ({
  onSelectProduct,
  onAddToCart,
  onOpenAdvisor,
  onNavigateToStorefront,
  onNavigateToScaleTest,
  onNavigateToOperations
}) => {
  const [activeSection, setActiveSection] = useState<'portfolio' | 'projects' | 'tech' | 'careers'>('portfolio');
  const [selectedPillarId, setSelectedPillarId] = useState<string>('skincare');
  const [activeDemoProjectId, setActiveDemoProjectId] = useState<string | null>(null);
  const [techCategoryFilter, setTechCategoryFilter] = useState<string>('all');
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [applicationSubmitted, setApplicationSubmitted] = useState<boolean>(false);
  const [applicantForm, setApplicantForm] = useState({ name: '', email: '', portfolioUrl: '', coverNote: '' });

  // Partner dashboard simulation state (for project 2)
  const [simulatedPartnerOrders, setSimulatedPartnerOrders] = useState(148);
  const [simulatedPartnerRevenue, setSimulatedPartnerRevenue] = useState(38420);

  // Marketplace commission simulator (for project 1)
  const [marketplaceGross, setMarketplaceGross] = useState(10000);
  const vendorPayout = marketplaceGross * 0.85;
  const platformRevenue = marketplaceGross * 0.15;

  const currentPillar = PORTFOLIO_PILLARS.find(p => p.id === selectedPillarId) || PORTFOLIO_PILLARS[0];

  // Get matching products for selected pillar
  const pillarProducts = INITIAL_PRODUCTS.filter(prod => {
    if (selectedPillarId === 'skincare') return prod.category === 'botanical_beauty' || prod.tags.some(t => t.toLowerCase().includes('face') || t.toLowerCase().includes('serum') || t.toLowerCase().includes('scrub'));
    if (selectedPillarId === 'bath_body') return prod.category === 'botanical_beauty' || prod.tags.some(t => t.toLowerCase().includes('body') || t.toLowerCase().includes('bath'));
    if (selectedPillarId === 'wellness_nutrition') return prod.category === 'ritual_snacks' || prod.category === 'nutrition';
    if (selectedPillarId === 'home_lifestyle') return prod.category === 'home_lifestyle';
    if (selectedPillarId === 'personal_care') return prod.category === 'personal_care';
    return true;
  });

  const filteredTechTools = TECH_TOOLS.filter(tool => {
    if (techCategoryFilter === 'all') return true;
    return tool.category.toLowerCase().includes(techCategoryFilter.toLowerCase());
  });

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantForm.name || !applicantForm.email) return;
    setApplicationSubmitted(true);
    setTimeout(() => {
      setSelectedRole(null);
      setApplicationSubmitted(false);
      setApplicantForm({ name: '', email: '', portfolioUrl: '', coverNote: '' });
    }, 2500);
  };

  return (
    <div className="space-y-16 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* 1. Header Banner & Identity Crest */}
      <div className="bg-[#1C1A17] text-[#FAF8F5] p-8 sm:p-12 lg:p-16 rounded-3xl border border-[#2D2A26] shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#8C6D46]/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2A2723] border border-[#3E3A34] text-xs text-[#D1B896] tracking-[0.2em] uppercase font-medium">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{BRAND_CAREERS_DATA.legalEntity}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-[1.15] text-[#FAF8F5]">
            Rooted in Nature. <br />
            <span className="italic text-[#D1B896] font-normal">Designed for Life.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#D5CEBF] font-light leading-relaxed">
            Welcome to the Maison Hygia architectural ecosystem. Explore our 5 product pillars, technical projects, engineering stack, and collaborative opportunities.
          </p>

          {/* Section Selector Strip */}
          <div className="pt-4 flex flex-wrap items-center gap-3">
            {[
              { id: 'portfolio', label: 'Our Product Portfolio', icon: ShoppingBag },
              { id: 'projects', label: 'Example Projects', icon: Layers },
              { id: 'tech', label: 'Tools & Technologies', icon: Code2 },
              { id: 'careers', label: 'Careers & Partnerships', icon: Briefcase }
            ].map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveSection(tab.id as any)}
                  className={`px-4 py-2.5 rounded-2xl text-xs font-semibold tracking-wider uppercase flex items-center gap-2 transition-all cursor-pointer ${
                    activeSection === tab.id
                      ? 'bg-[#C5A880] text-[#1C1A17] shadow-lg ring-2 ring-[#C5A880]/30'
                      : 'bg-[#2A2723] hover:bg-[#3E3A34] text-[#E0D9CE] border border-[#3D3933]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ========================================== */}
      {/* SECTION 1: OUR PRODUCT PORTFOLIO (Image 5)  */}
      {/* ========================================== */}
      {activeSection === 'portfolio' && (
        <div className="space-y-10 animate-fadeIn">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E7E2D8] pb-6">
            <div>
              <span className="text-xs font-mono font-bold tracking-widest text-[#8C6D46] uppercase">
                Image 5 Architectural Specification
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1A17] font-medium tracking-tight mt-1">
                OUR PRODUCT PORTFOLIO
              </h2>
              <p className="text-sm text-[#7A7265] mt-1 max-w-2xl">
                Five core categories fusing ancient botanical wellness with clinical purity.
              </p>
            </div>
            <button
              onClick={onNavigateToStorefront}
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#8C6D46] hover:text-[#1C1A17] transition-colors cursor-pointer"
            >
              <span>Explore Full Storefront</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* 5 Pillar Navigation Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {PORTFOLIO_PILLARS.map(pillar => (
              <button
                key={pillar.id}
                onClick={() => setSelectedPillarId(pillar.id)}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                  selectedPillarId === pillar.id
                    ? 'bg-[#1C1A17] text-[#FAF8F5] border-[#1C1A17] shadow-lg ring-2 ring-[#C5A880]/40'
                    : 'bg-white text-[#5A5348] border-[#E7E2D8] hover:border-[#8C6D46] hover:bg-[#FAF8F5]'
                }`}
              >
                <div>
                  <span className={`text-[10px] font-mono font-bold tracking-widest block uppercase ${selectedPillarId === pillar.id ? 'text-[#C5A880]' : 'text-[#8C8375]'}`}>
                    {pillar.badge}
                  </span>
                  <h3 className="font-serif text-base font-semibold mt-1 tracking-wide">
                    {pillar.title}
                  </h3>
                </div>
                <span className="text-[11px] opacity-75 mt-3 line-clamp-1">
                  {pillar.subtitle.split('&')[0]}
                </span>
              </button>
            ))}
          </div>

          {/* Selected Pillar Feature Hero Showcase */}
          <div className="bg-white rounded-3xl border border-[#E7E2D8] shadow-md overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F4F1EB] text-xs font-mono font-bold text-[#8C6D46]">
                <span>{currentPillar.badge}</span>
                <span>•</span>
                <span>{currentPillar.title}</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-4xl text-[#1C1A17] font-light">
                {currentPillar.subtitle}
              </h3>

              <p className="text-sm sm:text-base text-[#5A5348] leading-relaxed">
                {currentPillar.description}
              </p>

              <div className="space-y-3 pt-2">
                <span className="text-xs font-bold tracking-widest uppercase text-[#1C1A17] block">
                  Signature Pillar Formulations:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {currentPillar.highlightProducts.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-[#3E3A34] bg-[#FAF8F5] p-2.5 rounded-xl border border-[#EBE7DF]">
                      <CheckCircle2 className="w-4 h-4 text-[#8C6D46] shrink-0" />
                      <span className="font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 relative rounded-2xl overflow-hidden shadow-inner h-80 sm:h-96">
              <img
                src={currentPillar.image}
                alt={currentPillar.title}
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1A17]/70 via-transparent to-transparent flex items-end p-6">
                <div className="text-white space-y-1">
                  <span className="text-xs tracking-widest uppercase text-[#D1B896] font-semibold font-mono">
                    Artisanal Standard
                  </span>
                  <p className="text-xs text-[#FAF8F5]/90 italic font-serif">
                    {currentPillar.tagline}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Catalog Grid for this Pillar */}
          <div className="space-y-6 pt-4">
            <h4 className="font-serif text-xl sm:text-2xl text-[#1C1A17] font-medium">
              Products in {currentPillar.title}
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {pillarProducts.slice(0, 6).map(product => {
                const variant = product.variants[0];
                return (
                  <div 
                    key={product.id}
                    className="bg-white rounded-2xl border border-[#E7E2D8] hover:border-[#8C6D46] shadow-sm hover:shadow-lg transition-all overflow-hidden flex flex-col justify-between group"
                  >
                    <div>
                      <div className="relative h-56 bg-[#FAF8F5] overflow-hidden">
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <span className="absolute top-3 left-3 bg-[#1C1A17]/85 text-[#FAF8F5] text-[10px] font-mono px-2.5 py-1 rounded-full uppercase tracking-wider">
                          {product.category.replace('_', ' ')}
                        </span>
                        {product.rating && (
                          <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-[#1C1A17] text-[11px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1">
                            <Star className="w-3 h-3 text-[#C5A880] fill-[#C5A880]" />
                            <span>{product.rating}</span>
                          </span>
                        )}
                      </div>

                      <div className="p-5 space-y-2.5">
                        <h5 className="font-serif text-lg font-medium text-[#1C1A17] group-hover:text-[#8C6D46] transition-colors">
                          {product.name}
                        </h5>
                        <p className="text-xs text-[#7A7265] line-clamp-2 leading-relaxed">
                          {product.tagline}
                        </p>
                      </div>
                    </div>

                    <div className="p-5 pt-0 border-t border-[#F5F2EC] flex items-center justify-between mt-3">
                      <div>
                        <span className="text-xs text-[#8C8375] block">Starting at</span>
                        <span className="font-serif text-lg font-semibold text-[#1C1A17]">
                          ${product.basePrice.toFixed(2)}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onSelectProduct(product)}
                          className="p-2 rounded-xl border border-[#D5CEBF] hover:bg-[#FAF8F5] text-xs text-[#1C1A17] font-medium cursor-pointer"
                          title="View Details"
                        >
                          Details
                        </button>
                        <button
                          onClick={() => onAddToCart(product, variant, false)}
                          className="px-3.5 py-2 rounded-xl bg-[#1C1A17] hover:bg-[#8C6D46] text-[#FAF8F5] text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>Add</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ========================================== */}
      {/* SECTION 2: EXAMPLE PROJECTS (Image 6)      */}
      {/* ========================================== */}
      {activeSection === 'projects' && (
        <div className="space-y-10 animate-fadeIn">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E7E2D8] pb-6">
            <div>
              <span className="text-xs font-mono font-bold tracking-widest text-[#8C6D46] uppercase">
                Image 6 Architectural Specification
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1A17] font-medium tracking-tight mt-1">
                EXAMPLE PROJECTS
              </h2>
              <p className="text-sm text-[#7A7265] mt-1 max-w-2xl">
                Five core architecture initiatives scaling Maison Hygia into a high-concurrency luxury enterprise.
              </p>
            </div>
          </div>

          {/* Project List */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            {EXAMPLE_PROJECTS.map(proj => (
              <div 
                key={proj.id}
                className="bg-white rounded-3xl border border-[#E7E2D8] p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[#FAF8F5] border border-[#E5DAC8] text-[#8C6D46]">
                      PROJECT {proj.number}
                    </span>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                      {proj.status}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-medium text-[#1C1A17]">
                    {proj.title}
                  </h3>

                  <p className="text-xs text-[#8C6D46] font-medium italic">
                    "{proj.tagline}"
                  </p>

                  <p className="text-xs text-[#5A5348] leading-relaxed">
                    {proj.description}
                  </p>

                  <div className="pt-2 space-y-2">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#8C8375] font-bold block">
                      Core Stack:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {proj.coreTech.map((t, idx) => (
                        <span key={idx} className="text-[10px] px-2 py-0.5 rounded-md bg-[#FAF8F5] border border-[#EBE7DF] text-[#3E3A34] font-mono">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#F5F2EC]">
                  <button
                    onClick={() => setActiveDemoProjectId(activeDemoProjectId === proj.id ? null : proj.id)}
                    className="w-full py-2.5 rounded-xl bg-[#1C1A17] hover:bg-[#8C6D46] text-[#FAF8F5] text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>{activeDemoProjectId === proj.id ? 'Close Interactive Demo' : 'Launch Interactive Demo'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Project Demonstration Modal / Drawer */}
          {activeDemoProjectId && (
            <div className="bg-[#1C1A17] text-[#FAF8F5] rounded-3xl p-6 sm:p-10 border border-[#3E3A34] shadow-2xl space-y-8 animate-fadeIn">
              {(() => {
                const activeProj = EXAMPLE_PROJECTS.find(p => p.id === activeDemoProjectId)!;
                return (
                  <div className="space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#332F2B] pb-4">
                      <div>
                        <span className="text-xs font-mono text-[#C5A880] uppercase tracking-widest">
                          Interactive Live Sandbox • Project {activeProj.number}
                        </span>
                        <h4 className="font-serif text-2xl text-[#FAF8F5] mt-1 font-light">
                          {activeProj.title} Interactive Simulator
                        </h4>
                      </div>
                      <button
                        onClick={() => setActiveDemoProjectId(null)}
                        className="px-4 py-2 rounded-xl bg-[#2C2925] hover:bg-[#3E3A34] text-xs text-[#FAF8F5] font-mono transition-colors cursor-pointer"
                      >
                        Exit Sandbox ✕
                      </button>
                    </div>

                    {/* Specific Simulator UIs */}
                    {activeProj.demoType === 'marketplace' && (
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-[#25221E] p-6 rounded-2xl border border-[#38332C]">
                        <div className="space-y-3">
                          <label className="text-xs font-mono text-[#D1B896] uppercase tracking-wider block">
                            Simulated Order Value ($)
                          </label>
                          <input 
                            type="range" 
                            min="1000" 
                            max="100000" 
                            step="1000"
                            value={marketplaceGross}
                            onChange={(e) => setMarketplaceGross(Number(e.target.value))}
                            className="w-full accent-[#C5A880] cursor-pointer"
                          />
                          <span className="font-mono text-xl font-bold text-white block">
                            ${marketplaceGross.toLocaleString()}
                          </span>
                        </div>
                        <div className="p-4 rounded-xl bg-[#1C1A17] border border-[#3D3933] space-y-1">
                          <span className="text-xs text-[#A69E94]">Vendor Escrow Payout (85%)</span>
                          <p className="font-mono text-2xl font-bold text-emerald-400">
                            ${vendorPayout.toLocaleString()}
                          </p>
                          <span className="text-[10px] text-emerald-300">Auto-distributed via Stripe Connect</span>
                        </div>
                        <div className="p-4 rounded-xl bg-[#1C1A17] border border-[#3D3933] space-y-1">
                          <span className="text-xs text-[#A69E94]">Maison Hygia Platform Fee (15%)</span>
                          <p className="font-mono text-2xl font-bold text-[#C5A880]">
                            ${platformRevenue.toLocaleString()}
                          </p>
                          <span className="text-[10px] text-[#D1B896]">Instant digital settlement</span>
                        </div>
                      </div>
                    )}

                    {activeProj.demoType === 'partner_dashboard' && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-[#25221E] p-6 rounded-2xl border border-[#38332C]">
                        <div className="p-4 rounded-xl bg-[#1C1A17] space-y-2">
                          <span className="text-xs text-[#A69E94]">Live Partner SKU Dispatch</span>
                          <p className="font-mono text-2xl font-bold text-[#FAF8F5]">{simulatedPartnerOrders} Orders Today</p>
                          <button 
                            onClick={() => setSimulatedPartnerOrders(prev => prev + 5)}
                            className="text-xs text-[#C5A880] hover:underline cursor-pointer"
                          >
                            + Simulate Inbound Sync
                          </button>
                        </div>
                        <div className="p-4 rounded-xl bg-[#1C1A17] space-y-2">
                          <span className="text-xs text-[#A69E94]">Partner B2B Revenue</span>
                          <p className="font-mono text-2xl font-bold text-emerald-400">${simulatedPartnerRevenue.toLocaleString()}</p>
                          <button 
                            onClick={() => setSimulatedPartnerRevenue(prev => prev + 1250)}
                            className="text-xs text-emerald-300 hover:underline cursor-pointer"
                          >
                            + Trigger Wholesale Order
                          </button>
                        </div>
                        <div className="p-4 rounded-xl bg-[#1C1A17] space-y-2">
                          <span className="text-xs text-[#A69E94]">Fulfillment SLA</span>
                          <p className="font-mono text-2xl font-bold text-cyan-400">99.8% On-Time</p>
                          <span className="text-[10px] text-[#A69E94]">Multi-region auto-routing</span>
                        </div>
                      </div>
                    )}

                    {activeProj.demoType === 'recommendation' && (
                      <div className="p-6 rounded-2xl bg-[#25221E] border border-[#38332C] flex flex-col sm:flex-row items-center justify-between gap-6">
                        <div className="space-y-2">
                          <h5 className="font-serif text-lg text-[#FAF8F5]">Gemini AI Skin & Routine Advisor</h5>
                          <p className="text-xs text-[#D5CEBF] max-w-xl">
                            Our server-side AI analyzes skin barrier density, stress indicators, and dietary needs to generate personalized regimens.
                          </p>
                        </div>
                        <button
                          onClick={onOpenAdvisor}
                          className="px-6 py-3 rounded-full bg-[#C5A880] hover:bg-[#B3956E] text-[#1C1A17] font-semibold text-xs tracking-wider uppercase transition-all shadow-lg cursor-pointer shrink-0"
                        >
                          Launch AI Advisor Now →
                        </button>
                      </div>
                    )}

                    {activeProj.demoType === 'scalability' && (
                      <div className="p-6 rounded-2xl bg-[#25221E] border border-[#38332C] flex flex-col sm:flex-row items-center justify-between gap-6">
                        <div className="space-y-2">
                          <h5 className="font-serif text-lg text-[#FAF8F5]">100,000 Visitors / Day Scale Simulator</h5>
                          <p className="text-xs text-[#D5CEBF] max-w-xl">
                            Simulate traffic spikes, connection pool exhaustion, Redis inventory locks, and edge caching mitigation.
                          </p>
                        </div>
                        <button
                          onClick={onNavigateToScaleTest}
                          className="px-6 py-3 rounded-full bg-[#C5A880] hover:bg-[#B3956E] text-[#1C1A17] font-semibold text-xs tracking-wider uppercase transition-all shadow-lg cursor-pointer shrink-0"
                        >
                          Run 100k Scale Test →
                        </button>
                      </div>
                    )}

                    {activeProj.demoType === 'checkout' && (
                      <div className="p-6 rounded-2xl bg-[#25221E] border border-[#38332C] space-y-4">
                        <h5 className="font-serif text-lg text-[#FAF8F5]">PCI-DSS Level 1 Idempotent Checkout</h5>
                        <p className="text-xs text-[#D5CEBF]">
                          Includes 24-hour Redis idempotency keys to prevent duplicate charges, multi-currency conversion, and tokenized Stripe Elements.
                        </p>
                        <button
                          onClick={onNavigateToStorefront}
                          className="px-5 py-2.5 rounded-xl bg-[#FAF8F5] text-[#1C1A17] text-xs font-semibold hover:bg-[#D5CEBF] transition-colors cursor-pointer"
                        >
                          Test Storefront Bag & Checkout →
                        </button>
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>
          )}
        </div>
      )}

      {/* ========================================== */}
      {/* SECTION 3: TOOLS & TECHNOLOGIES (Image 7)  */}
      {/* ========================================== */}
      {activeSection === 'tech' && (
        <div className="space-y-10 animate-fadeIn">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E7E2D8] pb-6">
            <div>
              <span className="text-xs font-mono font-bold tracking-widest text-[#8C6D46] uppercase">
                Image 7 Architectural Specification
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1A17] font-medium tracking-tight mt-1">
                TOOLS & TECHNOLOGIES YOU MAY USE
              </h2>
              <p className="text-sm text-[#7A7265] mt-1 max-w-2xl">
                Tools may vary based on project scope and business needs.
              </p>
            </div>

            {/* Category Filter Chips */}
            <div className="flex flex-wrap gap-2">
              {['all', 'Frontend', 'Backend', 'Database', 'Cloud', 'API'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setTechCategoryFilter(cat)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    techCategoryFilter === cat
                      ? 'bg-[#1C1A17] text-[#FAF8F5]'
                      : 'bg-[#F4F1EB] text-[#5A5348] hover:bg-[#EBE7DF]'
                  }`}
                >
                  {cat.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          {/* Grid of 10 Tools from Image 7 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {filteredTechTools.map(tool => (
              <div 
                key={tool.id}
                className="bg-white rounded-2xl border border-[#E7E2D8] hover:border-[#8C6D46] p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4 group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] border border-[#EBE7DF] flex items-center justify-center text-[#8C6D46] group-hover:bg-[#1C1A17] group-hover:text-[#FAF8F5] transition-colors">
                      <Code2 className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-[#FAF8F5] text-[#8C8375] font-semibold uppercase">
                      {tool.category}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif text-lg font-semibold text-[#1C1A17]">
                      {tool.name}
                    </h3>
                    <p className="text-xs text-[#5A5348] mt-1 leading-relaxed">
                      {tool.description}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#F5F2EC]">
                  <span className="text-[10px] font-mono text-[#8C6D46] block font-medium">
                    Role: {tool.usageRole}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#E7E2D8] text-center max-w-2xl mx-auto space-y-2">
            <p className="text-xs text-[#7A7265] italic font-serif">
              "Every layer of the Maison Hygia technology platform is designed for sub-50ms latency, high concurrent transactional integrity, and zero data loss."
            </p>
          </div>
        </div>
      )}

      {/* ========================================== */}
      {/* SECTION 4: CAREERS & PARTNERSHIPS (Image 8)*/}
      {/* ========================================== */}
      {activeSection === 'careers' && (
        <div className="space-y-12 animate-fadeIn">
          {/* Top Inspiration Banner */}
          <div className="bg-[#1C1A17] text-[#FAF8F5] p-8 sm:p-12 rounded-3xl border border-[#3E3A34] text-center space-y-6 relative overflow-hidden">
            <div className="max-w-3xl mx-auto space-y-4">
              <span className="text-xs font-mono font-bold tracking-widest text-[#C5A880] uppercase">
                READY TO TAKE THE NEXT STEP?
              </span>

              <h2 className="font-serif text-3xl sm:text-5xl font-light leading-tight text-[#FAF8F5]">
                "{BRAND_CAREERS_DATA.quote}"
              </h2>

              <p className="text-sm text-[#D5CEBF] font-light">
                Join our engineering, botanical formulation, and global commerce teams headquartered across Pune, Uttarakhand, Kanpur, New York, and Geneva.
              </p>
            </div>

            {/* 3 Pillar Action Cards (APPLY, REACH OUT, STAY UPDATED) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 text-left max-w-4xl mx-auto">
              {/* Card 1: APPLY */}
              <div className="bg-[#2A2723] p-6 rounded-2xl border border-[#3E3A34] space-y-3 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="w-8 h-8 rounded-lg bg-[#C5A880]/20 flex items-center justify-center text-[#C5A880]">
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <h3 className="font-serif text-lg font-medium text-[#FAF8F5]">APPLY</h3>
                  <p className="text-xs text-[#D5CEBF] leading-relaxed">
                    Submit your application through our global careers portal.
                  </p>
                </div>
                <div className="pt-2">
                  <span className="text-xs font-mono text-[#C5A880] block font-semibold">
                    {BRAND_CAREERS_DATA.careersUrl}
                  </span>
                </div>
              </div>

              {/* Card 2: REACH OUT */}
              <div className="bg-[#2A2723] p-6 rounded-2xl border border-[#3E3A34] space-y-3 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="w-8 h-8 rounded-lg bg-[#C5A880]/20 flex items-center justify-center text-[#C5A880]">
                    <Mail className="w-4 h-4" />
                  </div>
                  <h3 className="font-serif text-lg font-medium text-[#FAF8F5]">REACH OUT</h3>
                  <p className="text-xs text-[#D5CEBF] leading-relaxed">
                    Have questions? We're here to help you on your journey.
                  </p>
                </div>
                <div className="pt-2">
                  <span className="text-xs font-mono text-[#C5A880] block font-semibold">
                    {BRAND_CAREERS_DATA.email}
                  </span>
                </div>
              </div>

              {/* Card 3: STAY UPDATED */}
              <div className="bg-[#2A2723] p-6 rounded-2xl border border-[#3E3A34] space-y-3 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="w-8 h-8 rounded-lg bg-[#C5A880]/20 flex items-center justify-center text-[#C5A880]">
                    <Globe className="w-4 h-4" />
                  </div>
                  <h3 className="font-serif text-lg font-medium text-[#FAF8F5]">STAY UPDATED</h3>
                  <p className="text-xs text-[#D5CEBF] leading-relaxed">
                    Follow us to stay connected and learn more about life at Maison Hygia.
                  </p>
                </div>
                <div className="pt-2 flex items-center gap-3 text-xs font-mono text-[#C5A880] font-semibold">
                  <a 
                    href={BRAND_CAREERS_DATA.socials.instagramUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover:underline hover:text-[#FAF8F5] transition-colors"
                  >
                    Instagram: {BRAND_CAREERS_DATA.socials.instagram}
                  </a>
                  <span>•</span>
                  <a 
                    href={BRAND_CAREERS_DATA.socials.linkedinUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover:underline hover:text-[#FAF8F5] transition-colors"
                  >
                    LinkedIn: {BRAND_CAREERS_DATA.socials.linkedin}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Open Opportunities List */}
          <div className="space-y-6">
            <h3 className="font-serif text-2xl text-[#1C1A17] font-medium">
              Open Positions Across Global Hubs
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {BRAND_CAREERS_DATA.openRoles.map(role => (
                <div 
                  key={role.id}
                  className="bg-white rounded-2xl border border-[#E7E2D8] hover:border-[#8C6D46] p-6 shadow-sm flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-[#FAF8F5] text-[#8C6D46] font-bold">
                        {role.department}
                      </span>
                      <span className="text-xs text-[#8C8375] font-medium">{role.type}</span>
                    </div>

                    <h4 className="font-serif text-lg font-medium text-[#1C1A17]">
                      {role.title}
                    </h4>

                    <p className="text-xs text-[#8C6D46] font-mono">
                      📍 {role.location}
                    </p>

                    <p className="text-xs text-[#5A5348] leading-relaxed">
                      {role.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#F5F2EC] flex items-center justify-between">
                    <span className="text-xs text-[#8C8375]">Fast-track review within 48h</span>
                    <button
                      onClick={() => setSelectedRole(role.id)}
                      className="px-4 py-2 rounded-xl bg-[#1C1A17] hover:bg-[#8C6D46] text-[#FAF8F5] text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Apply for Role →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Application Modal Dialog */}
          {selectedRole && (
            <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
              <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#E7E2D8] space-y-6 animate-scaleIn">
                <div className="flex items-center justify-between border-b border-[#EFECE6] pb-4">
                  <div>
                    <span className="text-xs font-mono text-[#8C6D46] uppercase font-bold">Career Application</span>
                    <h4 className="font-serif text-xl text-[#1C1A17]">
                      {BRAND_CAREERS_DATA.openRoles.find(r => r.id === selectedRole)?.title}
                    </h4>
                  </div>
                  <button 
                    onClick={() => setSelectedRole(null)}
                    className="text-[#8C8375] hover:text-[#1C1A17] text-lg cursor-pointer"
                  >
                    ✕
                  </button>
                </div>

                {applicationSubmitted ? (
                  <div className="p-8 text-center space-y-3">
                    <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                      <Check className="w-6 h-6" />
                    </div>
                    <h5 className="font-serif text-lg font-medium text-[#1C1A17]">Application Received</h5>
                    <p className="text-xs text-[#5A5348]">
                      Thank you! Our Talent Acquisition team in Pune & New York will review your application and respond within 48 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleApplySubmit} className="space-y-4">
                    <div>
                      <label className="text-xs font-semibold text-[#1C1A17] block mb-1">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={applicantForm.name}
                        onChange={e => setApplicantForm({ ...applicantForm, name: e.target.value })}
                        className="w-full p-3 rounded-xl border border-[#D5CEBF] text-xs focus:ring-1 focus:ring-[#8C6D46] outline-none"
                        placeholder="e.g. Elena Rostova"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-[#1C1A17] block mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={applicantForm.email}
                        onChange={e => setApplicantForm({ ...applicantForm, email: e.target.value })}
                        className="w-full p-3 rounded-xl border border-[#D5CEBF] text-xs focus:ring-1 focus:ring-[#8C6D46] outline-none"
                        placeholder="elena@example.com"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-[#1C1A17] block mb-1">Portfolio / GitHub / LinkedIn URL</label>
                      <input
                        type="url"
                        value={applicantForm.portfolioUrl}
                        onChange={e => setApplicantForm({ ...applicantForm, portfolioUrl: e.target.value })}
                        className="w-full p-3 rounded-xl border border-[#D5CEBF] text-xs focus:ring-1 focus:ring-[#8C6D46] outline-none"
                        placeholder="https://linkedin.com/in/..."
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-[#1C1A17] block mb-1">Brief Note / What excites you about Maison Hygia?</label>
                      <textarea
                        rows={3}
                        value={applicantForm.coverNote}
                        onChange={e => setApplicantForm({ ...applicantForm, coverNote: e.target.value })}
                        className="w-full p-3 rounded-xl border border-[#D5CEBF] text-xs focus:ring-1 focus:ring-[#8C6D46] outline-none"
                        placeholder="Tell us about your background and passion for clean wellness or engineering..."
                      />
                    </div>

                    <div className="pt-2 flex items-center justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedRole(null)}
                        className="px-4 py-2.5 rounded-xl border border-[#D5CEBF] text-xs text-[#5A5348] hover:bg-[#FAF8F5] cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-2.5 rounded-xl bg-[#1C1A17] hover:bg-[#8C6D46] text-[#FAF8F5] text-xs font-semibold transition-colors cursor-pointer"
                      >
                        Submit Application
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ========================================== */}
      {/* GLOBAL FOOTER (Image 8 Exact Specification)*/}
      {/* ========================================== */}
      <footer className="bg-[#1C1A17] text-[#FAF8F5] p-8 sm:p-12 rounded-3xl border border-[#2E2B27] shadow-xl space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-mono font-semibold tracking-widest text-[#D1B896] uppercase">
            THANK YOU FOR EXPLORING THE MAISON HYGIA JOURNEY
          </span>
          <h4 className="font-serif text-xl sm:text-2xl text-[#FAF8F5] font-light">
            WE HOPE IT'S THE START OF OUR JOURNEY TOGETHER.
          </h4>
        </div>

        <div className="pt-6 border-t border-[#2E2B27] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A69E94]">
          <div className="font-mono text-[11px] text-[#D1B896] tracking-wider">
            {BRAND_CAREERS_DATA.legalEntity}
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[11px]">
            <a 
              href={BRAND_CAREERS_DATA.website} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:underline hover:text-[#FAF8F5] transition-colors"
            >
              {BRAND_CAREERS_DATA.websiteDisplay}
            </a>
            <span>•</span>
            <a 
              href={BRAND_CAREERS_DATA.socials.instagramUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:underline hover:text-[#FAF8F5] transition-colors"
            >
              Instagram: {BRAND_CAREERS_DATA.socials.instagram}
            </a>
            <span>•</span>
            <a 
              href={BRAND_CAREERS_DATA.socials.linkedinUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:underline hover:text-[#FAF8F5] transition-colors"
            >
              LinkedIn: {BRAND_CAREERS_DATA.socials.linkedin}
            </a>
          </div>

          <div className="font-serif italic text-xs text-[#D1B896]">
            "{BRAND_CAREERS_DATA.tagline}"
          </div>
        </div>
      </footer>
    </div>
  );
};
