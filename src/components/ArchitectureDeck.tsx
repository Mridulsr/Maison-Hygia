import React, { useState } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Layers, 
  Database, 
  Server, 
  ShieldCheck, 
  Activity, 
  Check, 
  Copy, 
  Code2, 
  Table, 
  Cpu, 
  Cloud, 
  Lock, 
  DollarSign, 
  Maximize2,
  Minimize2,
  FileText
} from 'lucide-react';
import { ARCHITECTURE_SLIDES } from '../data/architectureDeck';
import { SlideContent } from '../types';

export const ArchitectureDeck: React.FC = () => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);
  const [activeSubTab, setActiveSubTab] = useState<'points' | 'table' | 'code' | 'erd'>('points');
  const [copied, setCopied] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const currentSlide: SlideContent = ARCHITECTURE_SLIDES[currentSlideIndex];

  const handlePrev = () => {
    setCurrentSlideIndex(prev => (prev > 0 ? prev - 1 : ARCHITECTURE_SLIDES.length - 1));
  };

  const handleNext = () => {
    setCurrentSlideIndex(prev => (prev < ARCHITECTURE_SLIDES.length - 1 ? prev + 1 : 0));
  };

  const handleCopyCode = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`space-y-8 pb-20 ${isFullscreen ? 'fixed inset-0 z-50 bg-[#FAF8F5] p-6 overflow-y-auto' : ''}`}>
      {/* Top Deck Control Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#1C1A17] text-[#FAF8F5] p-6 rounded-3xl border border-[#2E2B27] shadow-xl">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#C5A880] tracking-widest uppercase font-semibold">
            <Layers className="w-4 h-4" />
            <span>Maison Hygia Digital Commerce • Architecture Specification</span>
          </div>
          <h2 className="font-serif text-xl sm:text-2xl text-[#FAF8F5] mt-1 font-light">
            Executive Deliverable (8 Slides / Pages)
          </h2>
        </div>

        {/* Slide Counter & Navigation Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-2.5 rounded-xl bg-[#2C2925] hover:bg-[#3E3A34] text-[#FAF8F5] text-xs transition-colors cursor-pointer"
            title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen Presentation'}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

          <div className="flex items-center gap-1.5 bg-[#2C2925] p-1.5 rounded-2xl border border-[#3D3933]">
            <button
              onClick={handlePrev}
              className="p-2 rounded-xl text-[#FAF8F5] hover:bg-[#3E3A34] transition-colors cursor-pointer"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-mono text-xs px-3 font-semibold text-[#C5A880]">
              {currentSlideIndex + 1} / {ARCHITECTURE_SLIDES.length}
            </span>
            <button
              onClick={handleNext}
              className="p-2 rounded-xl text-[#FAF8F5] hover:bg-[#3E3A34] transition-colors cursor-pointer"
              aria-label="Next slide"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Slide Thumbnails / Progress Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
        {ARCHITECTURE_SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            onClick={() => {
              setCurrentSlideIndex(idx);
              setActiveSubTab('points');
            }}
            className={`p-3 rounded-2xl text-left border transition-all cursor-pointer flex flex-col justify-between ${
              currentSlideIndex === idx
                ? 'bg-[#1C1A17] text-[#FAF8F5] border-[#1C1A17] shadow-md ring-2 ring-[#C5A880]/40'
                : 'bg-white text-[#5A5348] border-[#E7E2D8] hover:border-[#8C6D46] hover:bg-[#FAF8F5]'
            }`}
          >
            <span className={`text-[10px] font-mono font-bold ${currentSlideIndex === idx ? 'text-[#C5A880]' : 'text-[#8C8375]'}`}>
              SLIDE 0{idx + 1}
            </span>
            <span className="text-[11px] font-medium truncate mt-1">
              {slide.title.split(':')[0]}
            </span>
          </button>
        ))}
      </div>

      {/* Main Active Slide Canvas */}
      <div className="bg-white rounded-3xl border border-[#E7E2D8] shadow-sm overflow-hidden p-6 sm:p-10 space-y-8">
        {/* Slide Header */}
        <div className="space-y-3 pb-6 border-b border-[#EFECE6]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase bg-[#F4F1EB] text-[#8C6D46] border border-[#E5DAC8]">
              {currentSlide.category} • {currentSlide.number}
            </span>
            <span className="text-xs text-[#8C8375] font-light">
              MaisonHygia.com Technical Architecture Strategy
            </span>
          </div>

          <h1 className="font-serif text-2xl sm:text-4xl text-[#1C1A17] font-medium tracking-tight">
            {currentSlide.title}
          </h1>

          <p className="text-sm font-medium text-[#8C6D46] tracking-wide">
            {currentSlide.subtitle}
          </p>

          <p className="text-xs sm:text-sm text-[#5A5348] leading-relaxed max-w-4xl pt-1">
            {currentSlide.summary}
          </p>
        </div>

        {/* Sub-view switchers (Points, Comparison Table, Code/DDL, ERD) */}
        <div className="flex items-center gap-2 border-b border-[#EFECE6] pb-3 text-xs">
          <button
            onClick={() => setActiveSubTab('points')}
            className={`px-4 py-2 rounded-full font-medium tracking-wider uppercase transition-all flex items-center gap-1.5 cursor-pointer ${
              activeSubTab === 'points'
                ? 'bg-[#1C1A17] text-[#FAF8F5]'
                : 'bg-[#F4F1EB] text-[#5A5348] hover:bg-[#EAE5DC]'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Architecture Breakdown</span>
          </button>

          {currentSlide.tableData && (
            <button
              onClick={() => setActiveSubTab('table')}
              className={`px-4 py-2 rounded-full font-medium tracking-wider uppercase transition-all flex items-center gap-1.5 cursor-pointer ${
                activeSubTab === 'table'
                  ? 'bg-[#1C1A17] text-[#FAF8F5]'
                  : 'bg-[#F4F1EB] text-[#5A5348] hover:bg-[#EAE5DC]'
              }`}
            >
              <Table className="w-3.5 h-3.5" />
              <span>Specification Table</span>
            </button>
          )}

          {currentSlide.codeSnippet && (
            <button
              onClick={() => setActiveSubTab('code')}
              className={`px-4 py-2 rounded-full font-medium tracking-wider uppercase transition-all flex items-center gap-1.5 cursor-pointer ${
                activeSubTab === 'code'
                  ? 'bg-[#1C1A17] text-[#FAF8F5]'
                  : 'bg-[#F4F1EB] text-[#5A5348] hover:bg-[#EAE5DC]'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>{currentSlide.codeSnippet.language.toUpperCase()} Schema / Code</span>
            </button>
          )}

          {currentSlide.id === 3 && (
            <button
              onClick={() => setActiveSubTab('erd')}
              className={`px-4 py-2 rounded-full font-medium tracking-wider uppercase transition-all flex items-center gap-1.5 cursor-pointer ${
                activeSubTab === 'erd'
                  ? 'bg-[#1C1A17] text-[#FAF8F5]'
                  : 'bg-[#F4F1EB] text-[#5A5348] hover:bg-[#EAE5DC]'
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              <span>Interactive ERD Visualizer</span>
            </button>
          )}
        </div>

        {/* Tab 1: Architecture Breakdown Key Points */}
        {activeSubTab === 'points' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {currentSlide.keyPoints.map((kp, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#E7E2D8] space-y-3 hover:border-[#C5A880] transition-colors"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif text-base text-[#1C1A17] font-semibold">
                      {kp.heading}
                    </h3>
                    <span className="font-mono text-xs text-[#8C6D46] font-bold">
                      0{idx + 1}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#5A5348] leading-relaxed">
                    {kp.description}
                  </p>

                  {kp.highlight && (
                    <div className="p-2.5 rounded-xl bg-[#F0EBE1] border border-[#E2D9CB] text-xs font-medium text-[#1C1A17]">
                      ✦ {kp.highlight}
                    </div>
                  )}

                  {kp.tags && kp.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {kp.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2 py-0.5 rounded-md text-[10px] font-mono uppercase bg-white border border-[#DFD9CE] text-[#5A5348]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Special Slide Visual Accents */}
            {currentSlide.id === 1 && (
              <div className="bg-[#1C1A17] text-[#FAF8F5] p-6 rounded-2xl border border-[#2E2B27] space-y-3">
                <div className="text-xs uppercase font-bold tracking-widest text-[#C5A880]">
                  High-Level Ingress & Data Pipeline Flow
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 text-center text-xs">
                  <div className="p-3 rounded-xl bg-[#2A2723] border border-[#3E3A34] space-y-1">
                    <Cloud className="w-4 h-4 text-[#C5A880] mx-auto" />
                    <div className="font-bold">1. Edge CDN</div>
                    <div className="text-[10px] text-[#A69E94]">Cloudflare WAF + SWR Caching</div>
                  </div>
                  <div className="p-3 rounded-xl bg-[#2A2723] border border-[#3E3A34] space-y-1">
                    <Server className="w-4 h-4 text-[#C5A880] mx-auto" />
                    <div className="font-bold">2. Headless UI</div>
                    <div className="text-[10px] text-[#A69E94]">Next.js / React 19 Storefront</div>
                  </div>
                  <div className="p-3 rounded-xl bg-[#2A2723] border border-[#3E3A34] space-y-1">
                    <Cpu className="w-4 h-4 text-[#C5A880] mx-auto" />
                    <div className="font-bold">3. API Gateway</div>
                    <div className="text-[10px] text-[#A69E94]">REST + GraphQL Federation</div>
                  </div>
                  <div className="p-3 rounded-xl bg-[#2A2723] border border-[#3E3A34] space-y-1">
                    <Lock className="w-4 h-4 text-[#C5A880] mx-auto" />
                    <div className="font-bold">4. Redis Cache</div>
                    <div className="text-[10px] text-[#A69E94]">Sessions & Inventory Semaphores</div>
                  </div>
                  <div className="p-3 rounded-xl bg-[#2A2723] border border-[#3E3A34] space-y-1">
                    <Database className="w-4 h-4 text-[#C5A880] mx-auto" />
                    <div className="font-bold">5. Aurora DB</div>
                    <div className="text-[10px] text-[#A69E94]">ACID Transactional Orders</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Comparison & Specification Table */}
        {activeSubTab === 'table' && currentSlide.tableData && (
          <div className="overflow-x-auto rounded-2xl border border-[#E7E2D8]">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#1C1A17] text-[#FAF8F5] uppercase tracking-wider text-[10px]">
                <tr>
                  {currentSlide.tableData.headers.map((hdr, hIdx) => (
                    <th key={hIdx} className="p-4 font-semibold">
                      {hdr}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFECE6] bg-white">
                {currentSlide.tableData.rows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-[#FAF8F5] transition-colors">
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`p-4 ${
                          cIdx === 0
                            ? 'font-semibold text-[#1C1A17]'
                            : cIdx === 1
                            ? 'font-mono text-[#8C6D46] font-medium'
                            : 'text-[#5A5348]'
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Tab 3: Code Snippet / DDL / Schema */}
        {activeSubTab === 'code' && currentSlide.codeSnippet && (
          <div className="space-y-2">
            <div className="flex items-center justify-between bg-[#2A2723] text-[#FAF8F5] px-4 py-2.5 rounded-t-2xl border border-[#3E3A34] text-xs">
              <span className="font-mono text-[#C5A880] font-semibold">
                {currentSlide.codeSnippet.title}
              </span>
              <button
                onClick={() => handleCopyCode(currentSlide.codeSnippet!.code)}
                className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#3E3A34] hover:bg-[#4E4942] text-[#FAF8F5] text-xs transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Code'}</span>
              </button>
            </div>
            <pre className="p-5 rounded-b-2xl bg-[#1C1A17] text-[#FAF8F5] font-mono text-xs overflow-x-auto leading-relaxed border-x border-b border-[#2E2B27]">
              <code>{currentSlide.codeSnippet.code}</code>
            </pre>
          </div>
        )}

        {/* Tab 4: Interactive ERD Visualizer (Slide 3 Specific) */}
        {activeSubTab === 'erd' && currentSlide.id === 3 && (
          <div className="space-y-6">
            <div className="bg-[#FAF8F5] p-6 rounded-2xl border border-[#E7E2D8] space-y-4">
              <div className="text-xs uppercase font-bold tracking-widest text-[#8C6D46]">
                Relational Entity Relationship Map (Product → Variant → Inventory → Cart → Order → Customer)
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                {/* Entity 1: Product */}
                <div className="p-4 rounded-xl bg-white border border-[#E7E2D8] space-y-2 shadow-xs">
                  <div className="flex items-center justify-between pb-2 border-b border-[#EFECE6]">
                    <span className="font-bold text-[#1C1A17]">PRODUCTS</span>
                    <span className="text-[10px] font-mono text-[#8C6D46]">1:N Variants</span>
                  </div>
                  <ul className="space-y-1 font-mono text-[11px] text-[#5A5348]">
                    <li><span className="text-[#8C6D46] font-bold">PK</span> id (UUID)</li>
                    <li>slug (VARCHAR)</li>
                    <li>name (VARCHAR)</li>
                    <li>category (ENUM)</li>
                    <li>base_price (NUMERIC)</li>
                  </ul>
                </div>

                {/* Entity 2: Product Variants */}
                <div className="p-4 rounded-xl bg-white border border-[#E7E2D8] space-y-2 shadow-xs">
                  <div className="flex items-center justify-between pb-2 border-b border-[#EFECE6]">
                    <span className="font-bold text-[#1C1A17]">PRODUCT_VARIANTS</span>
                    <span className="text-[10px] font-mono text-[#8C6D46]">1:1 Inventory</span>
                  </div>
                  <ul className="space-y-1 font-mono text-[11px] text-[#5A5348]">
                    <li><span className="text-[#8C6D46] font-bold">PK</span> id (UUID)</li>
                    <li><span className="text-blue-600 font-bold">FK</span> product_id (UUID)</li>
                    <li>sku (VARCHAR)</li>
                    <li>title (VARCHAR)</li>
                    <li>price (NUMERIC)</li>
                    <li>attributes (JSONB)</li>
                  </ul>
                </div>

                {/* Entity 3: Inventory */}
                <div className="p-4 rounded-xl bg-white border border-[#E7E2D8] space-y-2 shadow-xs">
                  <div className="flex items-center justify-between pb-2 border-b border-[#EFECE6]">
                    <span className="font-bold text-[#1C1A17]">INVENTORY</span>
                    <span className="text-[10px] font-mono text-emerald-600 font-bold">Atomic Locks</span>
                  </div>
                  <ul className="space-y-1 font-mono text-[11px] text-[#5A5348]">
                    <li><span className="text-[#8C6D46] font-bold">PK</span> id (UUID)</li>
                    <li><span className="text-blue-600 font-bold">FK</span> variant_id (UUID)</li>
                    <li>on_hand_count (INT)</li>
                    <li>reserved_count (INT)</li>
                    <li>safety_stock (INT)</li>
                  </ul>
                </div>

                {/* Entity 4: Cart Sessions */}
                <div className="p-4 rounded-xl bg-white border border-[#E7E2D8] space-y-2 shadow-xs">
                  <div className="flex items-center justify-between pb-2 border-b border-[#EFECE6]">
                    <span className="font-bold text-[#1C1A17]">CART (Redis Session)</span>
                    <span className="text-[10px] font-mono text-amber-600 font-bold">TTL 30 Days</span>
                  </div>
                  <ul className="space-y-1 font-mono text-[11px] text-[#5A5348]">
                    <li>cart_id (UUID / String)</li>
                    <li>items: Array&lt;CartItem&gt;</li>
                    <li>promo_code (String)</li>
                    <li>subtotal, discount, total</li>
                  </ul>
                </div>

                {/* Entity 5: Orders */}
                <div className="p-4 rounded-xl bg-white border border-[#E7E2D8] space-y-2 shadow-xs">
                  <div className="flex items-center justify-between pb-2 border-b border-[#EFECE6]">
                    <span className="font-bold text-[#1C1A17]">ORDERS (Immutable)</span>
                    <span className="text-[10px] font-mono text-[#8C6D46]">1:N OrderItems</span>
                  </div>
                  <ul className="space-y-1 font-mono text-[11px] text-[#5A5348]">
                    <li><span className="text-[#8C6D46] font-bold">PK</span> id (UUID)</li>
                    <li>order_number (VARCHAR)</li>
                    <li><span className="text-blue-600 font-bold">FK</span> customer_id (UUID)</li>
                    <li>payment_intent_id (VARCHAR)</li>
                    <li>idempotency_key (VARCHAR)</li>
                    <li>total_amount (NUMERIC)</li>
                  </ul>
                </div>

                {/* Entity 6: Customers */}
                <div className="p-4 rounded-xl bg-white border border-[#E7E2D8] space-y-2 shadow-xs">
                  <div className="flex items-center justify-between pb-2 border-b border-[#EFECE6]">
                    <span className="font-bold text-[#1C1A17]">CUSTOMERS</span>
                    <span className="text-[10px] font-mono text-[#8C6D46]">PCI Tokenized</span>
                  </div>
                  <ul className="space-y-1 font-mono text-[11px] text-[#5A5348]">
                    <li><span className="text-[#8C6D46] font-bold">PK</span> id (UUID)</li>
                    <li>email (VARCHAR UNIQUE)</li>
                    <li>first_name, last_name</li>
                    <li>loyalty_tier (VARCHAR)</li>
                    <li>loyalty_points (INT)</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Slide Bottom Navigation Bar */}
        <div className="pt-6 border-t border-[#EFECE6] flex items-center justify-between">
          <button
            onClick={handlePrev}
            className="px-5 py-2.5 rounded-full border border-[#DFD9CE] text-xs font-semibold uppercase tracking-wider text-[#5A5348] hover:bg-[#F4F1EB] transition-colors flex items-center gap-2 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous Slide</span>
          </button>

          <span className="text-xs font-mono text-[#8C8375] font-medium hidden sm:inline">
            Use Left / Right Arrows or Thumbnails to Navigate
          </span>

          <button
            onClick={handleNext}
            className="px-5 py-2.5 rounded-full bg-[#1C1A17] hover:bg-[#38342E] text-[#FAF8F5] text-xs font-semibold uppercase tracking-wider transition-colors flex items-center gap-2 cursor-pointer shadow-sm"
          >
            <span>Next Slide</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
