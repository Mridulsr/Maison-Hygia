import React, { useState } from 'react';
import { 
  User, Lock, Mail, Sparkles, Check, ShieldCheck, Award, 
  Package, Clock, Truck, ArrowRight, LogOut, Phone, Heart, 
  ChevronRight, RefreshCw, KeyRound, Star, Gift, ExternalLink 
} from 'lucide-react';
import { Order } from '../types';

interface AccountSectionProps {
  user: { name: string; email: string } | null;
  onLogin: (userData: { name: string; email: string; discountCode: string }) => void;
  onLogout: () => void;
  onNavigateToShop: () => void;
  onOpenAdvisor: () => void;
}

export const AccountSection: React.FC<AccountSectionProps> = ({
  user,
  onLogin,
  onLogout,
  onNavigateToShop,
  onOpenAdvisor
}) => {
  const [authMode, setAuthMode] = useState<'signin' | 'signup' | 'perks'>('signin');
  
  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [longevityInterest, setLongevityInterest] = useState('Cellular NAD+ & Dermal Elasticity');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successToast, setSuccessToast] = useState<string | null>(null);

  // Past Orders History Mock/Persisted State for Logged In User
  const [pastOrders] = useState<any[]>([
    {
      id: 'ord_HYG984210',
      date: 'Aug 14, 2026',
      status: 'Out for Priority Delivery',
      carrier: 'Global Priority Express (FedEx / BlueDart)',
      trackingNumber: 'TRK9482019482IN',
      total: 188.00,
      discountUsed: 'WELCOME50 (-$94.00)',
      items: [
        { name: 'Celestial Cellular Serum (50ml)', qty: 1, variant: '50ml Signature Pipette' },
        { name: 'Cellular NAD+ Longevity Elixir', qty: 1, variant: '30 Servings Sublingual' }
      ]
    },
    {
      id: 'ord_HYG772091',
      date: 'Jul 28, 2026',
      status: 'Delivered to Residence',
      carrier: 'White Glove Secure Air',
      trackingNumber: 'TRK772091884US',
      total: 145.00,
      discountUsed: 'MAISON50 (-$72.50)',
      items: [
        { name: 'Wild Marine Collagen Tripeptides', qty: 1, variant: '300g Wild Marine Jar' },
        { name: 'Organic Kashmiri Saffron Liposomal Concentrate', qty: 1, variant: '30ml Violet Flacon' }
      ]
    }
  ]);

  const handleQuickDemoLogin = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onLogin({
        name: 'Eleanor Vance',
        email: 'eleanor.vance@maisonhygia.com',
        discountCode: 'WELCOME50'
      });
      setSuccessToast('Signed in successfully as Eleanor Vance (VIP Client)!');
      setTimeout(() => setSuccessToast(null), 3000);
    }, 600);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      const chosenName = name.trim() || (authMode === 'signin' ? 'Valued Client' : 'Maison Member');
      const chosenEmail = email.trim() || 'vip.client@maisonhygia.com';

      onLogin({
        name: chosenName,
        email: chosenEmail,
        discountCode: 'WELCOME50'
      });

      setSuccessToast(
        authMode === 'signup'
          ? `Welcome to Maison Hygia, ${chosenName}! 50% VIP discount unlocked.`
          : `Welcome back, ${chosenName}!`
      );
      setTimeout(() => setSuccessToast(null), 3000);
    }, 700);
  };

  return (
    <div className="space-y-12 pb-24 animate-in fade-in duration-300">
      
      {/* Toast */}
      {successToast && (
        <div className="fixed top-24 right-6 z-50 bg-[#1C1A17] text-[#FAF8F5] px-5 py-3.5 rounded-2xl shadow-2xl border border-[#C5A880]/40 text-xs font-medium tracking-wide flex items-center gap-3 animate-bounce">
          <Sparkles className="w-4 h-4 text-[#C5A880]" />
          <span>{successToast}</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="relative rounded-3xl bg-[#1C1A17] text-[#FAF8F5] p-8 sm:p-12 lg:p-14 border border-[#2D2A26] shadow-xl overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-[#C5A880]/15 to-transparent pointer-events-none" />
        
        <div className="max-w-2xl space-y-3 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2A2723] text-[#C5A880] text-[10px] sm:text-[11px] font-mono tracking-widest uppercase border border-[#3E3A34]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Maison Hygia Imperial Member Sanctuary</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#FAF8F5] tracking-tight">
            {user ? `Welcome Back, ${user.name}` : 'Client Authentication & VIP Membership'}
          </h1>

          <p className="text-xs sm:text-sm text-[#C5BBAE] font-light leading-relaxed">
            {user 
              ? 'Access your private longevity formulations, VIP allocation tier, active priority orders, and clinical consultation records.'
              : 'Join the Maison Hygia circle to receive an automatic 50% discount on your first order, private allocations of rare botanical harvests, and Gemini AI clinical routine consultation.'
            }
          </p>
        </div>
      </div>

      {/* Main View: Logged In Dashboard vs Login / Signup Flow */}
      {user ? (
        /* ==========================================================
           LOGGED IN MEMBER DASHBOARD
        ========================================================== */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Member Card & Stats */}
          <div className="space-y-6">
            <div className="bg-[#1C1A17] text-[#FAF8F5] p-6 rounded-3xl border border-[#2D2A26] shadow-lg relative overflow-hidden space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-[#C5A880] uppercase tracking-widest font-semibold">
                  Maison Imperial Tier
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-ping" />
              </div>

              <div className="space-y-1">
                <h3 className="font-serif text-2xl text-[#FAF8F5]">{user.name}</h3>
                <p className="text-xs text-[#A69E94] font-mono">{user.email}</p>
              </div>

              <div className="pt-4 border-t border-[#332F2A] grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-[10px] text-[#A69E94] uppercase tracking-wider block">Longevity Points</span>
                  <span className="font-mono text-lg font-bold text-[#C5A880]">1,250 PTS</span>
                </div>
                <div>
                  <span className="text-[10px] text-[#A69E94] uppercase tracking-wider block">VIP Discount</span>
                  <span className="font-mono text-lg font-bold text-[#FAF8F5]">50% ACTIVE</span>
                </div>
              </div>

              <div className="p-3 bg-[#2A2723] rounded-2xl border border-[#3E3A34] text-xs space-y-1">
                <div className="flex items-center justify-between text-[#C5A880] font-semibold text-[11px]">
                  <span>Active Promo Code:</span>
                  <span className="font-mono bg-[#1C1A17] px-2 py-0.5 rounded border border-[#C5A880]/30">WELCOME50</span>
                </div>
                <p className="text-[10px] text-[#A69E94]">
                  Auto-applied at checkout for 50% discount on all formulations & ritual sets.
                </p>
              </div>

              <button
                onClick={onLogout}
                className="w-full py-3 rounded-xl bg-[#2A2723] hover:bg-[#3E3A34] text-[#FAF8F5] text-xs font-semibold tracking-wider uppercase transition-colors flex items-center justify-center gap-2 cursor-pointer border border-[#3E3A34]"
              >
                <LogOut className="w-4 h-4 text-[#C5A880]" />
                <span>Sign Out of Maison Account</span>
              </button>
            </div>

            {/* Quick Longevity Actions */}
            <div className="bg-[#F4F1EB] rounded-3xl p-6 border border-[#E7E2D8] space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#1C1A17] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#8C6D46]" />
                <span>Member Privileges</span>
              </h4>
              <ul className="space-y-2 text-xs text-[#5A5348]">
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#8C6D46]" />
                  <span>Complimentary Priority Air Shipping on all orders</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#8C6D46]" />
                  <span>Early access to wild Himalayan seasonal harvest batches</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#8C6D46]" />
                  <span>Dedicated Gemini Clinical AI Formulation Consultation</span>
                </li>
              </ul>

              <div className="pt-2 flex flex-col gap-2">
                <button
                  onClick={onOpenAdvisor}
                  className="w-full py-2.5 rounded-xl bg-[#1C1A17] text-[#FAF8F5] text-xs font-semibold tracking-wider uppercase hover:bg-[#33302B] transition-colors cursor-pointer text-center"
                >
                  Consult AI Formulation Chemist
                </button>
                <button
                  onClick={onNavigateToShop}
                  className="w-full py-2.5 rounded-xl bg-white border border-[#DFD9CE] text-[#1C1A17] text-xs font-semibold tracking-wider uppercase hover:border-[#8C6D46] transition-colors cursor-pointer text-center"
                >
                  Explore Complete Apothecary
                </button>
              </div>
            </div>
          </div>

          {/* Right 2 Columns: Order History & Dispatch Status */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E7E2D8] shadow-xs space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-[#EFECE6]">
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl text-[#1C1A17]">
                    Order History & Active Shipments
                  </h3>
                  <p className="text-xs text-[#7A7265]">
                    Track your orders, cold-chain dispatches, and invoices in real time.
                  </p>
                </div>
                <span className="text-xs font-mono font-bold text-[#8C6D46] bg-[#FAF8F5] px-3 py-1.5 rounded-full border border-[#E7E2D8]">
                  {pastOrders.length} Completed Orders
                </span>
              </div>

              <div className="space-y-4">
                {pastOrders.map((ord, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#E7E2D8] space-y-4 hover:border-[#8C6D46] transition-colors"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#1C1A17] text-[#C5A880] flex items-center justify-center">
                          <Package className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="font-mono font-bold text-sm text-[#1C1A17]">{ord.id}</span>
                          <span className="text-[11px] text-[#7A7265] block">{ord.date}</span>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="font-mono font-bold text-sm text-[#1C1A17]">${ord.total.toFixed(2)} USD</span>
                        <span className="text-[10px] text-[#8C6D46] block font-mono font-semibold">{ord.discountUsed}</span>
                      </div>
                    </div>

                    {/* Status Badge */}
                    <div className="p-3 bg-white rounded-xl border border-[#E7E2D8] flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <Truck className="w-4 h-4 text-[#8C6D46]" />
                        <span className="font-semibold text-[#1C1A17]">{ord.status}</span>
                      </div>
                      <div className="text-[11px] font-mono text-[#7A7265]">
                        Tracking: <span className="text-[#1C1A17] font-semibold">{ord.trackingNumber}</span>
                      </div>
                    </div>

                    {/* Items */}
                    <div className="space-y-1 text-xs">
                      <span className="text-[10px] uppercase tracking-wider text-[#7A7265] block font-semibold">Formulations Included:</span>
                      {ord.items.map((it: any, itemIdx: number) => (
                        <div key={itemIdx} className="flex justify-between text-[#5A5348]">
                          <span>• {it.name} <span className="text-[#8C6D46]">({it.variant})</span></span>
                          <span className="font-mono">Qty: {it.qty}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      ) : (
        /* ==========================================================
           LOGGED OUT: SIGN IN / SIGN UP / VIP PERKS TABS
        ========================================================== */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left / Center Form Box */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-[#E7E2D8] shadow-lg space-y-6">
            
            {/* View Switcher Tabs */}
            <div className="flex items-center bg-[#F4F1EB] p-1 rounded-2xl border border-[#E7E2D8] text-xs font-semibold">
              <button
                type="button"
                onClick={() => setAuthMode('signin')}
                className={`flex-1 py-2.5 rounded-xl transition-all cursor-pointer text-center ${
                  authMode === 'signin'
                    ? 'bg-[#1C1A17] text-[#FAF8F5] shadow-sm'
                    : 'text-[#5A5348] hover:text-[#1C1A17]'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setAuthMode('signup')}
                className={`flex-1 py-2.5 rounded-xl transition-all cursor-pointer text-center flex items-center justify-center gap-1.5 ${
                  authMode === 'signup'
                    ? 'bg-[#1C1A17] text-[#FAF8F5] shadow-sm'
                    : 'text-[#5A5348] hover:text-[#1C1A17]'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
                <span>Create Account (50% Off)</span>
              </button>
              <button
                type="button"
                onClick={() => setAuthMode('perks')}
                className={`hidden sm:flex flex-1 py-2.5 rounded-xl transition-all cursor-pointer text-center items-center justify-center gap-1 ${
                  authMode === 'perks'
                    ? 'bg-[#1C1A17] text-[#FAF8F5] shadow-sm'
                    : 'text-[#5A5348] hover:text-[#1C1A17]'
                }`}
              >
                <Gift className="w-3.5 h-3.5 text-[#8C6D46]" />
                <span>VIP Perks</span>
              </button>
            </div>

            {/* Quick Demo 1-Click Fill Button */}
            <div className="p-3.5 rounded-2xl bg-[#FAF8F5] border border-[#E7E2D8] flex items-center justify-between gap-3">
              <div className="text-xs">
                <span className="font-semibold text-[#1C1A17] block">Instant Testing Account</span>
                <span className="text-[#7A7265] text-[11px]">Auto-authenticates as Eleanor Vance (VIP 50% Off Client)</span>
              </div>
              <button
                type="button"
                onClick={handleQuickDemoLogin}
                className="px-3.5 py-2 rounded-xl bg-[#1C1A17] hover:bg-[#33302B] text-[#FAF8F5] text-xs font-semibold transition-colors cursor-pointer shrink-0 shadow-xs flex items-center gap-1.5"
              >
                <KeyRound className="w-3.5 h-3.5 text-[#C5A880]" />
                <span>1-Click VIP Fill</span>
              </button>
            </div>

            {authMode === 'perks' ? (
              /* VIP Perks Overview */
              <div className="space-y-5 pt-2">
                <h3 className="font-serif text-2xl text-[#1C1A17]">Maison Hygia Imperial Privileges</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E7E2D8] space-y-1.5">
                    <span className="font-bold text-[#8C6D46] block text-sm">50% Welcome Privilege</span>
                    <p className="text-[#5A5348]">Receive code WELCOME50 automatically applied to your entire first order.</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E7E2D8] space-y-1.5">
                    <span className="font-bold text-[#8C6D46] block text-sm">Priority Courier Dispatch</span>
                    <p className="text-[#5A5348]">Complimentary temperature-controlled express air delivery worldwide.</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E7E2D8] space-y-1.5">
                    <span className="font-bold text-[#8C6D46] block text-sm">Gemini AI Routine Chemist</span>
                    <p className="text-[#5A5348]">Full access to clinical diagnostics, cellular formulations & live AI chat.</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E7E2D8] space-y-1.5">
                    <span className="font-bold text-[#8C6D46] block text-sm">Seasonal Wild Allocations</span>
                    <p className="text-[#5A5348]">Guaranteed reserve units of limited-harvest Himalayan crocus & moringa.</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setAuthMode('signup')}
                  className="w-full bg-[#1C1A17] text-[#FAF8F5] py-3.5 rounded-xl text-xs font-semibold tracking-wider uppercase hover:bg-[#33302B] transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>Claim 50% Off & Register Now</span>
                  <ArrowRight className="w-4 h-4 text-[#C5A880]" />
                </button>
              </div>
            ) : (
              /* Sign In / Sign Up Form */
              <form onSubmit={handleSubmit} className="space-y-4">
                {authMode === 'signup' && (
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-medium tracking-widest uppercase text-[#7A7265] block">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9E9587]" />
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={e => setName(e.target.value)}
                        placeholder="e.g. Eleanor Vance"
                        className="w-full bg-[#FAF8F5] border border-[#DFD9CE] rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#1C1A17] placeholder-[#B8B0A4] focus:outline-none focus:ring-1 focus:ring-[#8C6D46] transition-all"
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-1.5">
                  <label className="text-[11px] font-medium tracking-widest uppercase text-[#7A7265] block">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9E9587]" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="eleanor@maisonhygia.com"
                      className="w-full bg-[#FAF8F5] border border-[#DFD9CE] rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#1C1A17] placeholder-[#B8B0A4] focus:outline-none focus:ring-1 focus:ring-[#8C6D46] transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-[11px] font-medium tracking-widest uppercase text-[#7A7265] block">
                      Password
                    </label>
                    {authMode === 'signin' && (
                      <span className="text-[10px] text-[#8C6D46] hover:underline cursor-pointer">
                        Forgot Password?
                      </span>
                    )}
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9E9587]" />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full bg-[#FAF8F5] border border-[#DFD9CE] rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#1C1A17] placeholder-[#B8B0A4] focus:outline-none focus:ring-1 focus:ring-[#8C6D46] transition-all"
                    />
                  </div>
                </div>

                {authMode === 'signup' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-medium tracking-widest uppercase text-[#7A7265] block">
                        Phone (Optional for SMS Dispatch)
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9E9587]" />
                        <input
                          type="tel"
                          value={phone}
                          onChange={e => setPhone(e.target.value)}
                          placeholder="+1 (555) 000-0000"
                          className="w-full bg-[#FAF8F5] border border-[#DFD9CE] rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#1C1A17] placeholder-[#B8B0A4] focus:outline-none focus:ring-1 focus:ring-[#8C6D46]"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-medium tracking-widest uppercase text-[#7A7265] block">
                        Longevity Focus
                      </label>
                      <select
                        value={longevityInterest}
                        onChange={e => setLongevityInterest(e.target.value)}
                        className="w-full bg-[#FAF8F5] border border-[#DFD9CE] rounded-xl px-3 py-2.5 text-xs text-[#1C1A17] focus:outline-none focus:ring-1 focus:ring-[#8C6D46]"
                      >
                        <option>Cellular NAD+ & Dermal Elasticity</option>
                        <option>Circadian Sleep & Cortisol Reset</option>
                        <option>Microbiome & Botanical Cleanse</option>
                        <option>Clinical Anti-Aging Pharmaceuticals</option>
                      </select>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#1C1A17] hover:bg-[#332F2B] disabled:opacity-50 text-[#FAF8F5] py-4 rounded-2xl text-xs font-semibold tracking-widest uppercase transition-all shadow-md mt-2 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      Authenticating...
                    </span>
                  ) : authMode === 'signin' ? (
                    <span>Sign In to Maison Account</span>
                  ) : (
                    <span>Create Account & Unlock 50% Off</span>
                  )}
                </button>

                <div className="flex items-center justify-center gap-2 text-[10px] text-[#A69E94] pt-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#8C6D46]" />
                  <span>256-Bit Encrypted • PCI-DSS SAQ-A Compliant • Never Sold</span>
                </div>
              </form>
            )}

          </div>

          {/* Right Column: 50% Off Highlight & Proof */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#1C1A17] text-[#FAF8F5] p-6 sm:p-8 rounded-3xl border border-[#2D2A26] shadow-md space-y-5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2A2723] text-[#C5A880] text-[10px] font-mono tracking-widest uppercase">
                <Sparkles className="w-3 h-3" />
                <span>First-Order Benefit</span>
              </div>

              <div className="space-y-1">
                <h3 className="font-serif text-2xl sm:text-3xl font-light text-[#FAF8F5]">
                  50% VIP Welcome Discount
                </h3>
                <p className="text-xs text-[#B8B0A4] leading-relaxed">
                  Every new account instantly unlocks promo code <strong className="text-[#C5A880]">WELCOME50</strong>, offering 50% off all botanical beauty, longevity elixirs, and ritual snacks.
                </p>
              </div>

              <div className="p-4 bg-[#2A2723] rounded-2xl border border-[#3E3A34] space-y-2">
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#C5A880] block">
                  Example Order Savings Breakdown:
                </span>
                <div className="space-y-1.5 text-xs text-[#B8B0A4]">
                  <div className="flex justify-between">
                    <span>Celestial Cellular Serum (50ml)</span>
                    <span className="font-mono">$88.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Cellular NAD+ Longevity Elixir</span>
                    <span className="font-mono">$108.00</span>
                  </div>
                  <div className="flex justify-between font-semibold text-[#C5A880] pt-1 border-t border-[#3E3A34]">
                    <span>VIP 50% Off Applied</span>
                    <span className="font-mono">-$98.00</span>
                  </div>
                  <div className="flex justify-between font-bold text-[#FAF8F5] text-sm pt-1">
                    <span>Your Total</span>
                    <span className="font-mono">$98.00 USD</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Clinical Trust Badge */}
            <div className="p-5 rounded-3xl bg-[#FAF8F5] border border-[#E7E2D8] space-y-2 text-xs">
              <div className="flex items-center gap-2 text-[#8C6D46] font-semibold uppercase text-[10px] tracking-wider">
                <Award className="w-4 h-4" />
                <span>Physician & Laboratory Endorsed</span>
              </div>
              <p className="text-[#5A5348] text-xs leading-relaxed">
                Formulations undergo triple-batch third-party ISO-17025 testing in Pune and Zurich for heavy metals, micro-contaminants, and bio-potency.
              </p>
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
