import React, { useState } from 'react';
import { 
  LogOut, ShieldCheck, CheckCircle2, ArrowLeft, User, Sparkles, 
  ShoppingBag, Lock, RefreshCw, KeyRound, HeartHandshake, Award
} from 'lucide-react';

interface LogoutProps {
  user: { name: string; email: string } | null;
  onConfirmLogout: () => void;
  onNavigateHome: () => void;
  onNavigateLogin: () => void;
  onNavigateBestSellers?: () => void;
}

export const Logout: React.FC<LogoutProps> = ({
  user,
  onConfirmLogout,
  onNavigateHome,
  onNavigateLogin,
  onNavigateBestSellers
}) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [isLoggedOut, setIsLoggedOut] = useState(!user);

  const handleExecuteLogout = () => {
    setIsProcessing(true);
    setTimeout(() => {
      onConfirmLogout();
      setIsProcessing(false);
      setIsLoggedOut(true);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1A17] flex flex-col justify-between selection:bg-[#C5A880] selection:text-[#1C1A17] animate-in fade-in duration-300">
      {/* Top Header Row */}
      <header className="border-b border-[#E7E2D8] bg-[#FAF8F5]/90 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <button
            onClick={onNavigateHome}
            className="flex flex-col text-left group cursor-pointer"
          >
            <span className="font-serif text-2xl sm:text-3xl tracking-[0.22em] text-[#1C1A17] font-light uppercase group-hover:text-[#8C6D46] transition-colors leading-none">
              MAISON HYGIA
            </span>
            <span className="text-[9px] sm:text-[10px] tracking-[0.28em] text-[#7A7265] uppercase mt-1 font-medium">
              MODERN RITUALS ROOTED IN NATURE
            </span>
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={onNavigateHome}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#DFD9CE] hover:border-[#1C1A17] text-xs font-semibold tracking-wider uppercase text-[#5A5348] hover:text-[#1C1A17] transition-all cursor-pointer bg-white"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Boutique</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 flex items-center justify-center">
        <div className="w-full max-w-xl">
          {!isLoggedOut && user ? (
            /* Active Session Pending Logout Card */
            <div className="bg-white border border-[#DFD9CE] rounded-3xl p-6 sm:p-10 shadow-xl space-y-8 animate-in fade-in zoom-in-95 duration-200">
              {/* Header */}
              <div className="text-center space-y-3">
                <div className="w-16 h-16 rounded-full bg-[#1C1A17] text-[#C5A880] mx-auto flex items-center justify-center shadow-md">
                  <LogOut className="w-7 h-7" />
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF8F5] text-[#8C6D46] text-[10px] font-mono tracking-widest uppercase border border-[#E7E2D8]">
                  <Lock className="w-3 h-3" />
                  <span>Session Security</span>
                </div>
                <h1 className="font-serif text-2xl sm:text-3xl font-light text-[#1C1A17] tracking-tight">
                  Sign Out of Maison Hygia
                </h1>
                <p className="text-xs sm:text-sm text-[#7A7265] max-w-md mx-auto">
                  Are you sure you want to end your active session? You will need to sign back in to access private formulation allocations and VIP pricing.
                </p>
              </div>

              {/* Active User Summary */}
              <div className="bg-[#FAF8F5] border border-[#E7E2D8] rounded-2xl p-4 sm:p-5 space-y-3">
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#7A7265] block">
                  Active Client Profile
                </span>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#1C1A17] text-[#FAF8F5] flex items-center justify-center font-serif text-base font-bold shrink-0">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="font-semibold text-xs sm:text-sm text-[#1C1A17] block truncate">
                      {user.name}
                    </span>
                    <span className="font-mono text-[11px] text-[#7A7265] block truncate">
                      {user.email}
                    </span>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#EAE5DB] text-[#8C6D46] text-[10px] font-semibold tracking-wider uppercase shrink-0">
                    VIP Member
                  </span>
                </div>

                <div className="pt-3 border-t border-[#E7E2D8] grid grid-cols-2 gap-2 text-[11px] text-[#5A5348]">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#3A5A40]" />
                    <span>256-bit Encrypted</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#8C6D46]" />
                    <span>50% Promo Saved</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-3 pt-2">
                <button
                  onClick={handleExecuteLogout}
                  disabled={isProcessing}
                  className="w-full bg-[#1C1A17] hover:bg-[#332F2B] text-[#FAF8F5] py-3.5 px-4 rounded-2xl text-xs font-semibold tracking-widest uppercase transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg hover:shadow-xl disabled:opacity-75"
                >
                  {isProcessing ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin text-[#C5A880]" />
                      <span>Terminating Session...</span>
                    </>
                  ) : (
                    <>
                      <LogOut className="w-4 h-4 text-[#C5A880]" />
                      <span>Confirm & Sign Out</span>
                    </>
                  )}
                </button>

                <button
                  onClick={onNavigateHome}
                  className="w-full bg-white hover:bg-[#FAF8F5] text-[#5A5348] hover:text-[#1C1A17] py-3 rounded-2xl text-xs font-medium transition-all border border-[#DFD9CE] cursor-pointer"
                >
                  Cancel & Stay Signed In
                </button>
              </div>
            </div>
          ) : (
            /* Logged Out Confirmation Screen */
            <div className="bg-white border border-[#DFD9CE] rounded-3xl p-6 sm:p-10 shadow-xl space-y-8 text-center animate-in fade-in zoom-in-95 duration-200">
              <div className="w-16 h-16 rounded-full bg-[#3A5A40]/10 text-[#3A5A40] mx-auto flex items-center justify-center border border-[#3A5A40]/20">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF8F5] text-[#3A5A40] text-[10px] font-mono tracking-widest uppercase border border-[#E7E2D8]">
                  <span>Status: Successfully Signed Out</span>
                </div>
                <h1 className="font-serif text-2xl sm:text-3xl font-light text-[#1C1A17] tracking-tight">
                  You Have Been Logged Out
                </h1>
                <p className="text-xs sm:text-sm text-[#7A7265] max-w-md mx-auto">
                  Your session credentials and diagnostic tokens have been securely cleared from this browser. You can now browse as a guest or sign in to another account.
                </p>
              </div>

              {/* Security Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
                <div className="p-3 bg-[#FAF8F5] rounded-xl border border-[#E7E2D8] space-y-1">
                  <div className="flex items-center gap-1.5 text-[#3A5A40]">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span className="text-[10px] font-semibold uppercase">Token Revoked</span>
                  </div>
                  <p className="text-[10px] text-[#7A7265]">Session keys wiped from storage.</p>
                </div>

                <div className="p-3 bg-[#FAF8F5] rounded-xl border border-[#E7E2D8] space-y-1">
                  <div className="flex items-center gap-1.5 text-[#8C6D46]">
                    <Lock className="w-3.5 h-3.5" />
                    <span className="text-[10px] font-semibold uppercase">Data Protected</span>
                  </div>
                  <p className="text-[10px] text-[#7A7265]">PCI-DSS & cGMP compliant privacy.</p>
                </div>

                <div className="p-3 bg-[#FAF8F5] rounded-xl border border-[#E7E2D8] space-y-1">
                  <div className="flex items-center gap-1.5 text-[#1C1A17]">
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span className="text-[10px] font-semibold uppercase">Guest Cart</span>
                  </div>
                  <p className="text-[10px] text-[#7A7265]">Shopping bag preserved.</p>
                </div>
              </div>

              {/* Navigation Options */}
              <div className="space-y-3 pt-2">
                <button
                  onClick={onNavigateLogin}
                  className="w-full bg-[#1C1A17] hover:bg-[#332F2B] text-[#FAF8F5] py-3.5 px-4 rounded-2xl text-xs font-semibold tracking-widest uppercase transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg hover:shadow-xl"
                >
                  <User className="w-4 h-4 text-[#C5A880]" />
                  <span>Sign In to Another Account</span>
                </button>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    onClick={onNavigateHome}
                    className="w-full bg-white hover:bg-[#FAF8F5] text-[#1C1A17] py-3 rounded-2xl text-xs font-medium transition-all border border-[#DFD9CE] cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <ShoppingBag className="w-3.5 h-3.5 text-[#8C6D46]" />
                    <span>Return to Boutique</span>
                  </button>

                  {onNavigateBestSellers && (
                    <button
                      onClick={onNavigateBestSellers}
                      className="w-full bg-[#F0EBE1] hover:bg-[#E2DDD3] text-[#1C1A17] py-3 rounded-2xl text-xs font-medium transition-all border border-[#DFD9CE] cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <Award className="w-3.5 h-3.5 text-[#8C6D46]" />
                      <span>Explore Best Sellers</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E7E2D8] py-6 text-center text-xs text-[#9E9587]">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Maison Hygia Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-[#1C1A17] transition-colors cursor-pointer">Privacy Policy</span>
            <span className="hover:text-[#1C1A17] transition-colors cursor-pointer">Terms of Service</span>
            <span className="hover:text-[#1C1A17] transition-colors cursor-pointer">Security Protocol</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
