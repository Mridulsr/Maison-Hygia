import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, Sparkles, Tag, ArrowRight, ShieldCheck } from 'lucide-react';
import { Cart, CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: Cart;
  onUpdateQuantity: (itemId: string, newQty: number) => void;
  onRemoveItem: (itemId: string) => void;
  onApplyPromo: (code: string) => boolean;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onApplyPromo,
  onProceedToCheckout
}) => {
  if (!isOpen) return null;

  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState<string | null>(null);
  const [promoSuccess, setPromoSuccess] = useState<string | null>(null);

  const GIFT_THRESHOLD = 150.00;
  const isGiftEligible = cart.subtotal >= GIFT_THRESHOLD;
  const remainingForGift = Math.max(0, GIFT_THRESHOLD - cart.subtotal);
  const progressPercent = Math.min(100, (cart.subtotal / GIFT_THRESHOLD) * 100);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError(null);
    setPromoSuccess(null);

    if (!promoInput.trim()) return;

    const success = onApplyPromo(promoInput.trim().toUpperCase());
    if (success) {
      setPromoSuccess(`Promo code ${promoInput.toUpperCase()} applied!`);
      setPromoInput('');
    } else {
      setPromoError('Invalid promotion code. Try "WELCOME50" (50% off), "HYGIA15" or "LUXURYVIP".');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity animate-in fade-in duration-300" 
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FAF8F5] border-l border-[#E7E2D8] shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300">
          
          {/* Header */}
          <div className="p-6 border-b border-[#E7E2D8] flex items-center justify-between bg-[#F4F1EB]">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#1C1A17]" />
              <h3 className="font-serif text-xl font-medium tracking-tight text-[#1C1A17]">
                Shopping Bag
              </h3>
              <span className="text-xs text-[#7A7265] ml-1">
                ({cart.items.reduce((sum, i) => sum + i.quantity, 0)} items)
              </span>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full text-[#7A7265] hover:text-[#1C1A17] hover:bg-[#EAE5DC] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* VIP Gift Progress Bar */}
          <div className="px-6 py-3.5 bg-[#EFECE6] border-b border-[#DFD9CE] space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-[#1C1A17] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#8C6D46]" />
                {isGiftEligible ? 'Complimentary Bio-Ferment Gift Unlocked!' : `$${remainingForGift.toFixed(2)} away from VIP Gift`}
              </span>
              <span className="text-[10px] text-[#7A7265] font-semibold">
                {progressPercent.toFixed(0)}%
              </span>
            </div>
            <div className="w-full bg-[#DFD9CE] h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-[#8C6D46] h-full rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cart.items.length === 0 ? (
              <div className="text-center py-16 space-y-3">
                <ShoppingBag className="w-12 h-12 text-[#D1C9BC] mx-auto stroke-1" />
                <p className="font-serif text-lg text-[#1C1A17]">Your bag is currently empty.</p>
                <p className="text-xs text-[#7A7265] max-w-xs mx-auto">
                  Explore our clinical formulations across Beauty, Nutrition, and Circadian Wellness.
                </p>
                <button
                  onClick={onClose}
                  className="mt-4 px-6 py-2.5 bg-[#1C1A17] text-[#FAF8F5] text-xs font-semibold uppercase tracking-wider rounded-full hover:bg-[#33302B] cursor-pointer"
                >
                  Discover Products
                </button>
              </div>
            ) : (
              cart.items.map(item => (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl bg-white border border-[#E7E2D8] flex gap-4 items-center justify-between shadow-xs hover:border-[#D1C9BC] transition-all"
                >
                  <img
                    src={item.image}
                    alt={item.productName}
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 rounded-xl object-cover bg-[#F3EFE9] border border-[#E7E2D8] shrink-0"
                  />

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-start justify-between gap-1">
                      <h4 className="text-xs font-semibold text-[#1C1A17] truncate">
                        {item.productName}
                      </h4>
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="text-[#9E9587] hover:text-red-700 transition-colors p-1"
                        title="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="text-[11px] text-[#7A7265]">{item.variantTitle}</p>

                    {item.isSubscription && (
                      <span className="inline-block text-[9px] font-bold text-[#8C6D46] uppercase tracking-wider bg-[#F6F2EA] px-2 py-0.5 rounded border border-[#E5DAC8]">
                        Auto-Replenish (-15%)
                      </span>
                    )}

                    <div className="flex items-center justify-between pt-1">
                      {/* Quantity Modifier */}
                      <div className="flex items-center gap-2 bg-[#F4F1EB] rounded-lg border border-[#DFD9CE] px-2 py-1">
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          className="text-[#5A5348] hover:text-[#1C1A17] disabled:opacity-30 cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-semibold text-[#1C1A17] w-4 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          disabled={item.quantity >= item.availableStock}
                          className="text-[#5A5348] hover:text-[#1C1A17] disabled:opacity-30 cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Line Item Total */}
                      <span className="text-xs font-serif font-medium text-[#1C1A17]">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer: Promos & Totals */}
          {cart.items.length > 0 && (
            <div className="p-6 border-t border-[#E7E2D8] bg-[#F4F1EB] space-y-4">
              {/* Promo Code Form */}
              <form onSubmit={handleApplyPromo} className="space-y-1.5">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#8C8375]" />
                    <input
                      type="text"
                      value={promoInput}
                      onChange={e => setPromoInput(e.target.value)}
                      placeholder="Promo code (e.g. HYGIA15)"
                      className="w-full bg-white border border-[#DFD9CE] rounded-xl pl-8 pr-3 py-2 text-xs uppercase tracking-wider text-[#1C1A17] placeholder-[#9E9587] focus:outline-none focus:ring-1 focus:ring-[#8C6D46]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#1C1A17] text-[#FAF8F5] text-xs font-semibold uppercase tracking-wider rounded-xl hover:bg-[#33302B] cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {promoError && <p className="text-[11px] text-red-700">{promoError}</p>}
                {promoSuccess && <p className="text-[11px] text-emerald-800 font-medium">{promoSuccess}</p>}
                {cart.promoCode && (
                  <p className="text-[11px] text-[#8C6D46] font-medium">
                    Applied Code: <span className="font-mono font-bold">{cart.promoCode}</span>
                  </p>
                )}
              </form>

              {/* Order Math Breakdown */}
              <div className="space-y-1.5 text-xs text-[#5A5348] pt-2 border-t border-[#E5E0D5]">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-mono text-[#1C1A17]">${cart.subtotal.toFixed(2)}</span>
                </div>

                {cart.discountTotal > 0 && (
                  <div className="flex justify-between text-[#8C6D46]">
                    <span>VIP & Subscription Savings</span>
                    <span className="font-mono">-${cart.discountTotal.toFixed(2)}</span>
                  </div>
                )}

                {cart.appliedPromoDiscount > 0 && (
                  <div className="flex justify-between text-[#8C6D46]">
                    <span>Promo Code ({cart.promoCode})</span>
                    <span className="font-mono">-${cart.appliedPromoDiscount.toFixed(2)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Express U.S. Shipping</span>
                  <span className="font-mono text-[#1C1A17]">
                    {cart.shipping === 0 ? 'Complimentary ($0.00)' : `$${cart.shipping.toFixed(2)}`}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Estimated Tax (NYC 8.875%)</span>
                  <span className="font-mono text-[#1C1A17]">${cart.estimatedTax.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-base font-serif font-medium text-[#1C1A17] pt-2 border-t border-[#DFD9CE]">
                  <span>Estimated Total</span>
                  <span className="font-mono font-bold text-lg">${cart.total.toFixed(2)}</span>
                </div>
              </div>

              {/* Checkout Buttons */}
              <div className="space-y-2">
                <button
                  onClick={onProceedToCheckout}
                  className="w-full bg-[#1C1A17] hover:bg-[#33302B] text-[#FAF8F5] py-3.5 rounded-2xl text-xs font-semibold tracking-widest uppercase transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg hover:shadow-xl"
                >
                  <span>Standard Multi-Gateway Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={onProceedToCheckout}
                  className="w-full bg-[#FFC439] hover:bg-[#F2BA36] text-[#003087] py-3 rounded-2xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm hover:shadow-md"
                >
                  <span className="font-serif italic font-extrabold text-sm tracking-tight">
                    Pay<span className="text-[#0079C1]">Pal</span>
                  </span>
                  <span className="text-[11px] font-bold text-[#003087]">Express & Pay in 4</span>
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 text-[10px] text-[#7A7265]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#8C6D46]" />
                <span>PCI-DSS SAQ-A • PayPal Express • Razorpay • UPI & Wire</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
