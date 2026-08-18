import React, { useState } from 'react';
import { X, Sparkles, Check, ArrowLeft, ShieldCheck, Mail, Lock, User, KeyRound } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (user: { name: string; email: string; discountCode: string }) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onSuccess
}) => {
  const [isSignIn, setIsSignIn] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successState, setSuccessState] = useState(false);

  if (!isOpen) return null;

  const handleQuickDemoLogin = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccessState(true);
      setTimeout(() => {
        onSuccess({
          name: 'Eleanor Vance',
          email: 'eleanor.vance@maisonhygia.com',
          discountCode: 'WELCOME50'
        });
        onClose();
        setSuccessState(false);
      }, 1000);
    }, 500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSuccessState(true);
      setTimeout(() => {
        onSuccess({
          name: name || (isSignIn ? 'Valued Client' : 'Maison Member'),
          email: email || 'member@maisonhygia.com',
          discountCode: 'WELCOME50'
        });
        onClose();
        setSuccessState(false);
      }, 1200);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C1A17]/70 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-md bg-[#FAF8F5] rounded-3xl border border-[#E7E2D8] shadow-2xl overflow-hidden text-[#1C1A17]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-[#EFECE6] hover:bg-[#E2DDD3] text-[#5A5348] transition-colors z-10 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header Ribbon / Discount Announcement */}
        <div className="bg-[#1C1A17] text-[#FAF8F5] p-6 text-center relative overflow-hidden">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2A2723] text-[#D1B896] text-[11px] font-medium tracking-widest uppercase mb-2">
            <Sparkles className="w-3 h-3" />
            <span>Maison Hygia Membership</span>
          </div>
          <h2 className="font-serif text-2xl tracking-wide font-light">
            {isSignIn ? 'Welcome Back to the Maison' : 'Join Maison Hygia'}
          </h2>
          <div className="mt-2 text-xs text-[#E7E2D8] max-w-xs mx-auto">
            <span className="font-semibold text-[#D1B896] block text-sm">
              Sign up — 50% off your first order
            </span>
            <span className="text-[11px] text-[#A69E94] block mt-0.5">
              Promo code <strong className="text-[#D1B896]">WELCOME50</strong> automatically unlocked.
            </span>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {successState ? (
            <div className="text-center py-8 space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#E8F3EB] text-[#2F6B3D] flex items-center justify-center mx-auto">
                <Check className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl text-[#1C1A17]">Welcome to the Maison</h3>
              <p className="text-xs text-[#7A7265]">
                Your 50% first-time welcome discount has been automatically unlocked for your checkout!
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Quick Demo Fill */}
              <div className="p-3 rounded-2xl bg-[#F4F1EB] border border-[#E7E2D8] flex items-center justify-between gap-3 text-xs">
                <div>
                  <span className="font-semibold text-[#1C1A17] block text-[11px]">Instant Demo VIP Account</span>
                  <span className="text-[#7A7265] text-[10px]">Test immediately as Eleanor Vance</span>
                </div>
                <button
                  type="button"
                  onClick={handleQuickDemoLogin}
                  className="px-3 py-1.5 rounded-xl bg-[#1C1A17] hover:bg-[#33302B] text-[#FAF8F5] text-xs font-semibold transition-colors cursor-pointer shrink-0 shadow-xs flex items-center gap-1"
                >
                  <KeyRound className="w-3 h-3 text-[#C5A880]" />
                  <span>1-Click VIP</span>
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3.5">
                {!isSignIn && (
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-medium tracking-widest uppercase text-[#7A7265] block">
                      Full name
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9E9587]" />
                      <input
                        type="text"
                        required={!isSignIn}
                        value={name}
                        onChange={e => setName(e.target.value)}
                        placeholder="Eleanor Vance"
                        className="w-full bg-[#FFFFFF] border border-[#DFD9CE] rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#1C1A17] placeholder-[#B8B0A4] focus:outline-none focus:ring-1 focus:ring-[#8C6D46] transition-all"
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-1.5">
                  <label className="text-[11px] font-medium tracking-widest uppercase text-[#7A7265] block">
                    Email
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9E9587]" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="eleanor@maisonhygia.com"
                      className="w-full bg-[#FFFFFF] border border-[#DFD9CE] rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#1C1A17] placeholder-[#B8B0A4] focus:outline-none focus:ring-1 focus:ring-[#8C6D46] transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-medium tracking-widest uppercase text-[#7A7265] block">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9E9587]" />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full bg-[#FFFFFF] border border-[#DFD9CE] rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#1C1A17] placeholder-[#B8B0A4] focus:outline-none focus:ring-1 focus:ring-[#8C6D46] transition-all"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#1C1A17] hover:bg-[#332F2B] text-[#FAF8F5] py-3.5 rounded-xl text-xs font-semibold tracking-widest uppercase transition-all shadow-md mt-2 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span>Authenticating...</span>
                  ) : isSignIn ? (
                    <span>Sign In</span>
                  ) : (
                    <span>Create Account & Claim 50%</span>
                  )}
                </button>

                <div className="pt-2 text-center space-y-3">
                  <button
                    type="button"
                    onClick={() => setIsSignIn(!isSignIn)}
                    className="text-xs text-[#8C6D46] hover:underline font-medium cursor-pointer"
                  >
                    {isSignIn
                      ? "Don't have an account? Sign up & get 50% off"
                      : 'Already have an account? Sign in'}
                  </button>

                  <div className="border-t border-[#E7E2D8] pt-3">
                    <button
                      type="button"
                      onClick={onClose}
                      className="text-xs text-[#7A7265] hover:text-[#1C1A17] flex items-center justify-center gap-1.5 mx-auto transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-3 h-3" />
                      <span>← Back to shop</span>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          )}

          {/* Privacy Note */}
          <div className="flex items-center justify-center gap-2 text-[10px] text-[#A69E94]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#8C6D46]" />
            <span>Encrypted • No Spam • Unsubscribe Anytime</span>
          </div>
        </div>
      </div>
    </div>
  );
};
