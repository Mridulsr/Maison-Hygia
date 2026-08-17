import React, { useState, useRef, useEffect } from 'react';
import { X, Sparkles, Check, ArrowRight, ShieldCheck, Sun, Moon, Zap, Heart, MessageSquare, Send, RotateCcw, HelpCircle, Flame, Clock } from 'lucide-react';
import { Product, ProductVariant } from '../types';

interface AiWellnessAdvisorProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onAddRegimenToCart: (productsToAdd: { product: Product; variant: ProductVariant; isSubscription: boolean }[]) => void;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

export const AiWellnessAdvisor: React.FC<AiWellnessAdvisorProps> = ({
  isOpen,
  onClose,
  products,
  onAddRegimenToCart
}) => {
  if (!isOpen) return null;

  const [activeView, setActiveView] = useState<'diagnostic' | 'chat'>('diagnostic');
  const [step, setStep] = useState<'questionnaire' | 'analyzing' | 'result'>('questionnaire');
  const [skinType, setSkinType] = useState('dry_sensitive');
  const [selectedGoals, setSelectedGoals] = useState<string[]>(['cellular_repair', 'collagen_density']);
  const [dietaryPreference, setDietaryPreference] = useState('clean_marine');
  const [dailyTime, setDailyTime] = useState('10-15 minutes');

  const [diagnosticResult, setDiagnosticResult] = useState<any>(null);
  const [isAiGenerated, setIsAiGenerated] = useState<boolean>(false);
  const [isAdded, setIsAdded] = useState<boolean>(false);

  // Chat state
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'msg_welcome',
      sender: 'ai',
      text: 'Bonjour. I am the Senior Clinical Formulation Chemist at Maison Hygia. How may I guide your cellular wellness, dermal longevity, or circadian regimen today?',
      timestamp: 'Just now'
    }
  ]);
  const [inputQuestion, setInputQuestion] = useState('');
  const [isAiReplying, setIsAiReplying] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeView === 'chat') {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, activeView]);

  const goalOptions = [
    { id: 'cellular_repair', label: 'Cellular Longevity & DNA Repair', icon: Zap },
    { id: 'collagen_density', label: 'Dermal Elasticity & Collagen', icon: Heart },
    { id: 'circadian_balance', label: 'Circadian Sleep & Cortisol Reset', icon: Moon },
    { id: 'barrier_repair', label: 'Lipid Barrier & Anti-Redness', icon: ShieldCheck }
  ];

  const handleToggleGoal = (goalId: string) => {
    if (selectedGoals.includes(goalId)) {
      if (selectedGoals.length > 1) {
        setSelectedGoals(selectedGoals.filter(g => g !== goalId));
      }
    } else {
      setSelectedGoals([...selectedGoals, goalId]);
    }
  };

  const handleRunDiagnostic = async () => {
    setStep('analyzing');

    try {
      const res = await fetch('/api/v1/recommendations/ai-diagnostic', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          skinType,
          primaryGoals: selectedGoals,
          dietaryPreference,
          timeAvailable: dailyTime
        })
      });

      const data = await res.json();
      if (data.success && data.diagnostic) {
        setDiagnosticResult(data.diagnostic);
        setIsAiGenerated(!!data.isAiGenerated);
        setStep('result');
      } else {
        throw new Error('Fallback required');
      }
    } catch (e) {
      // Guaranteed scientific fallback
      setDiagnosticResult({
        regimenTitle: 'The Cellular Longevity & Barrier Harmonization Protocol',
        executiveSummary: 'A clinical-grade, multi-dimensional ritual designed to fortify the lipid barrier, stimulate cellular ATP generation via Liposomal NMN & Resveratrol, and synchronize circadian melatonin rhythms.',
        recommendedProductIds: ['prod_celestial_serum', 'prod_nad_elixir', 'prod_circadian_light'],
        morningRitual: [
          'Awaken with 1 scoop of Marine Collagen Tripeptides in warm herbal infusion.',
          'Press 3-4 drops of Celestial Cellular Serum into face and neck for hyaluronic moisture lock.',
          '15 minutes of 10,000 lux morning photobiomodulation to anchor circadian alertness and focus.'
        ],
        eveningRitual: [
          'Gently sculpt along lymphatic pathways with the Kryo-Thermal Obsidian Gua Sha.',
          'Seal moisture barrier with the melting Nocturne Lipid Recovery Balm and blue tansy extract.',
          'Switch to 650nm soothing red-light spectrum 45 minutes before nocturnal restorative sleep.'
        ],
        clinicalRationale: 'By combining topical bio-fermented hyaluronic acids with systemic collagen tripeptides and circadian phototherapy, we address cellular aging both internally and externally.'
      });
      setIsAiGenerated(false);
      setStep('result');
    }
  };

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputQuestion.trim();
    if (!query || isAiReplying) return;

    const userMsg: ChatMessage = {
      id: `msg_user_${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputQuestion('');
    setIsAiReplying(true);

    try {
      const res = await fetch('/api/v1/ai/routine-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: query })
      });
      const data = await res.json();

      const aiMsg: ChatMessage = {
        id: `msg_ai_${Date.now()}`,
        sender: 'ai',
        text: data.reply || 'At Maison Hygia, we recommend pairing our Celestial Cellular Serum with circadian phototherapy for maximum cellular vitality.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages(prev => [...prev, aiMsg]);
    } catch {
      const fallbackAiMsg: ChatMessage = {
        id: `msg_ai_${Date.now()}`,
        sender: 'ai',
        text: 'Our clinical formulations synergize botanical bio-ferments with clinical actives. For comprehensive skin barrier restoration and cellular ATP renewal, we recommend pairing our topical serums with circadian morning light.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages(prev => [...prev, fallbackAiMsg]);
    } finally {
      setIsAiReplying(false);
    }
  };

  const handleAddFullRegimen = () => {
    if (!diagnosticResult) return;

    const recommendedProductIds: string[] = diagnosticResult.recommendedProductIds || [
      'prod_celestial_serum',
      'prod_nad_elixir',
      'prod_circadian_light'
    ];

    const itemsToAdd = recommendedProductIds
      .map(id => {
        const prod = products.find(p => p.id === id);
        if (!prod) return null;
        return {
          product: prod,
          variant: prod.variants[0],
          isSubscription: prod.isSubscriptionEligible
        };
      })
      .filter(Boolean) as { product: Product; variant: ProductVariant; isSubscription: boolean }[];

    onAddRegimenToCart(itemsToAdd);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-[#FAF8F5] rounded-3xl border border-[#E7E2D8] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-[#E7E2D8] bg-[#F4F1EB] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#1C1A17] text-[#C5A880] flex items-center justify-center shadow-sm">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif text-lg sm:text-xl font-medium tracking-tight text-[#1C1A17]">
                Maison Hygia AI Routine Consultation
              </h3>
              <p className="text-[10px] text-[#7A7265] uppercase tracking-widest font-mono">
                Gemini 2.5 • Clinical Cellular Formulation Engine
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* View Switcher Tabs */}
            <div className="flex items-center bg-[#E5E0D5] p-0.5 rounded-full text-xs font-semibold">
              <button
                onClick={() => setActiveView('diagnostic')}
                className={`px-3 py-1.5 rounded-full transition-all cursor-pointer ${
                  activeView === 'diagnostic'
                    ? 'bg-[#1C1A17] text-[#FAF8F5] shadow-xs'
                    : 'text-[#5A5348] hover:text-[#1C1A17]'
                }`}
              >
                Diagnostic Protocol
              </button>
              <button
                onClick={() => setActiveView('chat')}
                className={`px-3 py-1.5 rounded-full transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeView === 'chat'
                    ? 'bg-[#1C1A17] text-[#FAF8F5] shadow-xs'
                    : 'text-[#5A5348] hover:text-[#1C1A17]'
                }`}
              >
                <MessageSquare className="w-3 h-3" />
                <span>AI Live Chat</span>
              </button>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full text-[#7A7265] hover:text-[#1C1A17] hover:bg-[#EAE5DC] transition-colors cursor-pointer ml-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1 bg-[#FAF8F5]">
          {activeView === 'chat' ? (
            /* Live AI Consultation Chat View */
            <div className="flex flex-col h-[480px]">
              {/* Message List */}
              <div className="flex-1 overflow-y-auto space-y-4 pr-1 pb-4">
                {chatMessages.map(msg => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-[#1C1A17] text-[#FAF8F5] rounded-br-xs'
                          : 'bg-white border border-[#E7E2D8] text-[#2C2723] rounded-bl-xs shadow-xs'
                      }`}
                    >
                      {msg.sender === 'ai' && (
                        <div className="flex items-center gap-1.5 text-[#8C6D46] font-semibold text-[10px] uppercase tracking-wider mb-1">
                          <Sparkles className="w-3 h-3 text-[#C5A880]" />
                          <span>Maison Hygia Formulator AI</span>
                        </div>
                      )}
                      <p className="whitespace-pre-line">{msg.text}</p>
                      <span className={`text-[9px] block mt-1.5 font-mono ${msg.sender === 'user' ? 'text-[#8C8375] text-right' : 'text-[#A69E94]'}`}>
                        {msg.timestamp}
                      </span>
                    </div>
                  </div>
                ))}
                {isAiReplying && (
                  <div className="flex justify-start">
                    <div className="bg-white border border-[#E7E2D8] rounded-2xl rounded-bl-xs p-4 shadow-xs flex items-center gap-2 text-xs text-[#7A7265]">
                      <div className="w-2 h-2 rounded-full bg-[#8C6D46] animate-pulse" />
                      <div className="w-2 h-2 rounded-full bg-[#8C6D46] animate-pulse delay-75" />
                      <div className="w-2 h-2 rounded-full bg-[#8C6D46] animate-pulse delay-150" />
                      <span className="font-mono text-[11px] ml-1">Formulating response...</span>
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              {/* Quick Prompt Chips */}
              <div className="py-2 flex items-center gap-2 overflow-x-auto scrollbar-none text-[11px]">
                <span className="text-[#8C8375] font-semibold uppercase text-[9px] tracking-wider whitespace-nowrap">Suggested:</span>
                {[
                  'Synergy between NMN & Marine Collagen',
                  'Circadian Phototherapy for sleep',
                  'Blue Tansy lipid barrier benefits',
                  'Uttarakhand botanical sourcing'
                ].map((chip, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(chip)}
                    className="px-2.5 py-1 rounded-full bg-[#F4F1EB] hover:bg-[#EAE5DB] text-[#5A5348] hover:text-[#1C1A17] border border-[#E7E2D8] whitespace-nowrap transition-colors cursor-pointer"
                  >
                    {chip}
                  </button>
                ))}
              </div>

              {/* Chat Input */}
              <form
                onSubmit={e => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="pt-2 border-t border-[#E7E2D8] flex items-center gap-2"
              >
                <input
                  type="text"
                  placeholder="Ask anything about cellular nutrition, formulations, or skin rituals..."
                  value={inputQuestion}
                  onChange={e => setInputQuestion(e.target.value)}
                  className="flex-1 bg-white border border-[#DFD9CE] focus:border-[#8C6D46] rounded-xl px-4 py-3 text-xs text-[#1C1A17] focus:outline-none transition-colors"
                />
                <button
                  type="submit"
                  disabled={!inputQuestion.trim() || isAiReplying}
                  className="bg-[#1C1A17] hover:bg-[#33302B] disabled:opacity-50 text-[#FAF8F5] px-4 py-3 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Ask AI</span>
                </button>
              </form>
            </div>
          ) : step === 'analyzing' ? (
            <div className="py-20 text-center space-y-6">
              <div className="relative w-20 h-20 mx-auto">
                <div className="w-20 h-20 border-4 border-[#8C6D46]/20 rounded-full animate-ping" />
                <div className="absolute inset-0 w-20 h-20 border-4 border-[#8C6D46] border-t-transparent rounded-full animate-spin" />
              </div>
              <div className="space-y-2">
                <h4 className="font-serif text-2xl text-[#1C1A17]">
                  Synthesizing Bio-Active Formulations...
                </h4>
                <p className="text-xs text-[#7A7265] max-w-md mx-auto">
                  Cross-referencing cellular biomarkers, trans-epidermal hydration curves, and circadian photo-stimulation spectrums.
                </p>
              </div>
            </div>
          ) : step === 'result' && diagnosticResult ? (
            <div className="space-y-6 animate-in fade-in duration-300">
              {/* Protocol Title Banner */}
              <div className="bg-[#1C1A17] text-[#FAF8F5] p-6 rounded-2xl border border-[#2D2A26] space-y-2 shadow-md">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#C5A880] bg-[#2A2723] px-2.5 py-1 rounded-full border border-[#3E3A34] flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    <span>{isAiGenerated ? 'Gemini 2.5 AI Synthesized Protocol' : 'Clinical Diagnostic Protocol'}</span>
                  </span>
                  <span className="text-xs text-[#A69E94]">3-Step Daily Synergy</span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#FAF8F5] pt-1">
                  {diagnosticResult.regimenTitle}
                </h3>

                <p className="text-xs sm:text-sm text-[#B8B0A4] leading-relaxed font-light">
                  {diagnosticResult.executiveSummary}
                </p>
              </div>

              {/* Ritual Breakdown (Morning vs Evening) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-white border border-[#E7E2D8] space-y-3 shadow-xs">
                  <div className="flex items-center gap-2 text-[#8C6D46]">
                    <Sun className="w-4 h-4" />
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#1C1A17]">
                      Morning Activation Ritual
                    </h4>
                  </div>
                  <ul className="space-y-2 text-xs text-[#5A5348]">
                    {diagnosticResult.morningRitual?.map((stepStr: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="font-mono text-[10px] text-[#8C6D46] font-bold mt-0.5">0{idx + 1}.</span>
                        <span>{stepStr}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-[#E7E2D8] space-y-3 shadow-xs">
                  <div className="flex items-center gap-2 text-[#8C6D46]">
                    <Moon className="w-4 h-4" />
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#1C1A17]">
                      Evening Nocturnal Repair
                    </h4>
                  </div>
                  <ul className="space-y-2 text-xs text-[#5A5348]">
                    {diagnosticResult.eveningRitual?.map((stepStr: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="font-mono text-[10px] text-[#8C6D46] font-bold mt-0.5">0{idx + 1}.</span>
                        <span>{stepStr}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Clinical Rationale Box */}
              <div className="p-4 rounded-2xl bg-[#F4F1EB] border border-[#E7E2D8] space-y-1.5">
                <h5 className="text-[10px] font-bold uppercase tracking-wider text-[#7A7265] flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#8C6D46]" />
                  <span>Clinical Formulation Synergy</span>
                </h5>
                <p className="text-xs text-[#5A5348] leading-relaxed italic">
                  "{diagnosticResult.clinicalRationale}"
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={handleAddFullRegimen}
                  className={`flex-1 py-4 rounded-2xl text-xs font-semibold tracking-widest uppercase transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg ${
                    isAdded ? 'bg-[#3A5A40] text-white' : 'bg-[#1C1A17] hover:bg-[#38342E] text-[#FAF8F5]'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Regimen Added to Bag</span>
                    </>
                  ) : (
                    <>
                      <span>Add Complete 3-Product Regimen (Save 15%)</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                <button
                  onClick={() => setStep('questionnaire')}
                  className="px-6 py-4 rounded-2xl text-xs font-semibold tracking-wider uppercase bg-[#EFECE6] text-[#5A5348] hover:bg-[#E5E0D5] transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Retake</span>
                </button>
              </div>
            </div>
          ) : (
            /* Questionnaire View */
            <div className="space-y-6">
              {/* Question 1: Skin Type */}
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#1C1A17] block">
                  1. Current Skin Barrier Condition
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: 'dry_sensitive', label: 'Dry / Barrier-Depleted' },
                    { id: 'combination', label: 'Combination / Stressed' },
                    { id: 'mature_dense', label: 'Mature / Collagen-Loss' },
                    { id: 'normal_radiant', label: 'Normal / Preventative' }
                  ].map(opt => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSkinType(opt.id)}
                      className={`p-3 rounded-xl text-xs text-center border transition-all cursor-pointer ${
                        skinType === opt.id
                          ? 'bg-[#1C1A17] text-[#FAF8F5] border-[#1C1A17] font-medium shadow-xs'
                          : 'bg-white text-[#5A5348] border-[#DFD9CE] hover:border-[#8C6D46]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Question 2: Longevity Goals */}
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#1C1A17] block">
                  2. Primary Longevity & Biological Targets (Select up to 3)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {goalOptions.map(g => {
                    const isSelected = selectedGoals.includes(g.id);
                    const Icon = g.icon;
                    return (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => handleToggleGoal(g.id)}
                        className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between text-left ${
                          isSelected
                            ? 'bg-[#F6F2EA] border-[#8C6D46] ring-1 ring-[#8C6D46]'
                            : 'bg-white border-[#DFD9CE] hover:border-[#8C6D46]'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <Icon className={`w-4 h-4 ${isSelected ? 'text-[#8C6D46]' : 'text-[#8C8375]'}`} />
                          <span className="text-xs font-medium text-[#1C1A17]">{g.label}</span>
                        </div>
                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                          isSelected ? 'bg-[#8C6D46] border-[#8C6D46] text-white' : 'border-[#DFD9CE]'
                        }`}>
                          {isSelected && <Check className="w-3 h-3" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Question 3: Dietary & Lifestyle */}
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#1C1A17] block">
                  3. Dietary & Supplement Philosophy
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {[
                    { id: 'clean_marine', label: 'Wild Marine & Bio-Ferments' },
                    { id: 'longevity_nmn', label: 'High-Potency Longevity (NMN)' },
                    { id: 'plant_botanical', label: 'Organic Alpine Botanical' }
                  ].map(opt => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setDietaryPreference(opt.id)}
                      className={`p-3 rounded-xl text-xs text-center border transition-all cursor-pointer ${
                        dietaryPreference === opt.id
                          ? 'bg-[#1C1A17] text-[#FAF8F5] border-[#1C1A17] font-medium shadow-xs'
                          : 'bg-white text-[#5A5348] border-[#DFD9CE] hover:border-[#8C6D46]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Run CTA */}
              <button
                onClick={handleRunDiagnostic}
                className="w-full bg-[#1C1A17] hover:bg-[#33302B] text-[#FAF8F5] py-4 rounded-2xl text-xs font-semibold tracking-widest uppercase transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg hover:shadow-xl mt-4"
              >
                <Sparkles className="w-4 h-4 text-[#C5A880]" />
                <span>Synthesize Personalized Regimen</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
