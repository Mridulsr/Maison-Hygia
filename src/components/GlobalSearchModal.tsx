import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  Search, X, Sparkles, ArrowRight, ShoppingBag, FlaskConical, 
  Building2, Award, Zap, Heart, Leaf, ExternalLink, Filter, Layers, Check 
} from 'lucide-react';
import { Product, ProductVariant } from '../types';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, variant: ProductVariant, isSubscription: boolean) => void;
  onNavigateToTab: (tab: 'storefront' | 'bestsellers' | 'pharmaceuticals' | 'operations' | 'ecosystem' | 'architecture' | 'scale' | 'backend' | 'login' | 'logout') => void;
  onOpenAdvisor: () => void;
  onOpenAuth: () => void;
}

type SearchCategoryFilter = 'all' | 'products' | 'ingredients' | 'sections' | 'science';

interface SearchResultItem {
  id: string;
  type: 'product' | 'ingredient' | 'section' | 'science';
  title: string;
  subtitle: string;
  categoryName: string;
  badge?: string;
  price?: number;
  productRef?: Product;
  navTab?: 'storefront' | 'bestsellers' | 'pharmaceuticals' | 'operations' | 'ecosystem' | 'architecture' | 'scale' | 'backend' | 'login' | 'logout';
  actionType: 'open_product' | 'navigate' | 'open_advisor' | 'open_auth';
  details?: string;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  products,
  onSelectProduct,
  onAddToCart,
  onNavigateToTab,
  onOpenAdvisor,
  onOpenAuth
}) => {
  const [query, setQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<SearchCategoryFilter>('all');
  const [addedSku, setAddedSku] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
    } else {
      setQuery('');
      setSelectedFilter('all');
    }
  }, [isOpen]);

  // Handle hotkey close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Static knowledge index for Sections, Ingredients & Science
  const siteSections: SearchResultItem[] = [
    {
      id: 'sec_bestsellers',
      type: 'section',
      title: 'Best Sellers Dashboard',
      subtitle: 'Clinical revenue analytics, unit volume rankings & top formulations',
      categoryName: 'Navigation Portal',
      badge: 'Curated',
      navTab: 'bestsellers',
      actionType: 'navigate'
    },
    {
      id: 'sec_pharma',
      type: 'section',
      title: 'Pharmaceuticals & Clinical Labs',
      subtitle: 'cGMP certified longevity molecules, NMN synthesis & bioavailability assays',
      categoryName: 'Clinical Division',
      badge: 'cGMP / FDA',
      navTab: 'pharmaceuticals',
      actionType: 'navigate'
    },
    {
      id: 'sec_operations',
      type: 'section',
      title: 'India & Global Headquarters (Pune HQ)',
      subtitle: 'Global supply chain, cold-chain fulfillment & Himalayan sourcing valley',
      categoryName: 'Global Operations',
      badge: 'Pune • Uttarakhand',
      navTab: 'operations',
      actionType: 'navigate'
    },
    {
      id: 'sec_ecosystem',
      type: 'section',
      title: '5 Pillars & Brand Ecosystem',
      subtitle: 'Skincare, Bath & Body, Wellness Nutrition, Circadian Home & Personal Care',
      categoryName: 'Ecosystem',
      badge: 'Brand Architecture',
      navTab: 'ecosystem',
      actionType: 'navigate'
    },
    {
      id: 'sec_ai_advisor',
      type: 'section',
      title: 'AI Wellness Routine Advisor',
      subtitle: 'Gemini-powered dermal diagnostic, longevity protocol & live clinical chat',
      categoryName: 'AI Consultation',
      badge: 'Gemini 2.5',
      actionType: 'open_advisor'
    },
    {
      id: 'sec_account',
      type: 'section',
      title: 'Client Sign In & VIP Registration (50% Off)',
      subtitle: 'Sign in to your client account, unlock member rewards, and manage orders',
      categoryName: 'Authentication',
      badge: '50% Off VIP',
      navTab: 'login',
      actionType: 'navigate'
    },
    {
      id: 'sec_logout',
      type: 'section',
      title: 'Sign Out & End Session (Log Out)',
      subtitle: 'Securely terminate active session, revoke tokens, and switch to guest mode',
      categoryName: 'Authentication',
      badge: 'Security',
      navTab: 'logout',
      actionType: 'navigate'
    },
    {
      id: 'sec_backend',
      type: 'section',
      title: 'Live Backend & API Integration Hub',
      subtitle: 'Real-time REST endpoints, PayPal.me auto-settlement, and stock diagnostics',
      categoryName: 'Backend & APIs',
      badge: 'Live Express',
      navTab: 'backend',
      actionType: 'navigate'
    },
    {
      id: 'sec_architecture',
      type: 'section',
      title: 'Architecture & Technical Deck',
      subtitle: 'Full-stack enterprise architecture, state diagrams, and PCI-DSS compliance',
      categoryName: 'Engineering',
      badge: 'Arch Deck',
      navTab: 'architecture',
      actionType: 'navigate'
    },
    {
      id: 'sec_scale',
      type: 'section',
      title: '100k Scale Load Simulator',
      subtitle: 'Live traffic load simulation, latency distribution & server stress test',
      categoryName: 'System Performance',
      badge: '100k Benchmark',
      navTab: 'scale',
      actionType: 'navigate'
    }
  ];

  const bioIngredients: SearchResultItem[] = [
    {
      id: 'ing_nmn',
      type: 'ingredient',
      title: 'Liposomal β-Nicotinamide Mononucleotide (NMN 99.8%)',
      subtitle: 'Cellular ATP activator, NAD+ precursor, and Sirtuin DNA longevity driver',
      categoryName: 'Bio-Active Longevity',
      badge: 'Cellular Fuel',
      actionType: 'open_product',
      details: 'Present in: Cellular NAD+ Longevity Elixir & Botanical Formulations'
    },
    {
      id: 'ing_marine_collagen',
      type: 'ingredient',
      title: 'Wild Marine Collagen Tripeptides (Type I & III)',
      subtitle: 'Low molecular weight (<1,000 Da) peptides for rapid dermal absorption',
      categoryName: 'Bio-Active Longevity',
      badge: 'Deep Dermal',
      actionType: 'open_product',
      details: 'Present in: Pure Marine Collagen Tripeptides & Celestial Serum'
    },
    {
      id: 'ing_saffron',
      type: 'ingredient',
      title: 'Grade A+ Kashmiri / Himalayan Crocus Sativus (Saffron)',
      subtitle: 'Rich in Safranal & Crocin for neuro-cellular vitality and cellular radiance',
      categoryName: 'Alpine Botanical',
      badge: 'Wild Harvested',
      actionType: 'open_product',
      details: 'Present in: Himalayan Saffron Liposomal Concentrate & Botanical Face Nectar'
    },
    {
      id: 'ing_blue_tansy',
      type: 'ingredient',
      title: 'Organic Moroccan Blue Tansy (Chamazulene)',
      subtitle: 'Powerful anti-inflammatory lipid repair oil for trans-epidermal barrier recovery',
      categoryName: 'Alpine Botanical',
      badge: 'Barrier Repair',
      actionType: 'open_product',
      details: 'Present in: Nocturne Lipid Recovery Balm'
    },
    {
      id: 'ing_ashwagandha',
      type: 'ingredient',
      title: 'KSM-66 Full-Spectrum Ashwagandha Extract',
      subtitle: 'Adaptogenic withanolides supporting circadian cortisol stabilization',
      categoryName: 'Adaptogen',
      badge: 'Circadian Balance',
      actionType: 'open_product',
      details: 'Present in: Calm-Filled Medjool Dates & Restorative Herbal Elixirs'
    },
    {
      id: 'ing_tremella',
      type: 'ingredient',
      title: 'Tremella Fuciformis (Snow Mushroom Hyaluronic Bio-Polymer)',
      subtitle: 'Holds 500x its weight in water, penetrating deeper than standard HA',
      categoryName: 'Bio-Ferment',
      badge: 'Hydration',
      actionType: 'open_product',
      details: 'Present in: Celestial Cellular Serum'
    }
  ];

  const scienceAssays: SearchResultItem[] = [
    {
      id: 'sci_nad_assay',
      type: 'science',
      title: 'Mitochondrial NAD+ Quantification Assay',
      subtitle: 'ISO-17025 certified laboratory validation showing +240% intracellular NAD+ upregulation within 28 days',
      categoryName: 'Clinical Research',
      badge: 'Clinical Study',
      navTab: 'pharmaceuticals',
      actionType: 'navigate'
    },
    {
      id: 'sci_dermal_hydra',
      type: 'science',
      title: 'Trans-Epidermal Water Loss (TEWL) Barrier Index',
      subtitle: 'Demonstrated a 48% reduction in TEWL and 72-hour moisture lock with bio-fermented oat ceramides',
      categoryName: 'Dermatological Trial',
      badge: 'In-Vivo Trial',
      navTab: 'pharmaceuticals',
      actionType: 'navigate'
    },
    {
      id: 'sci_circadian_spec',
      type: 'science',
      title: '650nm / 850nm Photobiomodulation Circadian Reset',
      subtitle: 'Anchors morning cortisol peak at 10,000 lux and melatonin secretion in evening nocturnal spectrum',
      categoryName: 'Photobiology',
      badge: 'Circadian Trial',
      navTab: 'ecosystem',
      actionType: 'navigate'
    }
  ];

  // Map products to SearchResultItems
  const productResults: SearchResultItem[] = useMemo(() => {
    return products.map(p => ({
      id: `prod_${p.id}`,
      type: 'product',
      title: p.name,
      subtitle: `${p.tagline} • ${p.description.slice(0, 110)}...`,
      categoryName: p.category.replace('_', ' ').toUpperCase(),
      badge: p.isBestSeller ? 'Best Seller' : p.clinicalProfile?.doctorLed ? 'Clinical' : 'Botanical',
      price: p.basePrice,
      productRef: p,
      actionType: 'open_product'
    }));
  }, [products]);

  // Combine all items into a unified index
  const allSearchItems: SearchResultItem[] = useMemo(() => {
    return [...productResults, ...bioIngredients, ...siteSections, ...scienceAssays];
  }, [productResults]);

  // Execute Search
  const filteredResults = useMemo(() => {
    const q = query.toLowerCase().trim();
    
    return allSearchItems.filter(item => {
      // Filter by category tab
      if (selectedFilter === 'products' && item.type !== 'product') return false;
      if (selectedFilter === 'ingredients' && item.type !== 'ingredient') return false;
      if (selectedFilter === 'sections' && item.type !== 'section') return false;
      if (selectedFilter === 'science' && item.type !== 'science') return false;

      if (!q) return true;

      // Full text search
      const matchesTitle = item.title.toLowerCase().includes(q);
      const matchesSubtitle = item.subtitle.toLowerCase().includes(q);
      const matchesCategory = item.categoryName.toLowerCase().includes(q);
      const matchesBadge = item.badge?.toLowerCase().includes(q);
      const matchesDetails = item.details?.toLowerCase().includes(q);

      // Deep product search (ingredients, tags, benefits)
      let matchesProductMeta = false;
      if (item.productRef) {
        matchesProductMeta = 
          item.productRef.tags.some(t => t.toLowerCase().includes(q)) ||
          item.productRef.ingredients.some(i => i.toLowerCase().includes(q)) ||
          item.productRef.benefits.some(b => b.toLowerCase().includes(q)) ||
          item.productRef.variants.some(v => v.title.toLowerCase().includes(q) || v.sku.toLowerCase().includes(q));
      }

      return matchesTitle || matchesSubtitle || matchesCategory || matchesBadge || matchesDetails || matchesProductMeta;
    });
  }, [allSearchItems, query, selectedFilter]);

  const handleItemClick = (item: SearchResultItem) => {
    if (item.actionType === 'open_product' && item.productRef) {
      onSelectProduct(item.productRef);
      onClose();
    } else if (item.actionType === 'open_product' && !item.productRef) {
      // Find matching product for ingredient
      const matched = products.find(p => 
        p.ingredients.some(ing => ing.toLowerCase().includes(query.toLowerCase())) ||
        p.name.toLowerCase().includes(query.toLowerCase())
      ) || products[0];
      onSelectProduct(matched);
      onClose();
    } else if (item.actionType === 'navigate' && item.navTab) {
      onNavigateToTab(item.navTab);
      onClose();
    } else if (item.actionType === 'open_advisor') {
      onClose();
      onOpenAdvisor();
    } else if (item.actionType === 'open_auth') {
      onClose();
      onOpenAuth();
    }
  };

  const handleQuickAdd = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    const variant = product.variants[0];
    onAddToCart(product, variant, product.isSubscriptionEligible);
    setAddedSku(product.id);
    setTimeout(() => setAddedSku(null), 1500);
  };

  const popularChips = [
    'Cellular NMN',
    'Marine Collagen',
    'Kashmiri Saffron',
    'Blue Tansy',
    'Best Sellers',
    'Pune HQ',
    'AI Routine',
    '50% VIP'
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-start justify-center p-3 sm:p-6 pt-12 sm:pt-16 animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-[#FAF8F5] rounded-3xl border border-[#E7E2D8] shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        
        {/* Search Header Bar */}
        <div className="p-4 sm:p-6 border-b border-[#E7E2D8] bg-[#F4F1EB] flex flex-col gap-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex-1 relative flex items-center">
              <Search className="w-5 h-5 text-[#8C6D46] absolute left-4 pointer-events-none" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search products, bio-actives, NMN, ingredients, labs, or global HQ..."
                className="w-full bg-white border border-[#DFD9CE] focus:border-[#8C6D46] rounded-2xl pl-12 pr-10 py-3.5 text-sm sm:text-base text-[#1C1A17] placeholder-[#9E9587] focus:outline-none shadow-xs transition-all"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="absolute right-3.5 p-1 rounded-full text-[#7A7265] hover:text-[#1C1A17] hover:bg-[#EAE5DC] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <button
              onClick={onClose}
              className="p-2.5 rounded-full bg-[#EAE5DB] hover:bg-[#1C1A17] text-[#5A5348] hover:text-[#FAF8F5] transition-all cursor-pointer shadow-xs shrink-0"
              aria-label="Close Search"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Suggestions and Filter Tabs */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
            {/* Filter Categories */}
            <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none text-xs font-medium">
              {[
                { id: 'all', label: 'All Results' },
                { id: 'products', label: 'Products' },
                { id: 'ingredients', label: 'Bio-Actives & Ingredients' },
                { id: 'sections', label: 'Sections & HQ' },
                { id: 'science', label: 'Clinical Science' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setSelectedFilter(tab.id as SearchCategoryFilter)}
                  className={`px-3 py-1.5 rounded-full transition-all cursor-pointer whitespace-nowrap text-[11px] uppercase tracking-wider ${
                    selectedFilter === tab.id
                      ? 'bg-[#1C1A17] text-[#FAF8F5] font-semibold shadow-xs'
                      : 'bg-white text-[#5A5348] border border-[#DFD9CE] hover:border-[#8C6D46]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Total Results Counter */}
            <div className="text-[11px] font-mono text-[#7A7265] self-end sm:self-center">
              {filteredResults.length} matches found
            </div>
          </div>

          {/* Quick Trending Keywords */}
          {!query && (
            <div className="flex items-center gap-2 overflow-x-auto scrollbar-none text-[11px] pt-1">
              <span className="text-[#8C8375] font-semibold uppercase text-[10px] tracking-wider shrink-0 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-[#8C6D46]" /> Popular:
              </span>
              {popularChips.map((chip, idx) => (
                <button
                  key={idx}
                  onClick={() => setQuery(chip)}
                  className="px-2.5 py-1 rounded-lg bg-[#FAF8F5] hover:bg-[#1C1A17] text-[#5A5348] hover:text-[#FAF8F5] border border-[#E7E2D8] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {chip}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Results List */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-3 bg-[#FAF8F5]">
          {filteredResults.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <div className="w-14 h-14 rounded-full bg-[#EAE5DB] text-[#7A7265] flex items-center justify-center mx-auto">
                <Search className="w-6 h-6" />
              </div>
              <h4 className="font-serif text-lg text-[#1C1A17]">No Matching Results Found</h4>
              <p className="text-xs text-[#7A7265] max-w-sm mx-auto">
                We couldn't find any products or documents matching "<strong className="text-[#1C1A17]">{query}</strong>". Try searching for <span className="underline cursor-pointer" onClick={() => setQuery('NMN')}>NMN</span>, <span className="underline cursor-pointer" onClick={() => setQuery('Collagen')}>Collagen</span>, or <span className="underline cursor-pointer" onClick={() => setQuery('Best Sellers')}>Best Sellers</span>.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-2.5">
              {filteredResults.map(item => (
                <div
                  key={item.id}
                  onClick={() => handleItemClick(item)}
                  className="p-4 rounded-2xl bg-white border border-[#E7E2D8] hover:border-[#8C6D46] hover:shadow-md transition-all cursor-pointer flex items-center justify-between gap-4 group"
                >
                  {/* Left Icon / Image Thumbnail */}
                  <div className="flex items-center gap-3.5 min-w-0">
                    {item.productRef ? (
                      <img
                        src={item.productRef.images[0]}
                        alt={item.title}
                        className="w-14 h-14 rounded-xl object-cover border border-[#E7E2D8] shrink-0 group-hover:scale-105 transition-transform"
                      />
                    ) : item.type === 'ingredient' ? (
                      <div className="w-14 h-14 rounded-xl bg-[#F6F2EA] border border-[#E7E2D8] flex items-center justify-center text-[#8C6D46] shrink-0">
                        <Leaf className="w-6 h-6" />
                      </div>
                    ) : item.type === 'science' ? (
                      <div className="w-14 h-14 rounded-xl bg-[#F4F1EB] border border-[#E7E2D8] flex items-center justify-center text-[#8C6D46] shrink-0">
                        <FlaskConical className="w-6 h-6" />
                      </div>
                    ) : (
                      <div className="w-14 h-14 rounded-xl bg-[#1C1A17] text-[#C5A880] flex items-center justify-center shrink-0">
                        <Sparkles className="w-6 h-6" />
                      </div>
                    )}

                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-serif text-sm sm:text-base font-medium text-[#1C1A17] group-hover:text-[#8C6D46] transition-colors truncate">
                          {item.title}
                        </span>
                        {item.badge && (
                          <span className="text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[#F4F1EB] text-[#8C6D46] border border-[#E7E2D8]">
                            {item.badge}
                          </span>
                        )}
                        <span className="text-[10px] uppercase font-mono tracking-wider text-[#A69E94]">
                          {item.categoryName}
                        </span>
                      </div>

                      <p className="text-xs text-[#6A6356] line-clamp-1">
                        {item.subtitle}
                      </p>

                      {item.details && (
                        <p className="text-[11px] text-[#8C6D46] font-medium italic">
                          {item.details}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Right Action / Price */}
                  <div className="flex items-center gap-3 shrink-0">
                    {item.price !== undefined && (
                      <div className="text-right">
                        <span className="font-mono font-bold text-sm text-[#1C1A17]">
                          ${item.price.toFixed(2)}
                        </span>
                        <span className="text-[10px] text-[#7A7265] block font-mono">USD</span>
                      </div>
                    )}

                    {item.productRef ? (
                      <button
                        onClick={e => handleQuickAdd(e, item.productRef!)}
                        className={`p-2.5 rounded-xl border transition-all cursor-pointer flex items-center gap-1.5 text-xs font-semibold ${
                          addedSku === item.productRef.id
                            ? 'bg-[#3A5A40] text-white border-[#3A5A40]'
                            : 'bg-[#1C1A17] hover:bg-[#332F2B] text-[#FAF8F5] border-[#1C1A17]'
                        }`}
                        title="Add to Bag"
                      >
                        {addedSku === item.productRef.id ? (
                          <>
                            <Check className="w-4 h-4" />
                            <span className="hidden sm:inline">Added</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-4 h-4 text-[#C5A880]" />
                            <span className="hidden sm:inline">Add to Bag</span>
                          </>
                        )}
                      </button>
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-[#F4F1EB] group-hover:bg-[#1C1A17] group-hover:text-[#FAF8F5] text-[#5A5348] flex items-center justify-center transition-colors">
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Search Footer */}
        <div className="p-3.5 sm:p-4 border-t border-[#E7E2D8] bg-[#F4F1EB] flex flex-wrap items-center justify-between text-xs text-[#7A7265]">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-white border border-[#DFD9CE] font-mono text-[10px] text-[#1C1A17]">ESC</kbd> to Close
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-white border border-[#DFD9CE] font-mono text-[10px] text-[#1C1A17]">↵</kbd> to Select
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono text-[#8C6D46]">
              All-Entity Neural & Relational Search Engine
            </span>
          </div>
        </div>

      </div>
    </div>
  );
};
