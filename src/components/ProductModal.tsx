import React, { useState } from 'react';
import { X, Star, Check, Sparkles, ShieldCheck, Truck, RefreshCw, Leaf } from 'lucide-react';
import { Product, ProductVariant } from '../types';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, variant: ProductVariant, isSubscription: boolean) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onAddToCart
}) => {
  if (!product) return null;

  const [selectedVariantId, setSelectedVariantId] = useState<string>(product.variants[0]?.id || '');
  const [isSubscription, setIsSubscription] = useState<boolean>(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState<number>(0);
  const [isAdded, setIsAdded] = useState<boolean>(false);

  const currentVariant = product.variants.find(v => v.id === selectedVariantId) || product.variants[0];
  const isOutOfStock = currentVariant.inventoryCount === 0;

  const effectivePrice = isSubscription && product.isSubscriptionEligible
    ? currentVariant.price * (1 - product.subscriptionDiscountPercent / 100)
    : currentVariant.price;

  const handleAdd = () => {
    onAddToCart(product, currentVariant, isSubscription);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-[#FAF8F5] rounded-3xl border border-[#E7E2D8] shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-[#1C1A17]/80 text-[#FAF8F5] hover:bg-[#1C1A17] transition-all cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Gallery Section */}
        <div className="w-full md:w-1/2 bg-[#F4F1EB] p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#E7E2D8]">
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-white border border-[#E5E0D5]">
            <img
              src={product.images[selectedImageIndex] || product.images[0]}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-3 left-3">
              <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#1C1A17]/80 text-[#FAF8F5] backdrop-blur-sm">
                {product.category}
              </span>
            </div>
          </div>

          {/* Thumbnail Strip */}
          {product.images.length > 1 && (
            <div className="flex gap-3 mt-4 overflow-x-auto">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                    selectedImageIndex === idx ? 'border-[#8C6D46] ring-2 ring-[#C5A880]/30' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="thumbnail" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Trust Guarantees */}
          <div className="mt-6 pt-4 border-t border-[#E5E0D5] grid grid-cols-2 gap-2 text-[11px] text-[#6A6356]">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#8C6D46]" />
              <span>Bio-Clinical Certified</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5 text-[#8C6D46]" />
              <span>Complimentary U.S. Express</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Leaf className="w-3.5 h-3.5 text-[#8C6D46]" />
              <span>100% Recyclable Glass</span>
            </div>
            <div className="flex items-center gap-1.5">
              <RefreshCw className="w-3.5 h-3.5 text-[#8C6D46]" />
              <span>Pause / Cancel Anytime</span>
            </div>
          </div>
        </div>

        {/* Product Details Section */}
        <div className="w-full md:w-1/2 p-6 sm:p-8 overflow-y-auto space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-[#8C6D46]">
                <Star className="w-4 h-4 fill-[#8C6D46]" />
                <span className="text-sm font-semibold text-[#1C1A17]">{product.rating}</span>
                <span className="text-xs text-[#7A7265]">({product.reviewCount} Verified Client Reviews)</span>
              </div>
              <span className="text-xs font-mono text-[#8C8375]">SKU: {currentVariant.sku}</span>
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl text-[#1C1A17] font-medium tracking-tight">
              {product.name}
            </h2>

            <p className="text-xs font-medium text-[#8C6D46] tracking-wide uppercase">
              {product.tagline}
            </p>
          </div>

          <p className="text-xs sm:text-sm text-[#5A5348] leading-relaxed font-light">
            {product.description}
          </p>

          {/* Clinical Profile Details (For Pharmaceuticals & Diagnostics) */}
          {product.clinicalProfile && (
            <div className="space-y-2 bg-[#F5EFEB] p-4 rounded-2xl border border-[#D5CEBF]">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#8C6D46] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#8C6D46]" />
                  Clinical & Diagnostic Profile
                </h4>
                {product.clinicalProfile.clinicalTrialPhase && (
                  <span className="bg-[#FAF8F5] text-[#1C1A17] text-[10px] font-bold uppercase px-2 py-0.5 rounded-md border border-[#D5CEBF]">
                    {product.clinicalProfile.clinicalTrialPhase}
                  </span>
                )}
              </div>

              {product.clinicalProfile.mechanismOfAction && (
                <p className="text-xs text-[#5A5348] italic">
                  Mechanism: {product.clinicalProfile.mechanismOfAction}
                </p>
              )}

              {product.clinicalProfile.primaryBiomarkers && (
                <div className="space-y-1 pt-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C8375] block">Target Biomarkers:</span>
                  <div className="flex flex-wrap gap-1">
                    {product.clinicalProfile.primaryBiomarkers.map((bm, i) => (
                      <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-[#FAF8F5] text-[#1C1A17] border border-[#E7E2D8]">
                        {bm}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {product.clinicalProfile.doctorConsultationIncluded && (
                <div className="text-[11px] text-[#2F6B3D] font-medium pt-1 flex items-center gap-1">
                  <Check className="w-3 h-3" />
                  <span>Complimentary 1-on-1 MD Telehealth Consultation included</span>
                </div>
              )}
            </div>
          )}

          {/* Clinical Benefits Checklist */}
          <div className="space-y-2 bg-[#F4F1EB] p-4 rounded-2xl border border-[#E7E2D8]">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#1C1A17] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#8C6D46]" />
              Clinical Benefits
            </h4>
            <ul className="space-y-1.5 text-xs text-[#5A5348]">
              {product.benefits.map((b, i) => (
                <li key={i} className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-[#3A5A40] shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Variant Selection */}
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-[#1C1A17] block">
              Format / Size & Formulation:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {product.variants.map(v => (
                <button
                  key={v.id}
                  onClick={() => setSelectedVariantId(v.id)}
                  className={`p-3 rounded-xl text-left border transition-all cursor-pointer flex flex-col justify-between ${
                    selectedVariantId === v.id
                      ? 'bg-[#1C1A17] text-[#FAF8F5] border-[#1C1A17] shadow-sm'
                      : 'bg-white text-[#5A5348] border-[#DFD9CE] hover:border-[#8C6D46]'
                  }`}
                >
                  <span className="text-xs font-semibold">{v.title}</span>
                  <span className={`text-xs mt-1 ${selectedVariantId === v.id ? 'text-[#D1B896]' : 'text-[#8C6D46]'}`}>
                    ${v.price.toFixed(2)}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Purchase Option (One-Time vs Subscription) */}
          {product.isSubscriptionEligible && (
            <div className="space-y-2 pt-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#1C1A17] block">
                Purchase Cadence:
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setIsSubscription(false)}
                  className={`p-3 rounded-xl text-left border transition-all cursor-pointer ${
                    !isSubscription
                      ? 'bg-[#FAF8F5] border-[#8C6D46] ring-1 ring-[#8C6D46]'
                      : 'bg-white border-[#DFD9CE] opacity-80 hover:opacity-100'
                  }`}
                >
                  <div className="text-xs font-semibold text-[#1C1A17]">One-Time</div>
                  <div className="text-xs text-[#7A7265] mt-0.5">${currentVariant.price.toFixed(2)}</div>
                </button>

                <button
                  onClick={() => setIsSubscription(true)}
                  className={`p-3 rounded-xl text-left border transition-all cursor-pointer relative overflow-hidden ${
                    isSubscription
                      ? 'bg-[#F7F3EB] border-[#8C6D46] ring-1 ring-[#8C6D46]'
                      : 'bg-white border-[#DFD9CE] opacity-80 hover:opacity-100'
                  }`}
                >
                  <span className="absolute top-1 right-2 text-[9px] font-bold uppercase bg-[#C5A880] text-[#1C1A17] px-1.5 py-0.5 rounded">
                    Save 15%
                  </span>
                  <div className="text-xs font-semibold text-[#1C1A17]">Auto-Replenish</div>
                  <div className="text-xs text-[#8C6D46] font-medium mt-0.5">
                    ${(currentVariant.price * 0.85).toFixed(2)} / 30 Days
                  </div>
                </button>
              </div>
            </div>
          )}

          {/* Key Ingredients Accordion */}
          <div className="space-y-2 pt-2 border-t border-[#E5E0D5]">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#1C1A17]">
              Key Bio-Active Ingredients:
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {product.ingredients.map((ing, i) => (
                <span key={i} className="text-[11px] px-2.5 py-1 rounded-full bg-[#EFECE6] text-[#5A5348] border border-[#DFD9CE]">
                  {ing}
                </span>
              ))}
            </div>
          </div>

          {/* How to Use */}
          <div className="space-y-1.5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#1C1A17]">
              Application Ritual:
            </h4>
            <p className="text-xs text-[#6A6356] leading-relaxed italic bg-[#FAF8F5] p-3 rounded-xl border border-[#E7E2D8]">
              "{product.howToUse}"
            </p>
          </div>

          {/* Bottom Sticky Action */}
          <div className="pt-4 border-t border-[#E5E0D5] flex items-center justify-between gap-4">
            <div>
              <div className="text-lg font-serif font-medium text-[#1C1A17]">
                ${effectivePrice.toFixed(2)}
              </div>
              <div className="text-[10px] text-[#7A7265]">
                {isOutOfStock ? 'Currently Unavailable' : `${currentVariant.inventoryCount} units available in reserve`}
              </div>
            </div>

            <button
              onClick={handleAdd}
              disabled={isOutOfStock}
              className={`px-8 py-3.5 rounded-full text-xs font-semibold tracking-widest uppercase transition-all flex items-center gap-2 cursor-pointer shadow-md ${
                isOutOfStock
                  ? 'bg-[#E5E0D5] text-[#9E9587] cursor-not-allowed'
                  : isAdded
                  ? 'bg-[#3A5A40] text-white'
                  : 'bg-[#1C1A17] hover:bg-[#38342E] text-[#FAF8F5]'
              }`}
            >
              {isAdded ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Added to Bag</span>
                </>
              ) : (
                <span>{isOutOfStock ? 'Sold Out' : 'Add to Bag'}</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
