import React, { useState, useEffect, useRef } from 'react';
import { Product, ProductVariant, ChatMessage } from '../types';
import {
  MessageSquare,
  X,
  Send,
  Sparkles,
  Bot,
  User,
  ShoppingBag,
  RotateCcw,
  CheckCircle2,
  ChevronDown,
  Minimize2,
  Maximize2,
  ExternalLink,
  ShieldCheck,
  Zap,
  ArrowRight,
  Copy,
  Check
} from 'lucide-react';

interface AiChatbotProps {
  products: Product[];
  onSelectProduct?: (product: Product) => void;
  onAddToCart?: (product: Product, variant: ProductVariant, isSubscription: boolean) => void;
  isOpenExternal?: boolean;
  onCloseExternal?: () => void;
}

const INITIAL_PROMPT_SUGGESTIONS = [
  'What protocol is best for stressed, aging skin?',
  'Explain NAD+ Cellular Vitality & Liposomal NMN',
  'How does Uttarakhand supercritical CO₂ extraction work?',
  'Recommend a circadian sleep & phototherapy routine',
  'Check order shipping & delivery times to India / US'
];

export const AiChatbot: React.FC<AiChatbotProps> = ({
  products,
  onSelectProduct,
  onAddToCart,
  isOpenExternal,
  onCloseExternal
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isMinimized, setIsMinimized] = useState<boolean>(false);
  const [inputMessage, setInputMessage] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [unreadCount, setUnreadCount] = useState<number>(0);
  const [addedItemToast, setAddedItemToast] = useState<string | null>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome_msg',
      sender: 'assistant',
      text: `**Welcome to Maison Hygia Concierge & Formulation Ateliers.**\n\nI am your AI Clinical Specialist, grounded in our transatlantic biotechnology and Himalayan ethnobotanical labs across Paris, New York, Pune HQ, Uttarakhand, and Kanpur.\n\nHow may I formulate your personalized wellness protocol today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestedPrompts: INITIAL_PROMPT_SUGGESTIONS,
      suggestedProducts: ['prod_celestial_serum', 'prod_nad_elixir'],
      source: 'gemini'
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Sync with external trigger if provided
  useEffect(() => {
    if (isOpenExternal !== undefined) {
      setIsOpen(isOpenExternal);
      if (isOpenExternal) {
        setUnreadCount(0);
        setIsMinimized(false);
      }
    }
  }, [isOpenExternal]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen && !isMinimized) {
      scrollToBottom();
    }
  }, [messages, isOpen, isMinimized]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputMessage).trim();
    if (!text || isLoading) return;

    const userMessageId = `user_${Date.now()}`;
    const userMsg: ChatMessage = {
      id: userMessageId,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setIsLoading(true);

    try {
      // Format chat history for backend
      const historyPayload = messages.slice(-6).map(m => ({
        role: m.sender === 'user' ? 'user' : 'model',
        parts: [{ text: m.text }]
      }));

      const res = await fetch('/api/v1/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: historyPayload
        })
      });

      const data = await res.json();

      if (data.success && data.reply) {
        const assistantMsg: ChatMessage = {
          id: `asst_${Date.now()}`,
          sender: 'assistant',
          text: data.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          suggestedProducts: data.suggestedProducts || [],
          suggestedPrompts: data.suggestedPrompts || [],
          source: data.source || 'gemini'
        };
        setMessages(prev => [...prev, assistantMsg]);
        if (!isOpen) {
          setUnreadCount(c => c + 1);
        }
      } else {
        throw new Error(data.error?.message || 'Failed to generate response');
      }
    } catch (err) {
      console.warn('AI Chat fallback triggered:', err);
      // Heuristic fallback
      const fallbackMsg: ChatMessage = {
        id: `asst_fb_${Date.now()}`,
        sender: 'assistant',
        text: `### Formulation Directive\n\nFor your inquiry regarding "${text}", our clinical recommendation centers on pairing cellular mitochondrial replenishment (**NAD+ Cellular Vitality Complex**) with high-purity antioxidant barrier defense (**Celestial Cellular Serum**).\n\nAll batches are slow-extracted in Uttarakhand and cold-chain dispatched from our Pune Tech & Commerce Center.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedProducts: ['prod_celestial_serum', 'prod_nad_elixir'],
        source: 'clinical-heuristic'
      };
      setMessages(prev => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  };

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: 'welcome_msg_reset',
        sender: 'assistant',
        text: `**Conversation reset.** How can our clinical team in Paris, New York, and Pune assist your wellness routine today?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedPrompts: INITIAL_PROMPT_SUGGESTIONS,
        suggestedProducts: ['prod_celestial_serum', 'prod_nad_elixir'],
        source: 'gemini'
      }
    ]);
  };

  const handleQuickAdd = (productId: string) => {
    const product = products.find(p => p.id === productId);
    if (product && product.variants.length > 0 && onAddToCart) {
      onAddToCart(product, product.variants[0], false);
      setAddedItemToast(`Added ${product.name} to your bag!`);
      setTimeout(() => setAddedItemToast(null), 3000);
    }
  };

  return (
    <>
      {/* Toast Notification inside Chat */}
      {addedItemToast && (
        <div className="fixed bottom-24 right-6 z-[60] bg-[#1C1A17] text-[#FAF8F5] px-4 py-2.5 rounded-xl shadow-2xl border border-[#C5A880]/40 text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-[#C5A880]" />
          <span>{addedItemToast}</span>
        </div>
      )}

      {/* Floating Chat Trigger Bubble (when closed) */}
      {!isOpen && (
        <div className="fixed bottom-6 right-6 z-40">
          <button
            id="maison-ai-concierge-trigger"
            onClick={() => {
              setIsOpen(true);
              setUnreadCount(0);
              setIsMinimized(false);
            }}
            className="group relative flex items-center gap-3 pl-4 pr-5 py-3.5 rounded-full bg-[#1C1A17] text-[#FAF8F5] shadow-2xl border border-[#C5A880]/50 hover:border-[#C5A880] hover:scale-105 transition-all duration-300 cursor-pointer"
            aria-label="Open AI Concierge Chatbot"
          >
            {/* Pulsing Aura */}
            <span className="absolute -inset-0.5 rounded-full bg-gradient-to-r from-[#C5A880]/30 to-[#8C6D46]/30 blur-sm group-hover:blur-md transition-all -z-10 animate-pulse" />

            <div className="relative w-7 h-7 rounded-full bg-[#C5A880] text-[#1C1A17] flex items-center justify-center font-bold shadow-sm">
              <Sparkles className="w-4 h-4 text-[#1C1A17] animate-spin-slow" />
              {unreadCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-[#A83232] text-[#FAF8F5] text-[9px] font-mono font-bold flex items-center justify-center border-2 border-[#1C1A17]">
                  {unreadCount}
                </span>
              )}
            </div>

            <div className="text-left">
              <p className="text-[11px] font-mono uppercase tracking-wider text-[#C5A880] font-semibold leading-none">
                AI Concierge
              </p>
              <p className="text-xs font-serif tracking-tight text-[#FAF8F5]">
                Ask Formulation Chemist
              </p>
            </div>

            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          </button>
        </div>
      )}

      {/* Chat Window Modal / Dock */}
      {isOpen && (
        <div
          id="maison-ai-chatbot-window"
          className={`fixed right-4 sm:right-6 z-50 transition-all duration-300 flex flex-col bg-[#FAF8F5] text-[#1C1A17] shadow-2xl border border-[#D5CEBF] rounded-2xl overflow-hidden font-sans ${
            isMinimized
              ? 'bottom-6 w-[320px] sm:w-[360px] h-[64px]'
              : 'bottom-4 sm:bottom-6 w-[calc(100vw-32px)] sm:w-[440px] md:w-[480px] h-[580px] max-h-[85vh]'
          }`}
        >
          {/* Header */}
          <div className="bg-[#1C1A17] text-[#FAF8F5] px-4 py-3.5 flex items-center justify-between border-b border-[#3E3A34] shrink-0">
            <div className="flex items-center gap-3">
              <div className="relative w-8 h-8 rounded-full bg-[#C5A880] text-[#1C1A17] flex items-center justify-center font-serif font-bold text-xs shadow-xs">
                <span>H</span>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#1C1A17]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xs font-serif font-semibold tracking-wide text-[#FAF8F5]">
                    Maison Hygia AI Concierge
                  </h3>
                  <span className="px-1.5 py-0.5 rounded-full text-[9px] font-mono uppercase bg-[#C5A880]/20 text-[#C5A880] border border-[#C5A880]/40">
                    Gemini 3.7
                  </span>
                </div>
                <p className="text-[10px] text-[#A89F91] font-mono tracking-tight flex items-center gap-1.5">
                  <span>Paris • New York • Pune HQ</span>
                  <span className="w-1 h-1 rounded-full bg-[#C5A880]" />
                  <span className="text-emerald-400">Live API</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 text-[#A89F91]">
              <button
                onClick={handleResetChat}
                title="Reset Conversation"
                className="p-1.5 hover:text-[#FAF8F5] hover:bg-[#2A2622] rounded-lg transition-colors cursor-pointer"
                aria-label="Reset chat history"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setIsMinimized(!isMinimized)}
                title={isMinimized ? 'Expand Chat' : 'Minimize Chat'}
                className="p-1.5 hover:text-[#FAF8F5] hover:bg-[#2A2622] rounded-lg transition-colors cursor-pointer"
                aria-label={isMinimized ? 'Expand' : 'Minimize'}
              >
                {isMinimized ? <Maximize2 className="w-3.5 h-3.5" /> : <Minimize2 className="w-3.5 h-3.5" />}
              </button>
              <button
                onClick={() => {
                  setIsOpen(false);
                  if (onCloseExternal) onCloseExternal();
                }}
                title="Close Chat"
                className="p-1.5 hover:text-[#FAF8F5] hover:bg-[#2A2622] rounded-lg transition-colors cursor-pointer"
                aria-label="Close Chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Main Chat Body (if not minimized) */}
          {!isMinimized && (
            <>
              {/* Message Thread */}
              <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-gradient-to-b from-[#FAF8F5] to-[#F4EFE6]/60 text-xs">
                {messages.map((msg, index) => {
                  const isUser = msg.sender === 'user';
                  return (
                    <div
                      key={msg.id || index}
                      className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} space-y-1.5`}
                    >
                      {/* Sender label and timestamp */}
                      <div className="flex items-center gap-2 px-1 text-[10px] text-[#7A7265] font-mono">
                        <span>{isUser ? 'You' : 'Maison Hygia Specialist'}</span>
                        <span>•</span>
                        <span>{msg.timestamp}</span>
                        {msg.source && !isUser && (
                          <span className="text-[9px] px-1 rounded bg-[#EAE5DB] text-[#5A5348]">
                            {msg.source}
                          </span>
                        )}
                      </div>

                      {/* Bubble */}
                      <div
                        className={`group relative max-w-[88%] sm:max-w-[85%] rounded-2xl px-4 py-3 shadow-xs leading-relaxed text-left ${
                          isUser
                            ? 'bg-[#1C1A17] text-[#FAF8F5] rounded-tr-xs'
                            : 'bg-[#FFFFFF] text-[#1C1A17] border border-[#E2DDD3] rounded-tl-xs shadow-sm'
                        }`}
                      >
                        {/* Copy button on hover */}
                        {!isUser && (
                          <button
                            onClick={() => handleCopy(msg.text, index)}
                            className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 p-1 text-[#7A7265] hover:text-[#1C1A17] bg-[#FAF8F5] rounded border border-[#D5CEBF] transition-all cursor-pointer"
                            title="Copy message"
                            aria-label="Copy message"
                          >
                            {copiedIndex === index ? (
                              <Check className="w-3 h-3 text-emerald-600" />
                            ) : (
                              <Copy className="w-3 h-3" />
                            )}
                          </button>
                        )}

                        {/* Text Content (Simple Markdown formatted) */}
                        <div className="space-y-2 prose prose-xs prose-neutral max-w-none">
                          {msg.text.split('\n\n').map((para, pIdx) => {
                            if (para.startsWith('### ')) {
                              return (
                                <h4 key={pIdx} className="font-serif font-bold text-sm text-[#8C6D46] mt-2 mb-1">
                                  {para.replace('### ', '')}
                                </h4>
                              );
                            }
                            if (para.startsWith('* ') || para.startsWith('- ') || para.startsWith('1. ')) {
                              const lines = para.split('\n');
                              return (
                                <ul key={pIdx} className="list-disc pl-4 space-y-1 my-1">
                                  {lines.map((l, lIdx) => (
                                    <li key={lIdx}>
                                      {renderFormattedText(l.replace(/^(\* |- |\d+\. )/, ''))}
                                    </li>
                                  ))}
                                </ul>
                              );
                            }
                            return <p key={pIdx}>{renderFormattedText(para)}</p>;
                          })}
                        </div>

                        {/* Suggested Products attached to message */}
                        {msg.suggestedProducts && msg.suggestedProducts.length > 0 && (
                          <div className="mt-3 pt-2.5 border-t border-[#EDE8DE] space-y-2">
                            <p className="text-[10px] font-mono uppercase tracking-wider text-[#8C6D46] font-semibold flex items-center gap-1">
                              <Sparkles className="w-3 h-3 text-[#C5A880]" />
                              <span>Formulation Directives</span>
                            </p>
                            <div className="grid grid-cols-1 gap-2">
                              {msg.suggestedProducts.map(prodId => {
                                const prod = products.find(p => p.id === prodId);
                                if (!prod) return null;
                                return (
                                  <div
                                    key={prod.id}
                                    className="flex items-center justify-between gap-2 p-2 rounded-xl bg-[#FAF8F5] border border-[#E2DDD3] hover:border-[#C5A880] transition-all"
                                  >
                                    <div className="flex items-center gap-2.5 min-w-0">
                                      <img
                                        src={prod.images[0]}
                                        alt={prod.name}
                                        className="w-10 h-10 object-cover rounded-lg border border-[#D5CEBF] shrink-0"
                                        referrerPolicy="no-referrer"
                                      />
                                      <div className="min-w-0 text-left">
                                        <p className="text-xs font-serif font-semibold truncate text-[#1C1A17]">
                                          {prod.name}
                                        </p>
                                        <p className="text-[10px] text-[#7A7265] font-mono">
                                          ${prod.basePrice.toFixed(2)} USD • {prod.category.replace('_', ' ')}
                                        </p>
                                      </div>
                                    </div>

                                    <div className="flex items-center gap-1 shrink-0">
                                      {onSelectProduct && (
                                        <button
                                          onClick={() => onSelectProduct(prod)}
                                          className="p-1.5 rounded-lg bg-[#EAE5DB] hover:bg-[#DFD9CE] text-[#1C1A17] text-[10px] transition-colors cursor-pointer"
                                          title="View Details"
                                        >
                                          <ExternalLink className="w-3 h-3" />
                                        </button>
                                      )}
                                      {onAddToCart && (
                                        <button
                                          onClick={() => handleQuickAdd(prod.id)}
                                          className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#1C1A17] hover:bg-[#332F2B] text-[#FAF8F5] text-[10px] font-mono font-medium transition-colors cursor-pointer shadow-2xs"
                                        >
                                          <ShoppingBag className="w-3 h-3 text-[#C5A880]" />
                                          <span>Add</span>
                                        </button>
                                      )}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}

                        {/* Suggested Follow-up Prompts */}
                        {msg.suggestedPrompts && msg.suggestedPrompts.length > 0 && index === messages.length - 1 && (
                          <div className="mt-3 pt-2.5 border-t border-[#EDE8DE] flex flex-wrap gap-1.5">
                            {msg.suggestedPrompts.map((prompt, pIdx) => (
                              <button
                                key={pIdx}
                                onClick={() => handleSendMessage(prompt)}
                                className="text-[10px] text-left px-2.5 py-1 rounded-full bg-[#FAF8F5] hover:bg-[#1C1A17] text-[#5A5348] hover:text-[#FAF8F5] border border-[#D5CEBF] transition-all cursor-pointer flex items-center gap-1"
                              >
                                <span>{prompt}</span>
                                <ArrowRight className="w-2.5 h-2.5 opacity-60" />
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}

                {/* Loading indicator */}
                {isLoading && (
                  <div className="flex items-start gap-2">
                    <div className="w-6 h-6 rounded-full bg-[#C5A880] text-[#1C1A17] flex items-center justify-center font-bold text-[10px]">
                      H
                    </div>
                    <div className="bg-[#FFFFFF] border border-[#E2DDD3] rounded-2xl rounded-tl-xs px-4 py-3 shadow-xs flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-[#C5A880] animate-bounce" />
                      <div className="w-2 h-2 rounded-full bg-[#C5A880] animate-bounce [animation-delay:0.2s]" />
                      <div className="w-2 h-2 rounded-full bg-[#C5A880] animate-bounce [animation-delay:0.4s]" />
                      <span className="text-[11px] text-[#7A7265] font-mono ml-1">
                        Formulating clinical response...
                      </span>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Suggested Quick Prompt Bar (if top of chat or empty input) */}
              <div className="px-3 py-1.5 bg-[#FAF8F5] border-t border-[#EAE5DB] flex items-center gap-1.5 overflow-x-auto scrollbar-none text-[10px]">
                <span className="text-[#8C6D46] font-mono uppercase text-[9px] font-semibold shrink-0">
                  Quick:
                </span>
                <button
                  onClick={() => handleSendMessage('What is the best NMN & Resveratrol routine?')}
                  className="px-2 py-0.5 rounded-full bg-[#EFEAE1] hover:bg-[#1C1A17] hover:text-[#FAF8F5] text-[#5A5348] whitespace-nowrap transition-colors cursor-pointer shrink-0"
                >
                  NMN Routine
                </button>
                <button
                  onClick={() => handleSendMessage('Tell me about Uttarakhand botanical extraction')}
                  className="px-2 py-0.5 rounded-full bg-[#EFEAE1] hover:bg-[#1C1A17] hover:text-[#FAF8F5] text-[#5A5348] whitespace-nowrap transition-colors cursor-pointer shrink-0"
                >
                  Uttarakhand Lab
                </button>
                <button
                  onClick={() => handleSendMessage('How does Pune Tech HQ route global orders?')}
                  className="px-2 py-0.5 rounded-full bg-[#EFEAE1] hover:bg-[#1C1A17] hover:text-[#FAF8F5] text-[#5A5348] whitespace-nowrap transition-colors cursor-pointer shrink-0"
                >
                  Pune HQ
                </button>
                <button
                  onClick={() => handleSendMessage('What is the clinical trial status of your peptides?')}
                  className="px-2 py-0.5 rounded-full bg-[#EFEAE1] hover:bg-[#1C1A17] hover:text-[#FAF8F5] text-[#5A5348] whitespace-nowrap transition-colors cursor-pointer shrink-0"
                >
                  Clinical Trials
                </button>
              </div>

              {/* Input Bar */}
              <div className="p-3 bg-[#FFFFFF] border-t border-[#E2DDD3] shrink-0">
                <form
                  onSubmit={e => {
                    e.preventDefault();
                    handleSendMessage();
                  }}
                  className="flex items-center gap-2"
                >
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputMessage}
                    onChange={e => setInputMessage(e.target.value)}
                    placeholder="Ask about formulas, ingredients, hubs, orders..."
                    className="flex-1 bg-[#FAF8F5] border border-[#D5CEBF] focus:border-[#1C1A17] focus:ring-1 focus:ring-[#1C1A17] rounded-xl px-3.5 py-2.5 text-xs text-[#1C1A17] placeholder:text-[#9A9182] outline-hidden transition-all"
                    disabled={isLoading}
                  />

                  <button
                    type="submit"
                    disabled={!inputMessage.trim() || isLoading}
                    className="px-3.5 py-2.5 rounded-xl bg-[#1C1A17] hover:bg-[#332F2B] disabled:opacity-40 disabled:hover:bg-[#1C1A17] text-[#FAF8F5] transition-all cursor-pointer flex items-center justify-center shrink-0 shadow-xs"
                    aria-label="Send Message"
                  >
                    <Send className="w-4 h-4 text-[#C5A880]" />
                  </button>
                </form>
                <div className="flex items-center justify-between mt-2 px-1 text-[10px] text-[#8C8375] font-mono">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-emerald-600" />
                    cGMP Verified • Server-Side Security
                  </span>
                  <span>Press Enter ↵</span>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
};

// Helper function to render bold/italic text nicely without markdown parser errors
function renderFormattedText(text: string) {
  // Split by bold **text**
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-[#1C1A17]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}
