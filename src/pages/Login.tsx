import React from 'react';
import { LoginForm } from '../components/auth/LoginForm';
import { Sparkles, ShieldCheck, Award, HeartHandshake, ArrowLeft } from 'lucide-react';

interface LoginProps {
  onSuccess?: (user: { name: string; email: string }) => void;
  onNavigateHome?: () => void;
}

export const Login: React.FC<LoginProps> = ({
  onSuccess,
  onNavigateHome
}) => {
  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1A17] flex flex-col justify-between selection:bg-[#C5A880] selection:text-[#1C1A17]">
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
              PARIS • NEW YORK • PUNE HQ (OPERATIONAL) • UTTARAKHAND • KANPUR (OPERATIONAL)
            </span>
          </button>

          {onNavigateHome && (
            <button
              onClick={onNavigateHome}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#DFD9CE] hover:border-[#1C1A17] text-xs font-semibold tracking-wider uppercase text-[#5A5348] hover:text-[#1C1A17] transition-all cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Shop</span>
            </button>
          )}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 flex items-center justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center w-full max-w-6xl">
          
          {/* Left Column: Brand Story & Trust Showcase */}
          <div className="lg:col-span-6 space-y-8 text-left pr-0 lg:pr-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F0EBE1] text-[#8C6D46] text-xs font-medium tracking-widest uppercase border border-[#E2DDD3]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Personalized Digital Apothecary</span>
            </div>

            <div className="space-y-4">
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#1C1A17] font-light tracking-wide leading-[1.1]">
                Your personalized wellness journey starts here.
              </h2>
              <p className="text-sm sm:text-base text-[#5A5348] font-light leading-relaxed max-w-xl">
                Experience bespoke formulations, cellular longevity supplements, and clinical diagnostic routines crafted at the intersection of Himalayan botanicals and Boston bio-tech.
              </p>
            </div>

            {/* Value Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E7E2D8] shadow-xs space-y-1.5">
                <div className="flex items-center gap-2 text-[#8C6D46]">
                  <Award className="w-4 h-4" />
                  <h3 className="text-xs font-semibold tracking-wider uppercase text-[#1C1A17]">cGMP Certified</h3>
                </div>
                <p className="text-xs text-[#7A7265]">Pharmaceutical-grade clinical purity & ISO class 5/7 cleanrooms.</p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E7E2D8] shadow-xs space-y-1.5">
                <div className="flex items-center gap-2 text-[#8C6D46]">
                  <ShieldCheck className="w-4 h-4" />
                  <h3 className="text-xs font-semibold tracking-wider uppercase text-[#1C1A17]">PCI-DSS Secure</h3>
                </div>
                <p className="text-xs text-[#7A7265]">Bank-grade 256-bit encryption for payment & diagnostic security.</p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E7E2D8] shadow-xs space-y-1.5 sm:col-span-2">
                <div className="flex items-center gap-2 text-[#8C6D46]">
                  <HeartHandshake className="w-4 h-4" />
                  <h3 className="text-xs font-semibold tracking-wider uppercase text-[#1C1A17]">VIP Privileges</h3>
                </div>
                <p className="text-xs text-[#7A7265]">Members receive 15% automatic recurring subscription savings, early access to clinical drops, and complimentary AI diagnostic routine updates.</p>
              </div>
            </div>
          </div>

          {/* Right Column: Premium Isolated Login Form */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <LoginForm 
              onSuccess={onSuccess}
              onNavigateHome={onNavigateHome}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E7E2D8] py-6 text-center text-xs text-[#9E9587]">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Maison Hygia Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-[#1C1A17] transition-colors cursor-pointer">Privacy Policy</span>
            <span className="hover:text-[#1C1A17] transition-colors cursor-pointer">Terms of Service</span>
            <span className="hover:text-[#1C1A17] transition-colors cursor-pointer">Clinical Compliance</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
