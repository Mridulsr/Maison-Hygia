import React, { useState } from 'react';
import { Search, Star, Sparkles, Check, ArrowRight, ShieldCheck, RefreshCw, Zap, Heart, Leaf, Sun, Coffee, Users, Moon, SlidersHorizontal } from 'lucide-react';
import { Product, ProductVariant, Category } from '../types';

interface StorefrontProps {
  products: Product[];
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, variant: ProductVariant, isSubscription: boolean) => void;
  onOpenAdvisor: () => void;
  onOpenAuth: () => void;
  onOpenSearch?: () => void;
  onOpenStory: () => void;
  onOpenContact: () => void;
  onNavigateToBestSellers?: () => void;
  onNavigateToPharmaceuticals?: () => void;
  onNavigateToOperations?: () => void;
}

export const Storefront: React.FC<StorefrontProps> = ({
  products,
  selectedCategory,
  setSelectedCategory,
  onSelectProduct,
  onAddToCart,
  onOpenAdvisor,
  onOpenAuth,
  onOpenSearch,
  onOpenStory,
  onOpenContact,
  onNavigateToBestSellers,
  onNavigateToPharmaceuticals,
  onNavigateToOperations
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});
  const [subscriptionSelections, setSubscriptionSelections] = useState<Record<string, boolean>>({});
  const [addedAnimationSKU, setAddedAnimationSKU] = useState<string | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterJoined, setNewsletterJoined] = useState(false);

  // Filter products by category and search
  const filteredProducts = products.filter(product => {
    let matchesCategory = true;
    if (selectedCategory === 'botanical_beauty') {
      matchesCategory = product.category === 'botanical_beauty';
    } else if (selectedCategory === 'ritual_snacks') {
      matchesCategory = product.category === 'ritual_snacks';
    } else if (selectedCategory === 'home_lifestyle') {
      matchesCategory = product.category === 'home_lifestyle';
    } else if (selectedCategory === 'personal_care') {
      matchesCategory = product.category === 'personal_care';
    } else if (selectedCategory === 'pharmaceuticals') {
      matchesCategory = product.category === 'pharmaceuticals' || product.category === 'clinical_labs';
    } else if (selectedCategory === 'founder_collection') {
      matchesCategory = product.category === 'founder_collection' || product.category === 'gift_sets';
    }

    const query = searchQuery.toLowerCase().trim();
    const matchesSearch = !query ||
      product.name.toLowerCase().includes(query) ||
      product.tagline.toLowerCase().includes(query) ||
      product.tags.some(t => t.toLowerCase().includes(query)) ||
      product.ingredients.some(i => i.toLowerCase().includes(query));

    return matchesCategory && matchesSearch;
  });

  // Sort products
  if (sortBy === 'price-asc') {
    filteredProducts.sort((a, b) => a.basePrice - b.basePrice);
  } else if (sortBy === 'price-desc') {
    filteredProducts.sort((a, b) => b.basePrice - a.basePrice);
  } else if (sortBy === 'rating') {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  }

  const handleVariantChange = (productId: string, variantId: string) => {
    setSelectedVariants(prev => ({ ...prev, [productId]: variantId }));
  };

  const handleSubscriptionToggle = (productId: string, val: boolean) => {
    setSubscriptionSelections(prev => ({ ...prev, [productId]: val }));
  };

  const handleQuickAdd = (product: Product) => {
    const activeVariantId = selectedVariants[product.id] || product.variants[0].id;
    const variant = product.variants.find(v => v.id === activeVariantId) || product.variants[0];
    const isSubscription = !!subscriptionSelections[product.id];

    onAddToCart(product, variant, isSubscription);

    setAddedAnimationSKU(variant.id);
    setTimeout(() => {
      setAddedAnimationSKU(null);
    }, 1500);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterJoined(true);
    setTimeout(() => {
      onOpenAuth();
    }, 800);
  };

  return (
    <div className="space-y-20 pb-20">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-[#1C1A17] text-[#FAF8F5] p-8 sm:p-14 lg:p-20 border border-[#2D2A26] shadow-2xl">
        {/* Editorial Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1800&q=85"
            alt="Maison Hygia founder's collection — body wash, shampoo, face serum, ritual clusters, makhana and calm-filled dates on warm stone"
            className="w-full h-full object-cover object-center opacity-30 scale-105 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1C1A17] via-[#1C1A17]/85 to-transparent" />
        </div>

        <div className="relative z-10 max-w-2xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2A2723]/90 border border-[#3E3A34] text-xs text-[#D1B896] tracking-[0.2em] uppercase font-medium">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Maison Hygia Founder's Collection</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight leading-[1.1] text-[#FAF8F5]">
            Rituals that <br />
            <span className="italic font-normal text-[#D1B896]">nourish you.</span>
          </h1>

          <div className="space-y-2">
            <p className="text-base sm:text-lg text-[#E0D9CE] font-light leading-relaxed">
              Beauty for your skin. Nourishment for your body.
            </p>
            <p className="text-xs sm:text-sm text-[#A69E94] tracking-wider uppercase font-medium">
              Every day. In every thoughtful choice.
            </p>
          </div>

          <div className="pt-4 flex flex-wrap items-center gap-4">
            <button
              onClick={() => {
                const el = document.getElementById('the-moments');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-[#C5A880] hover:bg-[#B3956E] text-[#1C1A17] px-8 py-4 rounded-full text-xs font-semibold tracking-[0.2em] uppercase transition-all shadow-lg flex items-center gap-2.5 cursor-pointer"
            >
              <span>Discover the Ritual</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onOpenAuth}
              className="bg-[#2A2723]/90 hover:bg-[#38342F] text-[#FAF8F5] border border-[#403B33] px-6 py-4 rounded-full text-xs font-medium tracking-widest uppercase transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Sign Up — 50% Off First Order</span>
            </button>
          </div>

          {/* Luxury Badges Strip */}
          <div className="pt-8 border-t border-[#2E2B27]/80 flex flex-wrap items-center gap-4 sm:gap-6 text-xs text-[#C5BBAE] font-medium tracking-wider">
            <span className="flex items-center gap-1.5">
              <Leaf className="w-3.5 h-3.5 text-[#C5A880]" /> Rooted in Nature
            </span>
            <span className="text-[#4A4339]">•</span>
            <span className="flex items-center gap-1.5">
              <Heart className="w-3.5 h-3.5 text-[#C5A880]" /> Cruelty Free
            </span>
            <span className="text-[#4A4339]">•</span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C5A880]" /> Clean Ingredients
            </span>
            <span className="text-[#4A4339]">•</span>
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" /> Modern Wellness
            </span>
            <span className="text-[#4A4339]">•</span>
            <span>Made for Modern Living</span>
          </div>
        </div>
      </section>

      {/* 2. The Maison Hygia Ritual Section */}
      <section className="text-center max-w-3xl mx-auto space-y-4 px-4">
        <span className="text-[11px] font-medium tracking-[0.3em] text-[#8C6D46] uppercase block">
          The Maison Hygia Ritual
        </span>
        <h2 className="font-serif text-3xl sm:text-5xl text-[#1C1A17] font-light tracking-tight">
          More Than Products. <br />
          <span className="italic">A Daily Ritual.</span>
        </h2>
        <p className="text-sm sm:text-base text-[#6B6356] font-light leading-relaxed pt-2">
          At Maison Hygia, beauty doesn't begin with skincare alone. It begins with the rituals you choose every day—from what you nourish your body with to how you care for your skin. We believe wellness is most powerful when every moment becomes intentional.
        </p>
      </section>

      {/* 3. The moments that make it (5 Cards) */}
      <section id="the-moments" className="space-y-8">
        <div className="text-center space-y-2">
          <span className="text-[11px] font-medium tracking-[0.25em] text-[#8C6D46] uppercase block">
            The moments that make it
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl text-[#1C1A17] font-light">
            Ritual is not a routine. <span className="italic">It is a feeling.</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
          {/* 1. Glow */}
          <div 
            onClick={() => {
              setSelectedCategory('ritual_snacks');
              const el = document.getElementById('catalog-grid');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="group relative rounded-2xl overflow-hidden bg-[#FAF8F5] border border-[#E7E2D8] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer"
          >
            <div className="h-48 overflow-hidden relative">
              <img
                src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80"
                alt="Woman reading in golden morning light with tea and Golden Glow Makhana"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-3 left-3 bg-[#FAF8F5]/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase text-[#1C1A17]">
                01 • Glow
              </div>
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between space-y-1">
              <h4 className="font-serif text-lg font-medium text-[#1C1A17]">Begin beautifully.</h4>
              <p className="text-xs text-[#7A7265] leading-relaxed">
                Golden morning light, herbal tea and Golden Glow Makhana to awaken radiance.
              </p>
            </div>
          </div>

          {/* 2. Nourish */}
          <div 
            onClick={() => {
              setSelectedCategory('ritual_snacks');
              const el = document.getElementById('catalog-grid');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="group relative rounded-2xl overflow-hidden bg-[#FAF8F5] border border-[#E7E2D8] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer"
          >
            <div className="h-48 overflow-hidden relative">
              <img
                src="https://images.unsplash.com/photo-1508746829417-e6f548d8d6ed?auto=format&fit=crop&w=600&q=80"
                alt="Breakfast table with Rose Saffron Almond Clusters, fresh flowers, and journal"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-3 left-3 bg-[#FAF8F5]/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase text-[#1C1A17]">
                02 • Nourish
              </div>
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between space-y-1">
              <h4 className="font-serif text-lg font-medium text-[#1C1A17]">Feed your body with intention.</h4>
              <p className="text-xs text-[#7A7265] leading-relaxed">
                Rose Saffron Almond Clusters with mindful morning journaling.
              </p>
            </div>
          </div>

          {/* 3. Care */}
          <div 
            onClick={() => {
              setSelectedCategory('botanical_beauty');
              const el = document.getElementById('catalog-grid');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="group relative rounded-2xl overflow-hidden bg-[#FAF8F5] border border-[#E7E2D8] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer"
          >
            <div className="h-48 overflow-hidden relative">
              <img
                src="https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80"
                alt="Serene bathroom with Face Serum, linen towel, and stone basin"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-3 left-3 bg-[#FAF8F5]/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase text-[#1C1A17]">
                03 • Care
              </div>
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between space-y-1">
              <h4 className="font-serif text-lg font-medium text-[#1C1A17]">Care for what carries you.</h4>
              <p className="text-xs text-[#7A7265] leading-relaxed">
                Serene bathroom ritual with Cellular Face Serum and linen towel.
              </p>
            </div>
          </div>

          {/* 4. Gather */}
          <div 
            onClick={() => {
              setSelectedCategory('ritual_snacks');
              const el = document.getElementById('catalog-grid');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="group relative rounded-2xl overflow-hidden bg-[#FAF8F5] border border-[#E7E2D8] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer"
          >
            <div className="h-48 overflow-hidden relative">
              <img
                src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=600&q=80"
                alt="Friends sharing Heritage Cashew Clusters around a warm candlelit table"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-3 left-3 bg-[#FAF8F5]/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase text-[#1C1A17]">
                04 • Gather
              </div>
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between space-y-1">
              <h4 className="font-serif text-lg font-medium text-[#1C1A17]">Rituals are better together.</h4>
              <p className="text-xs text-[#7A7265] leading-relaxed">
                Sharing Heritage Cashew Clusters around a candlelit evening table.
              </p>
            </div>
          </div>

          {/* 5. Pause */}
          <div 
            onClick={() => {
              setSelectedCategory('ritual_snacks');
              const el = document.getElementById('catalog-grid');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="group relative rounded-2xl overflow-hidden bg-[#FAF8F5] border border-[#E7E2D8] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer"
          >
            <div className="h-48 overflow-hidden relative">
              <img
                src="https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=600&q=80"
                alt="Evening pause with Calm Filled Dates, tea, candle, and open book"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-3 left-3 bg-[#FAF8F5]/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase text-[#1C1A17]">
                05 • Pause
              </div>
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between space-y-1">
              <h4 className="font-serif text-lg font-medium text-[#1C1A17]">Slow down beautifully.</h4>
              <p className="text-xs text-[#7A7265] leading-relaxed">
                Nocturnal pause with Calm Filled Dates and organic tea before sleep.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. The Founder Collection (Two Worlds. One Ritual.) */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <span className="text-[11px] font-medium tracking-[0.3em] text-[#8C6D46] uppercase block">
            The Founder Collection
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1A17] font-light">
            Two worlds. <span className="italic font-normal">One ritual.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1: Botanical Beauty */}
          <div className="relative overflow-hidden rounded-3xl bg-[#F4EFEA] border border-[#E6DECة border-[#E6DFD4] shadow-md p-8 sm:p-12 flex flex-col justify-between space-y-8 group">
            <div className="space-y-4">
              <div className="h-64 rounded-2xl overflow-hidden border border-[#DFD7CB]">
                <img
                  src="https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80"
                  alt="Maison Hygia Botanical Beauty — body wash in a serene bathroom setting"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              <div className="space-y-2">
                <span className="text-[11px] font-semibold tracking-widest uppercase text-[#8C6D46] block">
                  Care, made into ritual.
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#1C1A17] font-light">
                  Botanical Beauty
                </h3>
                <p className="text-xs sm:text-sm text-[#6B6356] leading-relaxed font-light">
                  Slow-crafted cleansers and essentials that turn everyday moments into something intentional. For skin that feels nurtured, not stripped.
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                setSelectedCategory('botanical_beauty');
                const el = document.getElementById('catalog-grid');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#1C1A17] group-hover:text-[#8C6D46] transition-colors cursor-pointer"
            >
              <span>Discover Botanical Beauty</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Card 2: Founder Ritual Snacks */}
          <div className="relative overflow-hidden rounded-3xl bg-[#F4EFEA] border border-[#E6DFD4] shadow-md p-8 sm:p-12 flex flex-col justify-between space-y-8 group">
            <div className="space-y-4">
              <div className="h-64 rounded-2xl overflow-hidden border border-[#DFD7CB]">
                <img
                  src="https://images.unsplash.com/photo-1508746829417-e6f548d8d6ed?auto=format&fit=crop&w=800&q=80"
                  alt="Maison Hygia Founder Ritual Snacks — Rose Saffron Almond Clusters"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              <div className="space-y-2">
                <span className="text-[11px] font-semibold tracking-widest uppercase text-[#8C6D46] block">
                  Nourishment, reimagined.
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#1C1A17] font-light">
                  Founder Ritual Snacks
                </h3>
                <p className="text-xs sm:text-sm text-[#6B6356] leading-relaxed font-light">
                  Rose Saffron Almond Clusters and heritage-inspired bites made to accompany your rituals — beautiful enough to share, wholesome enough to savor.
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                setSelectedCategory('ritual_snacks');
                const el = document.getElementById('catalog-grid');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#1C1A17] group-hover:text-[#8C6D46] transition-colors cursor-pointer"
            >
              <span>Discover Ritual Snacks</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* 4.5 NEW: Company Expansion in Pharmaceuticals & Clinical Diagnostics */}
      <section className="bg-gradient-to-br from-[#1C1A17] via-[#2A2621] to-[#1C1A17] text-[#FAF8F5] p-8 sm:p-12 rounded-3xl border border-[#3E3A34] shadow-2xl relative overflow-hidden space-y-8">
        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-[#D1B896]/20 text-[#D1B896] px-3.5 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase border border-[#D1B896]/30">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Division Expansion • Hygia Clinic & Labs</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-4xl text-[#FAF8F5] leading-tight">
              Maison Hygia is Expanding into <br className="hidden sm:inline" />
              <span className="italic font-normal text-[#D1B896]">Clinical Pharmaceuticals & Longevity</span>
            </h2>
            <p className="text-[#D5CEBF] text-xs sm:text-sm leading-relaxed">
              Advancing from botanical rituals into doctor-supervised preventative medicine. Discover our <strong>54-Biomarker At-Home Metabolic Panels</strong>, <strong>99.8% Pure Liposomal NMN Longevity Bio-Ceuticals</strong>, and <strong>Medical-Grade Titanium Biometric Rings</strong>.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
            {onNavigateToPharmaceuticals && (
              <button
                onClick={onNavigateToPharmaceuticals}
                className="w-full sm:w-auto px-5 py-3 rounded-full bg-[#C5A880] hover:bg-[#B3956E] text-[#1C1A17] font-semibold text-xs tracking-widest uppercase transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Pharmaceuticals</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}

            {onNavigateToBestSellers && (
              <button
                onClick={onNavigateToBestSellers}
                className="w-full sm:w-auto px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 text-[#FAF8F5] border border-white/20 font-semibold text-xs tracking-widest uppercase transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Best-Sellers</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}

            {onNavigateToOperations && (
              <button
                onClick={onNavigateToOperations}
                className="w-full sm:w-auto px-5 py-3 rounded-full bg-[#8C6D46] hover:bg-[#785C3A] text-[#FAF8F5] font-semibold text-xs tracking-widest uppercase transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>India & Global HQ</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* 3 Key Clinical Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-[#3E3A34] text-xs">
          <div className="bg-[#FAF8F5]/5 border border-[#FAF8F5]/10 p-4 rounded-2xl">
            <span className="text-[#D1B896] font-bold block mb-1">01. Doctor-Led Lab Panels</span>
            <p className="text-[#A69E94] text-[11px]">CLIA-certified at-home collection testing ApoB, fasting insulin & biological age with MD telehealth reviews.</p>
          </div>
          <div className="bg-[#FAF8F5]/5 border border-[#FAF8F5]/10 p-4 rounded-2xl">
            <span className="text-[#D1B896] font-bold block mb-1">02. Pharma-Grade Bio-Ceuticals</span>
            <p className="text-[#A69E94] text-[11px]">99.8% pure cGMP liposomal NMN, Sirtuin activators and physician-compounded circadian neuro-sleep compounds.</p>
          </div>
          <div className="bg-[#FAF8F5]/5 border border-[#FAF8F5]/10 p-4 rounded-2xl">
            <span className="text-[#D1B896] font-bold block mb-1">03. Hygia Sense Wearables</span>
            <p className="text-[#A69E94] text-[11px]">Continuous medical-grade HRV, skin thermometry, and real-time synchronization with Hygia AI Companion.</p>
          </div>
        </div>
      </section>

      {/* 5. Product Catalog & Filter Grid */}
      <section id="catalog-grid" className="space-y-8 pt-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-[#E7E2D8] pb-6">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            {[
              { id: 'all', label: 'All 5 Pillars' },
              { id: 'botanical_beauty', label: 'Botanical Beauty' },
              { id: 'ritual_snacks', label: 'Wellness Nutrition' },
              { id: 'home_lifestyle', label: 'Home & Lifestyle' },
              { id: 'personal_care', label: 'Personal Care' },
              { id: 'pharmaceuticals', label: '🧬 Pharmaceuticals & Labs' },
              { id: 'founder_collection', label: "Founder's Sets" }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setSelectedCategory(tab.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-medium tracking-wider uppercase transition-all whitespace-nowrap cursor-pointer ${
                  selectedCategory === tab.id
                    ? 'bg-[#1C1A17] text-[#FAF8F5] shadow-sm font-semibold'
                    : 'bg-[#EFECE6] text-[#5A5348] hover:bg-[#E2DDD3]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative w-full sm:w-60">
              <Search className="w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C8375]" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Filter current view..."
                className="w-full bg-[#FFFFFF] border border-[#DFD9CE] rounded-full pl-9 pr-4 py-2 text-xs text-[#1C1A17] placeholder-[#9E9587] focus:outline-none focus:ring-1 focus:ring-[#8C6D46] transition-all"
              />
            </div>

            {onOpenSearch && (
              <button
                type="button"
                onClick={onOpenSearch}
                className="px-3.5 py-2 rounded-full bg-[#1C1A17] hover:bg-[#332F2B] text-[#FAF8F5] text-xs font-semibold tracking-wider transition-all cursor-pointer flex items-center gap-1.5 shadow-xs shrink-0"
                title="Search across all products, ingredients, labs, and HQ"
              >
                <Search className="w-3.5 h-3.5 text-[#C5A880]" />
                <span className="hidden sm:inline">Search in All</span>
                <span className="sm:hidden">All</span>
                <kbd className="hidden md:inline px-1 py-0.2 bg-[#2A2723] rounded text-[9px] font-mono text-[#C5A880]">⌘K</kbd>
              </button>
            )}

            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value as any)}
              className="bg-[#FFFFFF] border border-[#DFD9CE] rounded-full px-3 py-2 text-xs text-[#5A5348] focus:outline-none focus:ring-1 focus:ring-[#8C6D46] cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-[#FAF8F5] rounded-3xl border border-[#E7E2D8] p-8 space-y-4">
            <Sparkles className="w-8 h-8 text-[#8C6D46] mx-auto opacity-50" />
            <h3 className="font-serif text-xl text-[#1C1A17]">No rituals match your search</h3>
            <p className="text-xs text-[#7A7265]">Try exploring other ingredients or reset category filters.</p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="px-6 py-2.5 bg-[#1C1A17] text-[#FAF8F5] rounded-full text-xs font-semibold tracking-wider uppercase cursor-pointer"
            >
              View All Rituals
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map(product => {
              const activeVariantId = selectedVariants[product.id] || product.variants[0].id;
              const activeVariant = product.variants.find(v => v.id === activeVariantId) || product.variants[0];
              const isSub = !!subscriptionSelections[product.id];
              const currentPrice = isSub ? activeVariant.price * 0.85 : activeVariant.price;
              const isLowStock = activeVariant.inventoryCount <= 30;

              return (
                <div
                  key={product.id}
                  className="group bg-[#FFFFFF] rounded-3xl border border-[#E7E2D8] hover:border-[#C5A880] transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col justify-between overflow-hidden"
                >
                  {/* Image & Badges */}
                  <div className="relative overflow-hidden bg-[#FAF8F5] aspect-[4/3] cursor-pointer" onClick={() => onSelectProduct(product)}>
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />

                    {/* Stock Alert Badge */}
                    <div className="absolute top-3.5 left-3.5 flex flex-col gap-1.5">
                      {product.isBestSeller && (
                        <span className="bg-[#1C1A17] text-[#FAF8F5] text-[10px] font-semibold tracking-widest uppercase px-2.5 py-1 rounded-full shadow-sm">
                          Founder Favorite
                        </span>
                      )}
                      {isLowStock && (
                        <span className="bg-[#B91C1C] text-[#FFFFFF] text-[10px] font-semibold tracking-wider px-2 py-0.5 rounded-full shadow-sm">
                          Only {activeVariant.inventoryCount} left
                        </span>
                      )}
                    </div>

                    {/* Category Label */}
                    <div className="absolute top-3.5 right-3.5 bg-[#FAF8F5]/90 backdrop-blur-sm text-[#1C1A17] text-[10px] font-medium tracking-wider uppercase px-2.5 py-1 rounded-full">
                      {product.category === 'botanical_beauty' 
                        ? 'Botanical Beauty' 
                        : product.category === 'ritual_snacks' 
                        ? 'Ritual Snack' 
                        : product.category === 'pharmaceuticals'
                        ? '🧬 Clinical Pharma'
                        : 'Founder Set'}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-2">
                      <div className="flex items-center gap-1.5 text-xs text-[#8C6D46]">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-[#C5A880] text-[#C5A880]" />
                          ))}
                        </div>
                        <span className="font-semibold text-[#1C1A17]">{product.rating}</span>
                        <span className="text-[#9E9587]">({product.reviewCount})</span>
                      </div>

                      <h3
                        onClick={() => onSelectProduct(product)}
                        className="font-serif text-xl text-[#1C1A17] font-medium cursor-pointer hover:text-[#8C6D46] transition-colors leading-tight"
                      >
                        {product.name}
                      </h3>

                      <p className="text-xs text-[#6B6356] line-clamp-2 leading-relaxed">
                        {product.tagline}
                      </p>
                    </div>

                    {/* Variant Selector */}
                    {product.variants.length > 1 && (
                      <div className="space-y-1.5 pt-1">
                        <label className="text-[10px] font-semibold tracking-wider uppercase text-[#8C8375] block">
                          Select Variant / Size:
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                          {product.variants.map(v => (
                            <button
                              key={v.id}
                              type="button"
                              onClick={() => handleVariantChange(product.id, v.id)}
                              className={`px-3 py-1.5 rounded-xl text-[11px] font-medium border text-left truncate transition-all cursor-pointer ${
                                activeVariantId === v.id
                                  ? 'bg-[#1C1A17] text-[#FAF8F5] border-[#1C1A17]'
                                  : 'bg-[#FAF8F5] text-[#5A5348] border-[#DFD9CE] hover:border-[#B3956E]'
                              }`}
                            >
                              {v.title}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 15% Auto-Replenish Switch */}
                    {product.isSubscriptionEligible && (
                      <div
                        onClick={() => handleSubscriptionToggle(product.id, !isSub)}
                        className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                          isSub
                            ? 'bg-[#F7F3EB] border-[#C5A880] text-[#1C1A17]'
                            : 'bg-[#FAF8F5] border-[#E7E2D8] text-[#6B6356]'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <div className={`w-4 h-4 rounded-full flex items-center justify-center border ${isSub ? 'bg-[#1C1A17] border-[#1C1A17]' : 'border-[#9E9587]'}`}>
                            {isSub && <Check className="w-3 h-3 text-[#FAF8F5]" />}
                          </div>
                          <div>
                            <span className="text-xs font-semibold block">15% Auto-Replenish</span>
                            <span className="text-[10px] text-[#8C6D46]">Flexible 30/60 day deliveries • Cancel anytime</span>
                          </div>
                        </div>
                        <span className="text-xs font-bold text-[#2F6B3D]">Save 15%</span>
                      </div>
                    )}

                    {/* Price & Action Row */}
                    <div className="pt-2 border-t border-[#E7E2D8] flex items-center justify-between gap-4">
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="font-serif text-2xl font-semibold text-[#1C1A17]">
                            ${currentPrice.toFixed(2)}
                          </span>
                          {activeVariant.compareAtPrice && !isSub && (
                            <span className="text-xs text-[#9E9587] line-through">
                              ${activeVariant.compareAtPrice.toFixed(2)}
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] text-[#8C8375] block">
                          In Stock ({activeVariant.inventoryCount} units)
                        </span>
                      </div>

                      <button
                        onClick={() => handleQuickAdd(product)}
                        className={`px-5 py-3 rounded-full text-xs font-semibold tracking-wider uppercase transition-all shadow-md flex items-center gap-2 cursor-pointer ${
                          addedAnimationSKU === activeVariant.id
                            ? 'bg-[#2F6B3D] text-[#FAF8F5]'
                            : 'bg-[#1C1A17] hover:bg-[#332F2B] text-[#FAF8F5]'
                        }`}
                      >
                        {addedAnimationSKU === activeVariant.id ? (
                          <>
                            <Check className="w-4 h-4" />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>Add to Cart</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* 6. The Making: Crafted With Intention (4 Pillars) */}
      <section className="space-y-12 bg-[#FAF8F5] rounded-3xl border border-[#E7E2D8] p-8 sm:p-14 lg:p-16">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-[11px] font-medium tracking-[0.3em] text-[#8C6D46] uppercase block">
            The Making
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1A17] font-light">
            Crafted With Intention
          </h2>
          <p className="text-xs sm:text-sm text-[#6B6356] leading-relaxed font-light">
            Every Maison Hygia ritual begins long before it reaches your home—from thoughtful sourcing and careful formulation to beautiful design and everyday usability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Pillar 1: Thoughtfully Sourced */}
          <div className="bg-[#FFFFFF] rounded-2xl border border-[#E7E2D8] overflow-hidden p-6 space-y-4 shadow-sm flex flex-col justify-between">
            <div className="space-y-3">
              <div className="h-44 rounded-xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1508746829417-e6f548d8d6ed?auto=format&fit=crop&w=600&q=80"
                  alt="Premium almonds, saffron threads, makhana and fresh herbs on warm linen"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-serif text-lg text-[#1C1A17] font-medium">Thoughtfully Sourced</h3>
              <p className="text-xs text-[#6B6356] leading-relaxed">
                We carefully select ingredients for their quality, purity and character, creating rituals inspired by nature and designed for modern living.
              </p>
            </div>
          </div>

          {/* Pillar 2: Beautifully Crafted */}
          <div className="bg-[#FFFFFF] rounded-2xl border border-[#E7E2D8] overflow-hidden p-6 space-y-4 shadow-sm flex flex-col justify-between">
            <div className="space-y-3">
              <div className="h-44 rounded-xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80"
                  alt="Artisan hands formulating luxury cream in glass beakers on a stainless steel surface"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-serif text-lg text-[#1C1A17] font-medium">Beautifully Crafted</h3>
              <p className="text-xs text-[#6B6356] leading-relaxed">
                Every formulation is designed to balance efficacy, sensory experience and timeless simplicity.
              </p>
            </div>
          </div>

          {/* Pillar 3: Designed to Delight */}
          <div className="bg-[#FFFFFF] rounded-2xl border border-[#E7E2D8] overflow-hidden p-6 space-y-4 shadow-sm flex flex-col justify-between">
            <div className="space-y-3">
              <div className="h-44 rounded-xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80"
                  alt="Cream-colored premium packaging with gold foil monogram, ribbon and textured paper"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-serif text-lg text-[#1C1A17] font-medium">Designed to Delight</h3>
              <p className="text-xs text-[#6B6356] leading-relaxed">
                From the first touch to the final ritual, every detail is created to feel thoughtful, elegant and lasting.
              </p>
            </div>
          </div>

          {/* Pillar 4: Made for Everyday Rituals */}
          <div className="bg-[#FFFFFF] rounded-2xl border border-[#E7E2D8] overflow-hidden p-6 space-y-4 shadow-sm flex flex-col justify-between">
            <div className="space-y-3">
              <div className="h-44 rounded-xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80"
                  alt="Bathroom counter with skincare bottle, morning tea, snack bowl and linen on a wooden tray"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-serif text-lg text-[#1C1A17] font-medium">Made for Everyday Rituals</h3>
              <p className="text-xs text-[#6B6356] leading-relaxed">
                Wellness becomes meaningful when beautiful products become part of everyday life.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Newsletter Invitation Section */}
      <section className="relative overflow-hidden rounded-3xl bg-[#1C1A17] text-[#FAF8F5] p-8 sm:p-14 lg:p-16 border border-[#2D2A26] shadow-xl">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1508746829417-e6f548d8d6ed?auto=format&fit=crop&w=1600&q=80"
            alt="A linen-covered breakfast table with Maison Hygia body wash on a stone tray, a bowl of rose saffron almond clusters, and fresh botanicals in soft morning light"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1C1A17] via-[#1C1A17]/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-xl mx-auto text-center space-y-6">
          <span className="text-[11px] font-medium tracking-[0.3em] text-[#D1B896] uppercase block">
            Maison Hygia Invitation
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#FAF8F5] font-light">
            Stay Close to the Maison.
          </h2>
          <p className="text-xs sm:text-sm text-[#B8B0A4] leading-relaxed font-light">
            Be the first to discover new rituals, limited collections, thoughtful stories, and moments designed to inspire everyday living.
          </p>

          {newsletterJoined ? (
            <div className="p-4 rounded-2xl bg-[#2A2723] border border-[#3E3A34] text-[#D1B896] text-xs font-medium tracking-wider flex items-center justify-center gap-2 animate-fadeIn">
              <Check className="w-4 h-4" />
              <span>Welcome to the Maison. Opening your 50% discount registration...</span>
            </div>
          ) : (
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={e => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 bg-[#2A2723] border border-[#403B33] rounded-full px-5 py-3 text-xs text-[#FAF8F5] placeholder-[#8C8375] focus:outline-none focus:ring-1 focus:ring-[#C5A880]"
              />
              <button
                type="submit"
                className="bg-[#C5A880] hover:bg-[#B3956E] text-[#1C1A17] px-6 py-3 rounded-full text-xs font-semibold tracking-wider uppercase transition-all shadow-md whitespace-nowrap cursor-pointer"
              >
                Join the Maison
              </button>
            </form>
          )}
        </div>
      </section>

      {/* 8. Footer (Matching user prompt structure) */}
      <footer className="border-t border-[#E7E2D8] pt-12 pb-6 space-y-12 text-[#1C1A17]">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {/* Col 1 & 2: Brand & Motto */}
          <div className="md:col-span-2 space-y-3">
            <span className="font-serif text-2xl tracking-[0.2em] block font-light uppercase">
              MAISON HYGIA
            </span>
            <p className="text-xs text-[#7A7265] max-w-sm leading-relaxed font-light">
              Modern Rituals Rooted in Nature. Slow-crafted botanical cleansers and heritage nourishing snacks created with intention.
            </p>
            <div className="pt-2 flex items-center gap-3 text-xs text-[#8C6D46]">
              <button
                onClick={onOpenAuth}
                className="font-medium hover:underline cursor-pointer"
              >
                Join Maison Hygia — 50% off first order →
              </button>
            </div>
          </div>

          {/* Col 3: Collections */}
          <div className="space-y-3 text-xs">
            <h4 className="font-serif font-medium text-sm tracking-wider uppercase text-[#1C1A17]">Collections</h4>
            <ul className="space-y-2 text-[#6B6356]">
              <li>
                <button
                  onClick={() => {
                    setSelectedCategory('botanical_beauty');
                    const el = document.getElementById('catalog-grid');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-[#1C1A17] transition-colors cursor-pointer"
                >
                  Botanical Beauty
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setSelectedCategory('ritual_snacks');
                    const el = document.getElementById('catalog-grid');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-[#1C1A17] transition-colors cursor-pointer"
                >
                  Founder Collection
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setSelectedCategory('founder_collection');
                    const el = document.getElementById('catalog-grid');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-[#1C1A17] transition-colors cursor-pointer"
                >
                  Gift Sets
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: About */}
          <div className="space-y-3 text-xs">
            <h4 className="font-serif font-medium text-sm tracking-wider uppercase text-[#1C1A17]">About</h4>
            <ul className="space-y-2 text-[#6B6356]">
              <li>
                <button onClick={onOpenStory} className="hover:text-[#1C1A17] transition-colors cursor-pointer">
                  Our Story
                </button>
              </li>
              <li>
                <button onClick={onOpenStory} className="hover:text-[#1C1A17] transition-colors cursor-pointer">
                  Journal
                </button>
              </li>
              <li>
                <button onClick={onOpenContact} className="hover:text-[#1C1A17] transition-colors cursor-pointer">
                  Careers
                </button>
              </li>
            </ul>
          </div>

          {/* Col 5: Support & Social */}
          <div className="space-y-3 text-xs">
            <h4 className="font-serif font-medium text-sm tracking-wider uppercase text-[#1C1A17]">Support</h4>
            <ul className="space-y-2 text-[#6B6356]">
              <li>
                <button onClick={onOpenContact} className="hover:text-[#1C1A17] transition-colors cursor-pointer">
                  Contact
                </button>
              </li>
              <li>
                <button onClick={onOpenContact} className="hover:text-[#1C1A17] transition-colors cursor-pointer">
                  Shipping & Returns
                </button>
              </li>
              <li>
                <button onClick={onOpenContact} className="hover:text-[#1C1A17] transition-colors cursor-pointer">
                  FAQ
                </button>
              </li>
            </ul>
            <div className="pt-2 flex items-center gap-4 text-xs text-[#8C8375]">
              <a 
                href="https://instagram.com/maisonhygia" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-[#1C1A17] transition-colors"
              >
                Instagram
              </a>
              <a 
                href="https://www.linkedin.com/in/maison-hygia-6b8553428/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-[#1C1A17] transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-[#E7E2D8] pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#8C8375] gap-4">
          <p>© 2026 Maison Hygia. Modern Rituals Rooted in Nature.</p>
          <div className="flex items-center gap-4">
            <span>PCI-DSS SAQ-A Compliant</span>
            <span>•</span>
            <span>U.S. & International Delivery</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
