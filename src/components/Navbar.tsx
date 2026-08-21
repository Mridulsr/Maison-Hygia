import React, { useRef, useState, useEffect } from 'react';
import { 
  Sparkles, ShoppingBag, Layers, Activity, RotateCcw, User, Award, 
  FlaskConical, Building2, ChevronLeft, ChevronRight, ShieldCheck,
  Server, MessageSquare, Terminal, Search, LogOut, Lock
} from 'lucide-react';
import { Cart } from '../types';

interface NavbarProps {
  activeTab: 'storefront' | 'bestsellers' | 'pharmaceuticals' | 'operations' | 'ecosystem' | 'architecture' | 'scale' | 'backend' | 'login' | 'logout';
  setActiveTab: (tab: 'storefront' | 'bestsellers' | 'pharmaceuticals' | 'operations' | 'ecosystem' | 'architecture' | 'scale' | 'backend' | 'login' | 'logout') => void;
  cart: Cart;
  user?: { name: string; email: string } | null;
  onOpenCart: () => void;
  onOpenAdvisor: () => void;
  onOpenChatbot?: () => void;
  onOpenSearch: () => void;
  onResetCatalog: () => void;
  onOpenAuth: () => void;
  onNavigateLogout: () => void;
  onOpenStory: () => void;
  onOpenContact: () => void;
  onSelectCategory: (cat: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  cart,
  user,
  onOpenCart,
  onOpenAdvisor,
  onOpenChatbot,
  onOpenSearch,
  onResetCatalog,
  onOpenAuth,
  onNavigateLogout,
  onOpenStory,
  onOpenContact,
  onSelectCategory
}) => {
  const totalItemCount = cart.items.reduce((acc, item) => acc + item.quantity, 0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, []);

  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -320 : 320;
      scrollContainerRef.current.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
      });
      setTimeout(checkScroll, 350);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F5]/98 backdrop-blur-md border-b border-[#E7E2D8] transition-all shadow-xs w-full">
      {/* Top Luxury Announcement Bar */}
      <div className="bg-[#1C1A17] text-[#FAF8F5] text-[10px] sm:text-[11px] py-2 px-3 sm:px-6 tracking-wider uppercase font-medium">
        <div className="w-full max-w-[1500px] mx-auto flex items-center justify-between gap-2">
          {/* Left Region Indicator */}
          <div className="hidden lg:flex items-center gap-2 text-[#A69E94] tracking-widest text-[9px]">
            <span>PARIS</span>
            <span className="text-[#8C6D46]">•</span>
            <span>NEW YORK</span>
            <span className="text-[#8C6D46]">•</span>
            <span className="text-[#FAF8F5] font-semibold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] inline-block animate-pulse"></span>
              PUNE HQ (OPERATIONAL)
            </span>
            <span className="text-[#8C6D46]">•</span>
            <span>UTTARAKHAND</span>
            <span className="text-[#8C6D46]">•</span>
            <span className="text-[#FAF8F5] font-semibold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] inline-block animate-pulse"></span>
              KANPUR (OPERATIONAL)
            </span>
          </div>

          {/* Centered Highlights & Promo */}
          <div className="mx-auto flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 text-[10px] sm:text-[11px]">
            <span className="text-[#D5CEBF] hidden sm:inline flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-[#C5A880] inline" /> PCI-DSS SAQ-A Compliant
            </span>
            <span className="text-[#8C6D46] hidden sm:inline">•</span>
            <span className="text-[#FAF8F5]">U.S., India & Global Operations</span>
            <span className="text-[#8C6D46]">•</span>
            {user ? (
              <div className="inline-flex items-center gap-2">
                <span className="text-[#C5A880] font-semibold flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> VIP: {user.name}
                </span>
                <span className="text-[#8C6D46]">•</span>
                <button
                  onClick={onNavigateLogout}
                  className="text-[#E0CAAA] hover:text-white font-semibold cursor-pointer underline underline-offset-2 decoration-[#8C6D46] transition-colors flex items-center gap-1"
                >
                  <LogOut className="w-2.5 h-2.5" />
                  <span>Log Out</span>
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenAuth}
                className="text-[#E0CAAA] hover:text-white font-semibold cursor-pointer underline underline-offset-2 decoration-[#8C6D46] transition-colors"
              >
                Join • Claim 50% Off VIP
              </button>
            )}
          </div>

          {/* Right Action */}
          <div className="flex items-center gap-2 text-[10px] text-[#A69E94]">
            <button 
              onClick={onResetCatalog}
              title="Reset Catalog & Stock to Default"
              className="hover:text-[#FAF8F5] flex items-center gap-1 transition-colors cursor-pointer text-[10px] font-mono"
            >
              <RotateCcw className="w-2.5 h-2.5" />
              <span className="hidden sm:inline">Reset Stock</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Brand Row with Overall Search Bar */}
      <div className="w-full max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-3 sm:gap-6">
          {/* Brand Logo & Tagline */}
          <button 
            onClick={() => {
              setActiveTab('storefront');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-left group cursor-pointer flex flex-col justify-center shrink-0"
          >
            <span className="font-serif text-xl sm:text-2xl lg:text-3xl tracking-[0.22em] text-[#1C1A17] block font-light uppercase group-hover:text-[#8C6D46] transition-colors leading-none">
              MAISON HYGIA
            </span>
            <span className="text-[8px] sm:text-[9px] lg:text-[10px] tracking-[0.28em] text-[#7A7265] uppercase block mt-1 font-sans font-medium">
              MODERN RITUALS ROOTED IN NATURE
            </span>
          </button>

          {/* OVERALL SEARCH BAR (Desktop & Tablet) */}
          <div className="flex-1 max-w-xl mx-2 hidden sm:block">
            <button
              type="button"
              onClick={onOpenSearch}
              className="w-full bg-white hover:bg-[#FAF8F5] border border-[#DFD9CE] hover:border-[#8C6D46] text-[#7A7265] hover:text-[#1C1A17] rounded-2xl px-4 py-2.5 sm:py-3 text-xs flex items-center justify-between shadow-2xs transition-all cursor-pointer group"
              aria-label="Open Overall Search"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <Search className="w-4 h-4 text-[#8C6D46] group-hover:text-[#1C1A17] transition-colors shrink-0" />
                <span className="truncate text-[#8C8375] group-hover:text-[#1C1A17] font-normal">
                  Search all formulations, NMN, Kashmiri saffron, rituals, labs...
                </span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0 pl-2">
                <kbd className="px-1.5 py-0.5 rounded bg-[#FAF8F5] border border-[#E7E2D8] font-mono text-[10px] text-[#7A7265] group-hover:border-[#8C6D46]">
                  ⌘K
                </kbd>
              </div>
            </button>
          </div>

          {/* Quick Actions (Search on mobile, Backend API, Scale, Bag, User/Logout) */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Mobile Search Icon Button */}
            <button
              onClick={onOpenSearch}
              className="sm:hidden p-2 rounded-full bg-white border border-[#DFD9CE] hover:border-[#8C6D46] text-[#1C1A17] shadow-xs cursor-pointer"
              aria-label="Search"
            >
              <Search className="w-4 h-4 text-[#8C6D46]" />
            </button>

            <button
              onClick={() => {
                setActiveTab('backend');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono tracking-wider uppercase transition-all cursor-pointer border ${
                activeTab === 'backend'
                  ? 'bg-[#1C1A17] text-[#FAF8F5] border-[#1C1A17] shadow-sm'
                  : 'bg-[#FAF8F5] text-[#1C1A17] border-[#C5A880] hover:bg-[#1C1A17] hover:text-[#FAF8F5]'
              }`}
            >
              <Server className="w-3.5 h-3.5 text-[#C5A880]" />
              <span>Live Backend</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('architecture');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono tracking-wider uppercase transition-all cursor-pointer border ${
                activeTab === 'architecture'
                  ? 'bg-[#1C1A17] text-[#FAF8F5] border-[#1C1A17]'
                  : 'bg-[#F0EBE1] text-[#5A5348] border-[#DFD9CE] hover:text-[#1C1A17] hover:border-[#8C6D46]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Arch Deck</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('scale');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono tracking-wider uppercase transition-all cursor-pointer border ${
                activeTab === 'scale'
                  ? 'bg-[#1C1A17] text-[#FAF8F5] border-[#1C1A17]'
                  : 'bg-[#F0EBE1] text-[#5A5348] border-[#DFD9CE] hover:text-[#1C1A17] hover:border-[#8C6D46]'
              }`}
            >
              <Activity className="w-3.5 h-3.5" />
              <span>100k Scale</span>
            </button>

            {/* User Profile / Log Out Button in Main Bar */}
            {user ? (
              <div className="flex items-center gap-1.5 bg-[#FAF8F5] p-1 pr-2.5 rounded-full border border-[#DFD9CE] shadow-2xs">
                <button
                  onClick={onNavigateLogout}
                  title="View Account & Logout Options"
                  className="flex items-center gap-1.5 text-left cursor-pointer hover:opacity-80 transition-opacity"
                >
                  <div className="w-6 h-6 rounded-full bg-[#1C1A17] text-[#C5A880] flex items-center justify-center text-[10px] font-serif font-bold">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="hidden md:inline text-[11px] font-semibold text-[#1C1A17] max-w-[90px] truncate">
                    {user.name.split(' ')[0]}
                  </span>
                </button>

                <button
                  onClick={onNavigateLogout}
                  className="p-1 rounded-full text-[#7A7265] hover:text-red-700 hover:bg-red-50 transition-colors cursor-pointer"
                  title="Log Out"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenAuth}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-white border border-[#DFD9CE] hover:border-[#1C1A17] text-[#1C1A17] text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer shadow-2xs"
              >
                <User className="w-3.5 h-3.5 text-[#8C6D46]" />
                <span className="hidden md:inline">Sign In</span>
              </button>
            )}

            {/* Shopping Bag Button */}
            <button
              onClick={onOpenCart}
              className="relative px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-full bg-[#1C1A17] hover:bg-[#332F2B] text-[#FAF8F5] transition-all cursor-pointer shadow-md flex items-center gap-1.5 sm:gap-2"
              aria-label="Open Shopping Bag"
            >
              <ShoppingBag className="w-4 h-4 text-[#C5A880]" />
              <span className="text-xs font-mono uppercase tracking-wider font-semibold hidden xs:inline">Bag</span>
              {totalItemCount > 0 && (
                <span className="bg-[#C5A880] text-[#1C1A17] text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#1C1A17] shadow-xs">
                  {totalItemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Full-Length Interactive Navigation Bar with Left/Right Arrows */}
      <div className="border-t border-[#E7E2D8] bg-[#FAF8F5] relative group">
        <div className="w-full max-w-[1500px] mx-auto px-2 sm:px-6 relative flex items-center">
          
          {/* Left Arrow Button */}
          <button
            onClick={() => handleScroll('left')}
            className={`absolute left-1 sm:left-2 z-20 p-1.5 sm:p-2 rounded-full bg-[#FAF8F5]/95 hover:bg-[#1C1A17] text-[#1C1A17] hover:text-[#FAF8F5] border border-[#D5CEBF] shadow-md transition-all cursor-pointer flex items-center justify-center ${
              canScrollLeft ? 'opacity-100 scale-100' : 'opacity-0 pointer-events-none scale-90'
            }`}
            aria-label="Scroll Navigation Left"
            title="Scroll Left"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Left Gradient Fade */}
          {canScrollLeft && (
            <div className="absolute left-0 top-0 bottom-0 w-10 sm:w-14 bg-gradient-to-r from-[#FAF8F5] via-[#FAF8F5]/80 to-transparent pointer-events-none z-10" />
          )}

          {/* Scrollable Navigation Container (Spans full length) */}
          <div
            ref={scrollContainerRef}
            onScroll={checkScroll}
            className="w-full py-2.5 px-3 sm:px-6 flex items-center justify-start xl:justify-between overflow-x-auto scrollbar-none whitespace-nowrap gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-medium tracking-wider uppercase text-[#5A5348] scroll-smooth"
          >
            {/* Quick Search Tab Trigger */}
            <button
              onClick={onOpenSearch}
              className="px-3 py-1.5 rounded-full bg-white border border-[#DFD9CE] hover:border-[#8C6D46] text-[#1C1A17] font-semibold transition-all cursor-pointer shrink-0 flex items-center gap-1.5 shadow-2xs"
            >
              <Search className="w-3.5 h-3.5 text-[#8C6D46]" />
              <span>Search</span>
            </button>

            {/* 1. Home */}
            <button
              onClick={() => {
                setActiveTab('storefront');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`px-3 py-1.5 rounded-full transition-all cursor-pointer shrink-0 ${
                activeTab === 'storefront'
                  ? 'bg-[#1C1A17] text-[#FAF8F5] font-semibold shadow-xs'
                  : 'hover:text-[#1C1A17] hover:bg-[#EAE5DB]'
              }`}
            >
              Home
            </button>

            {/* 2. Shop */}
            <button
              onClick={() => {
                setActiveTab('storefront');
                onSelectCategory('all');
                const el = document.getElementById('catalog-grid');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-3 py-1.5 rounded-full hover:text-[#1C1A17] hover:bg-[#EAE5DB] transition-all cursor-pointer shrink-0"
            >
              Shop
            </button>

            {/* 3. Best Sellers */}
            <button
              onClick={() => {
                setActiveTab('bestsellers');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`px-3 py-1.5 rounded-full transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
                activeTab === 'bestsellers'
                  ? 'bg-[#1C1A17] text-[#FAF8F5] font-semibold shadow-xs'
                  : 'hover:text-[#1C1A17] hover:bg-[#EAE5DB]'
              }`}
            >
              <Award className="w-3.5 h-3.5 text-[#C5A880]" />
              <span>Best Sellers</span>
            </button>

            {/* 4. Pharmaceuticals & Labs */}
            <button
              onClick={() => {
                setActiveTab('pharmaceuticals');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`px-3 py-1.5 rounded-full transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
                activeTab === 'pharmaceuticals'
                  ? 'bg-[#1C1A17] text-[#FAF8F5] font-semibold shadow-xs'
                  : 'hover:text-[#1C1A17] hover:bg-[#EAE5DB]'
              }`}
            >
              <FlaskConical className="w-3.5 h-3.5 text-[#C5A880]" />
              <span>Pharmaceuticals & Labs</span>
            </button>

            {/* 5. India & Global HQ */}
            <button
              onClick={() => {
                setActiveTab('operations');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`px-3 py-1.5 rounded-full transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
                activeTab === 'operations'
                  ? 'bg-[#8C6D46] text-[#FAF8F5] font-semibold shadow-xs'
                  : 'hover:text-[#1C1A17] hover:bg-[#EAE5DB]'
              }`}
            >
              <Building2 className="w-3.5 h-3.5 text-[#8C6D46]" />
              <span>India & Global HQ</span>
            </button>

            {/* 6. 5 Pillars & Projects */}
            <button
              onClick={() => {
                setActiveTab('ecosystem');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`px-3 py-1.5 rounded-full transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
                activeTab === 'ecosystem'
                  ? 'bg-[#1C1A17] text-[#FAF8F5] font-semibold shadow-xs'
                  : 'hover:text-[#1C1A17] hover:bg-[#EAE5DB]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
              <span>5 Pillars & Projects</span>
            </button>

            {/* 7. Beauty */}
            <button
              onClick={() => {
                setActiveTab('storefront');
                onSelectCategory('botanical_beauty');
                const el = document.getElementById('catalog-grid');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-3 py-1.5 rounded-full hover:text-[#1C1A17] hover:bg-[#EAE5DB] transition-all cursor-pointer shrink-0"
            >
              Beauty
            </button>

            {/* 8. Snacks */}
            <button
              onClick={() => {
                setActiveTab('storefront');
                onSelectCategory('ritual_snacks');
                const el = document.getElementById('catalog-grid');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-3 py-1.5 rounded-full hover:text-[#1C1A17] hover:bg-[#EAE5DB] transition-all cursor-pointer shrink-0"
            >
              Snacks
            </button>

            {/* 9. Story */}
            <button
              onClick={onOpenStory}
              className="px-3 py-1.5 rounded-full hover:text-[#1C1A17] hover:bg-[#EAE5DB] transition-all cursor-pointer shrink-0"
            >
              Story
            </button>

            {/* 10. Contact */}
            <button
              onClick={onOpenContact}
              className="px-3 py-1.5 rounded-full hover:text-[#1C1A17] hover:bg-[#EAE5DB] transition-all cursor-pointer shrink-0"
            >
              Contact
            </button>

            {/* 11. Backend API Hub */}
            <button
              onClick={() => {
                setActiveTab('backend');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`px-3.5 py-1.5 rounded-full transition-all cursor-pointer flex items-center gap-1.5 shrink-0 border ${
                activeTab === 'backend'
                  ? 'bg-[#1C1A17] text-[#FAF8F5] border-[#1C1A17] font-semibold shadow-xs'
                  : 'bg-[#FAF8F5] text-[#1C1A17] border-[#C5A880] hover:bg-[#1C1A17] hover:text-[#FAF8F5]'
              }`}
            >
              <Server className="w-3.5 h-3.5 text-[#C5A880]" />
              <span>Backend API</span>
            </button>

            {/* 12. User Auth or Log Out Page Link */}
            {user ? (
              <button
                onClick={onNavigateLogout}
                className={`px-3.5 py-1.5 rounded-full border transition-all cursor-pointer shrink-0 flex items-center gap-1.5 shadow-2xs ${
                  activeTab === 'logout'
                    ? 'bg-red-900 text-white border-red-900'
                    : 'bg-white border-[#DFD9CE] hover:border-red-600 text-[#1C1A17] hover:text-red-700'
                }`}
              >
                <LogOut className="w-3.5 h-3.5 text-[#8C6D46]" />
                <span>Log Out</span>
              </button>
            ) : (
              <button
                onClick={onOpenAuth}
                className="px-3.5 py-1.5 rounded-full bg-[#FAF8F5] border border-[#D5CEBF] hover:border-[#1C1A17] text-[#1C1A17] font-semibold transition-all cursor-pointer shrink-0 flex items-center gap-1.5 shadow-2xs"
              >
                <User className="w-3.5 h-3.5 text-[#8C6D46]" />
                <span>Join • 50% Off</span>
              </button>
            )}

            {/* 13. AI Routine */}
            <button
              onClick={onOpenAdvisor}
              className="px-4 py-1.5 rounded-full bg-[#C5A880] hover:bg-[#B3956E] text-[#1C1A17] font-bold tracking-wider transition-all shadow-sm cursor-pointer shrink-0 flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#1C1A17]" />
              <span>AI Routine</span>
            </button>

            {/* 14. AI Chatbot Trigger */}
            {onOpenChatbot && (
              <button
                onClick={onOpenChatbot}
                className="px-3.5 py-1.5 rounded-full bg-[#1C1A17] hover:bg-[#332F2B] text-[#FAF8F5] font-semibold tracking-wider transition-all shadow-sm cursor-pointer shrink-0 flex items-center gap-1.5 border border-[#C5A880]"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#C5A880]" />
                <span>AI Chatbot</span>
              </button>
            )}
          </div>

          {/* Right Gradient Fade */}
          {canScrollRight && (
            <div className="absolute right-0 top-0 bottom-0 w-10 sm:w-14 bg-gradient-to-l from-[#FAF8F5] via-[#FAF8F5]/80 to-transparent pointer-events-none z-10" />
          )}

          {/* Right Arrow Button */}
          <button
            onClick={() => handleScroll('right')}
            className={`absolute right-1 sm:right-2 z-20 p-1.5 sm:p-2 rounded-full bg-[#FAF8F5]/95 hover:bg-[#1C1A17] text-[#1C1A17] hover:text-[#FAF8F5] border border-[#D5CEBF] shadow-md transition-all cursor-pointer flex items-center justify-center ${
              canScrollRight ? 'opacity-100 scale-100' : 'opacity-0 pointer-events-none scale-90'
            }`}
            aria-label="Scroll Navigation Right"
            title="Scroll to see Contact, Join, AI Routine"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

        </div>
      </div>
    </header>
  );
};
