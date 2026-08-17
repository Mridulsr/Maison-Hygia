import React, { useState } from 'react';
import { PHARMACEUTICAL_EXPANSION_DATA } from '../data/catalog';
import { Product, ProductVariant } from '../types';
import { 
  FlaskConical, 
  Activity, 
  Dna, 
  ShieldCheck, 
  Sparkles, 
  Stethoscope, 
  CheckCircle2, 
  ArrowRight, 
  ShoppingBag, 
  Star, 
  FileText, 
  Calendar, 
  Globe2, 
  HeartHandshake, 
  Layers, 
  Eye,
  Microscope,
  Zap,
  Clock,
  UserCheck
} from 'lucide-react';

interface PharmaceuticalsSectionProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, variant: ProductVariant, isSubscription: boolean) => void;
}

export const PharmaceuticalsSection: React.FC<PharmaceuticalsSectionProps> = ({
  products,
  onSelectProduct,
  onAddToCart
}) => {
  const [activeTab, setActiveTab] = useState<'products' | 'pipeline' | 'consortium' | 'diagnostic_flow'>('products');
  const [consultModalOpen, setConsultModalOpen] = useState<boolean>(false);
  const [consultSuccess, setConsultSuccess] = useState<boolean>(false);
  const [selectedDoctor, setSelectedDoctor] = useState<string>('Dr. Sarah Vance, MD (Longevity Chair)');

  // Filter pharmaceutical & clinical products
  const pharmaProducts = products.filter(p => p.category === 'pharmaceuticals');

  const handleBookConsult = (e: React.FormEvent) => {
    e.preventDefault();
    setConsultSuccess(true);
    setTimeout(() => {
      setConsultSuccess(false);
      setConsultModalOpen(false);
    }, 2800);
  };

  return (
    <div className="space-y-16 pb-24 animate-fadeIn">
      {/* Editorial Hero for Pharmaceuticals Expansion */}
      <section className="bg-gradient-to-br from-[#1C1A17] via-[#24211D] to-[#121110] text-[#FAF8F5] p-8 sm:p-14 rounded-3xl border border-[#3E3A34] shadow-2xl relative overflow-hidden">
        {/* Background glow accents */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#C5A880]/15 rounded-full blur-3xl pointer-events-none -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#2F6B3D]/10 rounded-full blur-3xl pointer-events-none -ml-24 -mb-24"></div>

        <div className="relative z-10 max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2 bg-[#FAF8F5]/10 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase text-[#D1B896] border border-[#FAF8F5]/15">
            <FlaskConical className="w-4 h-4" />
            <span>Maison Hygia • Clinical Medicine & Pharmaceutical Expansion</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight text-[#FAF8F5] leading-tight">
            Ancient Pharmacopeia. <br />
            <span className="italic font-normal text-[#D1B896]">Modern Clinical Pharmacology.</span>
          </h1>

          <p className="text-[#D5CEBF] text-base sm:text-lg font-light leading-relaxed max-w-3xl">
            Maison Hygia is expanding beyond botanical wellness into <strong className="text-[#FAF8F5] font-medium">clinical pharmaceuticals, at-home lab diagnostics, and physician-led longevity medicine</strong>. 
            We combine doctor-prescribed metabolic assays, medical-grade biometrics, and 99.8% pure cGMP bio-ceuticals to personalize preventative medicine for every individual.
          </p>

          {/* Key Compliance Badges */}
          <div className="pt-2 flex flex-wrap gap-3 text-xs">
            <span className="bg-[#FAF8F5]/10 border border-[#FAF8F5]/15 px-3.5 py-1.5 rounded-xl flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D1B896]" />
              <span>CLIA-Certified & CAP-Accredited Labs</span>
            </span>
            <span className="bg-[#FAF8F5]/10 border border-[#FAF8F5]/15 px-3.5 py-1.5 rounded-xl flex items-center gap-1.5">
              <Microscope className="w-3.5 h-3.5 text-[#48BB78]" />
              <span>cGMP Pharmaceutical Standard (99.8% Assay)</span>
            </span>
            <span className="bg-[#FAF8F5]/10 border border-[#FAF8F5]/15 px-3.5 py-1.5 rounded-xl flex items-center gap-1.5">
              <Stethoscope className="w-3.5 h-3.5 text-[#D1B896]" />
              <span>Board-Certified Physician Network</span>
            </span>
          </div>
        </div>
      </section>

      {/* 4 Pillars of the Clinical Ecosystem (Directly from Brochure Page 16) */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#8C6D46]">
            Ecosystem Architecture
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl text-[#1C1A17]">
            The 4 Pillars of Our Clinical Expansion
          </h2>
          <p className="text-xs sm:text-sm text-[#7A7265]">
            Bridging diagnostics, hardware telemetry, clinical pharmacology, and artificial intelligence into one unified ecosystem.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PHARMACEUTICAL_EXPANSION_DATA.pillars.map((pillar, idx) => (
            <div 
              key={idx}
              className="bg-[#FAF8F5] p-6 rounded-3xl border border-[#E7E2D8] hover:border-[#8C6D46] shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-serif font-bold text-[#8C6D46]">
                    0{idx + 1}
                  </span>
                  <span className="bg-[#F0EBE1] text-[#1C1A17] text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full">
                    {pillar.badge}
                  </span>
                </div>

                <h3 className="font-serif text-xl text-[#1C1A17] font-medium">
                  {pillar.title}
                </h3>

                <h4 className="text-xs font-semibold text-[#8C6D46]">
                  {pillar.subtitle}
                </h4>

                <p className="text-xs text-[#7A7265] leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E7E2D8] text-[11px] font-medium text-[#2F6B3D] flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{pillar.metrics}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Navigation Sub-Tabs: Products vs Pipeline vs Consortium vs Diagnostic Flow */}
      <section className="space-y-8">
        <div className="flex items-center justify-center border-b border-[#E7E2D8] pb-4">
          <div className="inline-flex p-1.5 rounded-full bg-[#EAE5DB]/70 gap-1 sm:gap-2">
            <button
              onClick={() => setActiveTab('products')}
              className={`px-4 sm:px-6 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'products'
                  ? 'bg-[#1C1A17] text-[#FAF8F5] shadow-md'
                  : 'text-[#5A5348] hover:text-[#1C1A17]'
              }`}
            >
              Clinical Formulations & Kits ({pharmaProducts.length})
            </button>

            <button
              onClick={() => setActiveTab('pipeline')}
              className={`px-4 sm:px-6 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'pipeline'
                  ? 'bg-[#1C1A17] text-[#FAF8F5] shadow-md'
                  : 'text-[#5A5348] hover:text-[#1C1A17]'
              }`}
            >
              Clinical Trial Pipeline (Phases I-III)
            </button>

            <button
              onClick={() => setActiveTab('consortium')}
              className={`px-4 sm:px-6 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'consortium'
                  ? 'bg-[#1C1A17] text-[#FAF8F5] shadow-md'
                  : 'text-[#5A5348] hover:text-[#1C1A17]'
              }`}
            >
              Doctor Advisory & Consortium
            </button>
          </div>
        </div>

        {/* Tab 1: Clinical Products Grid */}
        {activeTab === 'products' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pharmaProducts.map((product) => (
              <div
                key={product.id}
                className="bg-[#FAF8F5] rounded-3xl border border-[#E7E2D8] hover:border-[#8C6D46] p-6 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between group"
              >
                <div>
                  {/* Image and badges */}
                  <div className="relative h-60 rounded-2xl overflow-hidden bg-[#F0EBE1] border border-[#E7E2D8] mb-5">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3 left-3 bg-[#1C1A17] text-[#FAF8F5] text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full shadow-md flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3 text-[#D1B896]" />
                      <span>Doctor-Led Formulation</span>
                    </div>

                    {product.clinicalProfile?.clinicalTrialPhase && (
                      <div className="absolute bottom-3 right-3 bg-[#FAF8F5]/90 backdrop-blur-md text-[#1C1A17] text-[10px] font-bold uppercase px-2 py-0.5 rounded-md border border-[#E7E2D8]">
                        {product.clinicalProfile.clinicalTrialPhase}
                      </div>
                    )}
                  </div>

                  {/* Title & Tagline */}
                  <div className="space-y-2">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-[#8C6D46]">
                      Pharmaceutical Division
                    </span>
                    <h3 className="font-serif text-xl text-[#1C1A17] font-medium leading-snug">
                      {product.name}
                    </h3>
                    <p className="text-xs text-[#7A7265] italic">
                      {product.tagline}
                    </p>
                    <p className="text-xs text-[#5A5348] line-clamp-2 leading-relaxed pt-1">
                      {product.description}
                    </p>
                  </div>

                  {/* Clinical Biomarkers Pill Box */}
                  {product.clinicalProfile?.primaryBiomarkers && (
                    <div className="mt-4 bg-[#F5EFEB] p-3 rounded-xl border border-[#E7E2D8] space-y-1.5">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#8C8375] flex items-center gap-1">
                        <Activity className="w-3 h-3 text-[#8C6D46]" />
                        <span>Targeted Clinical Biomarkers:</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {product.clinicalProfile.primaryBiomarkers.map((bm, i) => (
                          <span key={i} className="bg-[#FAF8F5] text-[#1C1A17] text-[10px] font-medium px-2 py-0.5 rounded-md border border-[#D5CEBF]">
                            {bm}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Pricing & Add to Cart Action */}
                <div className="mt-6 pt-4 border-t border-[#E7E2D8] flex items-center justify-between gap-3">
                  <div>
                    <span className="text-xs text-[#7A7265] block">Starting Price</span>
                    <span className="font-serif text-2xl font-normal text-[#1C1A17]">
                      ${product.basePrice.toFixed(2)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onSelectProduct(product)}
                      className="p-2.5 rounded-xl border border-[#D5CEBF] hover:border-[#1C1A17] text-[#1C1A17] hover:bg-[#FAF8F5] transition-all cursor-pointer"
                      title="Inspect Clinical Monograph"
                    >
                      <Eye className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => {
                        if (product.variants[0]) {
                          onAddToCart(product, product.variants[0], false);
                        }
                      }}
                      className="px-4 py-2.5 rounded-xl bg-[#1C1A17] hover:bg-[#332F2B] text-[#FAF8F5] text-xs font-semibold flex items-center gap-1.5 transition-all shadow-md cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Order Protocol</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Clinical Trials & Pharmacology Pipeline */}
        {activeTab === 'pipeline' && (
          <div className="bg-[#FAF8F5] p-6 sm:p-8 rounded-3xl border border-[#E7E2D8] shadow-sm space-y-6">
            <div className="max-w-3xl">
              <h3 className="font-serif text-2xl text-[#1C1A17]">
                Active Clinical Trials & Drug Discovery Pipeline
              </h3>
              <p className="text-xs sm:text-sm text-[#7A7265] mt-1">
                Conducting double-blind, placebo-controlled clinical trials to validate the cellular efficacy of our bio-ceutical formulations.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-[#D5CEBF] bg-[#F5EFEB] text-[#5A5348] uppercase tracking-wider font-semibold">
                    <th className="py-3 px-4">Compound ID & Target</th>
                    <th className="py-3 px-4">Clinical Indication</th>
                    <th className="py-3 px-4">Trial Phase</th>
                    <th className="py-3 px-4">Principal Investigator</th>
                    <th className="py-3 px-4">Status & Timeline</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E7E2D8]">
                  {PHARMACEUTICAL_EXPANSION_DATA.pipelineTrials.map((trial, i) => (
                    <tr key={i} className="hover:bg-[#F9F6F0] transition-colors">
                      <td className="py-4 px-4 font-semibold text-[#1C1A17]">
                        <div className="flex items-center gap-2">
                          <Dna className="w-4 h-4 text-[#8C6D46]" />
                          <span>{trial.compound}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-[#5A5348]">{trial.indication}</td>
                      <td className="py-4 px-4">
                        <span className="bg-[#EAE5DB] text-[#1C1A17] px-2.5 py-1 rounded-full font-bold text-[10px]">
                          {trial.phase}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-[#7A7265] italic">{trial.leadDoctor}</td>
                      <td className="py-4 px-4">
                        <span className="text-[#2F6B3D] font-semibold block">{trial.status}</span>
                        <span className="text-[10px] text-[#8C8375]">Target: {trial.expectedCompletion}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: Doctor Advisory Board & Research Centers */}
        {activeTab === 'consortium' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#FAF8F5] p-6 sm:p-8 rounded-3xl border border-[#E7E2D8] space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#1C1A17] text-[#FAF8F5] flex items-center justify-center font-serif text-lg font-bold">
                  SV
                </div>
                <div>
                  <h4 className="font-serif text-lg text-[#1C1A17] font-medium">Dr. Sarah Vance, MD, PhD</h4>
                  <span className="text-xs text-[#8C6D46] font-semibold">Chief of Preventative Medicine & Longevity (Geneva / Harvard)</span>
                </div>
              </div>
              <p className="text-xs text-[#5A5348] leading-relaxed">
                "Our vision is to replace reactive medicine with proactive cellular nourishment. By assessing individual lipid subfractions, epigenetic markers, and cellular NAD+ kinetics, we formulate precision protocols tailored to your biological profile."
              </p>
            </div>

            <div className="bg-[#FAF8F5] p-6 sm:p-8 rounded-3xl border border-[#E7E2D8] space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#8C6D46] text-[#FAF8F5] flex items-center justify-center font-serif text-lg font-bold">
                  RM
                </div>
                <div>
                  <h4 className="font-serif text-lg text-[#1C1A17] font-medium">Dr. Rahul Mehta, MD</h4>
                  <span className="text-xs text-[#8C6D46] font-semibold">Director of Ayurvedic Clinical Pharmacology & Endocrinology</span>
                </div>
              </div>
              <p className="text-xs text-[#5A5348] leading-relaxed">
                "Ayurvedic herbs such as Saffron, Ashwagandha, and Curcumin hold profound pharmacological mechanisms. We isolate their bioactive polyphenols and validate them through strict cGMP pharmaceutical standards."
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Telehealth Physician Consultation Banner */}
      <section className="bg-[#FAF8F5] border border-[#D5CEBF] p-8 sm:p-10 rounded-3xl shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#8C6D46]">
            <Calendar className="w-4 h-4" />
            <span>Virtual Medical Concierge</span>
          </div>
          <h3 className="font-serif text-2xl text-[#1C1A17]">
            Schedule Your 1-on-1 Longevity Physician Consultation
          </h3>
          <p className="text-xs sm:text-sm text-[#7A7265] leading-relaxed">
            Review your at-home biomarker lab results or discuss a personalized preventative health protocol with a licensed preventative medicine physician.
          </p>
        </div>

        <button
          onClick={() => setConsultModalOpen(true)}
          className="px-6 py-3.5 rounded-full bg-[#1C1A17] hover:bg-[#332F2B] text-[#FAF8F5] text-xs font-semibold tracking-widest uppercase transition-all shadow-md whitespace-nowrap cursor-pointer"
        >
          Book MD Telehealth Review →
        </button>
      </section>

      {/* Modal for Booking Doctor Consult */}
      {consultModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#FAF8F5] text-[#1C1A17] max-w-lg w-full rounded-3xl p-8 border border-[#E7E2D8] shadow-2xl relative">
            <button
              onClick={() => setConsultModalOpen(false)}
              className="absolute top-5 right-5 text-gray-400 hover:text-gray-900 text-lg cursor-pointer"
            >
              ✕
            </button>

            {consultSuccess ? (
              <div className="text-center py-8 space-y-3">
                <div className="w-12 h-12 rounded-full bg-[#E6F4EA] text-[#137333] flex items-center justify-center mx-auto text-xl font-bold">
                  ✓
                </div>
                <h3 className="font-serif text-2xl text-[#1C1A17]">Consultation Reserved</h3>
                <p className="text-xs text-[#7A7265]">
                  A calendar invite and preparation guide for {selectedDoctor} has been dispatched to your email.
                </p>
              </div>
            ) : (
              <form onSubmit={handleBookConsult} className="space-y-4">
                <div className="space-y-1">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#8C6D46]">
                    Telehealth Intake
                  </span>
                  <h3 className="font-serif text-2xl text-[#1C1A17]">
                    Book Physician Longevity Review
                  </h3>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-[#7A7265]">Select Longevity Specialist</label>
                  <select
                    value={selectedDoctor}
                    onChange={(e) => setSelectedDoctor(e.target.value)}
                    className="w-full bg-white border border-[#D5CEBF] rounded-xl px-3.5 py-2.5 text-xs text-[#1C1A17] focus:outline-none focus:ring-1 focus:ring-[#8C6D46]"
                  >
                    <option value="Dr. Sarah Vance, MD (Longevity Chair)">Dr. Sarah Vance, MD (Harvard/Geneva Longevity Chair)</option>
                    <option value="Dr. Rahul Mehta, MD (Endocrinology & Ayurveda)">Dr. Rahul Mehta, MD (Ayurvedic Pharmacology & Hormones)</option>
                    <option value="Dr. Claire Laurent, MD (Cardiovascular Prevention)">Dr. Claire Laurent, MD (Preventative Cardiology & ApoB)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-[#7A7265]">Your Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Eleanor Vance"
                    className="w-full bg-white border border-[#D5CEBF] rounded-xl px-3.5 py-2.5 text-xs text-[#1C1A17] focus:outline-none focus:ring-1 focus:ring-[#8C6D46]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-[#7A7265]">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="eleanor@maisonhygia.com"
                    className="w-full bg-white border border-[#D5CEBF] rounded-xl px-3.5 py-2.5 text-xs text-[#1C1A17] focus:outline-none focus:ring-1 focus:ring-[#8C6D46]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-[#7A7265]">Primary Focus Area</label>
                  <input
                    type="text"
                    placeholder="e.g. Metabolic Optimization, NAD+ Sirtuins, Deep Sleep Restoration"
                    className="w-full bg-white border border-[#D5CEBF] rounded-xl px-3.5 py-2.5 text-xs text-[#1C1A17] focus:outline-none focus:ring-1 focus:ring-[#8C6D46]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#1C1A17] hover:bg-[#332F2B] text-[#FAF8F5] text-xs font-bold tracking-widest uppercase transition-all shadow-md mt-4 cursor-pointer"
                >
                  Confirm Virtual Telehealth Slot
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
