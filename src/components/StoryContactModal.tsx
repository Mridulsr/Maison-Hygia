import React, { useState } from 'react';
import { X, Sparkles, Heart, Mail, MapPin, Phone, Send, Check } from 'lucide-react';

interface StoryContactModalProps {
  isOpen: boolean;
  initialTab?: 'story' | 'contact';
  onClose: () => void;
}

export const StoryContactModal: React.FC<StoryContactModalProps> = ({
  isOpen,
  initialTab = 'story',
  onClose
}) => {
  const [tab, setTab] = useState<'story' | 'contact'>(initialTab);
  const [contactSent, setContactSent] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '', subject: 'Concierge Inquiry' });

  if (!isOpen) return null;

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSent(true);
    setTimeout(() => {
      setContactSent(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C1A17]/75 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-3xl max-h-[90vh] bg-[#FAF8F5] rounded-3xl border border-[#E7E2D8] shadow-2xl overflow-hidden text-[#1C1A17] flex flex-col">
        {/* Top Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#E7E2D8] bg-[#FAF8F5]">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setTab('story')}
              className={`text-sm font-serif tracking-wider uppercase pb-1 transition-all cursor-pointer ${
                tab === 'story'
                  ? 'border-b-2 border-[#1C1A17] text-[#1C1A17] font-semibold'
                  : 'text-[#8C8375] hover:text-[#1C1A17]'
              }`}
            >
              The Maison Story
            </button>
            <button
              onClick={() => setTab('contact')}
              className={`text-sm font-serif tracking-wider uppercase pb-1 transition-all cursor-pointer ${
                tab === 'contact'
                  ? 'border-b-2 border-[#1C1A17] text-[#1C1A17] font-semibold'
                  : 'text-[#8C8375] hover:text-[#1C1A17]'
              }`}
            >
              Concierge & Contact
            </button>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-[#EFECE6] hover:bg-[#E2DDD3] text-[#5A5348] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-8">
          {tab === 'story' ? (
            <div className="space-y-8">
              <div className="text-center max-w-2xl mx-auto space-y-3">
                <span className="text-[11px] font-medium tracking-[0.3em] text-[#8C6D46] uppercase block">
                  Rooted in Nature • Crafted for Modern Living
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1A17] font-light leading-snug">
                  Rituals That Nourish You.
                </h2>
                <p className="text-sm text-[#7A7265] leading-relaxed font-light">
                  Beauty for your skin. Nourishment for your body. Every day, in every thoughtful choice.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
                <img
                  src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80"
                  alt="Maison Hygia botanical formulation on warm stone"
                  className="rounded-2xl w-full h-64 object-cover border border-[#E7E2D8]"
                />
                <div className="space-y-4 text-xs sm:text-sm text-[#5A5348] leading-relaxed font-light">
                  <p>
                    At Maison Hygia, beauty doesn't begin with skincare alone. It begins with the rituals you choose every day—from what you nourish your body with to how you care for your skin.
                  </p>
                  <p>
                    We believe wellness is most powerful when every moment becomes intentional. That is why our Founder Collection unites two worlds: slow-crafted botanical cleansers and heritage-inspired ritual snacks.
                  </p>
                </div>
              </div>

              <div className="border-t border-[#E7E2D8] pt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                <div className="p-4 rounded-2xl bg-[#F4EFEA] border border-[#E8E2D7]">
                  <Sparkles className="w-5 h-5 text-[#8C6D46] mx-auto mb-2" />
                  <h4 className="font-serif text-sm font-medium text-[#1C1A17]">Clean Ingredients</h4>
                  <p className="text-[11px] text-[#7A7265] mt-1">Zero sulfates, parabens, or artificial fillers.</p>
                </div>
                <div className="p-4 rounded-2xl bg-[#F4EFEA] border border-[#E8E2D7]">
                  <Heart className="w-5 h-5 text-[#8C6D46] mx-auto mb-2" />
                  <h4 className="font-serif text-sm font-medium text-[#1C1A17]">Cruelty-Free</h4>
                  <p className="text-[11px] text-[#7A7265] mt-1">Ethically sourced, 100% cruelty-free formulation.</p>
                </div>
                <div className="p-4 rounded-2xl bg-[#F4EFEA] border border-[#E8E2D7]">
                  <Sparkles className="w-5 h-5 text-[#8C6D46] mx-auto mb-2" />
                  <h4 className="font-serif text-sm font-medium text-[#1C1A17]">Two Worlds, One Ritual</h4>
                  <p className="text-[11px] text-[#7A7265] mt-1">Holistic synergy for skin and body.</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="text-center max-w-xl mx-auto space-y-2">
                <h2 className="font-serif text-3xl text-[#1C1A17] font-light">
                  Maison Hygia Concierge
                </h2>
                <p className="text-xs text-[#7A7265]">
                  Our private client advisors are at your service for bespoke routine consultations, corporate gifting, or order inquiries.
                </p>
              </div>

              {contactSent ? (
                <div className="text-center py-12 space-y-3 bg-[#F4EFEA] rounded-2xl p-6 border border-[#E8E2D7]">
                  <div className="w-12 h-12 rounded-full bg-[#E8F3EB] text-[#2F6B3D] flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-xl text-[#1C1A17]">Message Received</h3>
                  <p className="text-xs text-[#7A7265]">
                    A Maison Hygia Concierge will respond to your inquiry within 4 business hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[11px] font-medium tracking-widest uppercase text-[#7A7265]">Your Name</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Eleanor Vance"
                        className="w-full bg-[#FFFFFF] border border-[#DFD9CE] rounded-xl px-4 py-2.5 text-xs text-[#1C1A17] focus:outline-none focus:ring-1 focus:ring-[#8C6D46]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] font-medium tracking-widest uppercase text-[#7A7265]">Email Address</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                        placeholder="eleanor@vance.com"
                        className="w-full bg-[#FFFFFF] border border-[#DFD9CE] rounded-xl px-4 py-2.5 text-xs text-[#1C1A17] focus:outline-none focus:ring-1 focus:ring-[#8C6D46]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-medium tracking-widest uppercase text-[#7A7265]">Subject</label>
                    <select
                      value={formData.subject}
                      onChange={e => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full bg-[#FFFFFF] border border-[#DFD9CE] rounded-xl px-4 py-2.5 text-xs text-[#1C1A17] focus:outline-none focus:ring-1 focus:ring-[#8C6D46]"
                    >
                      <option>Personal Routine Consultation</option>
                      <option>Order & Shipment Tracking</option>
                      <option>Corporate & VIP Gifting</option>
                      <option>Press & Editorial Inquiries</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-medium tracking-widest uppercase text-[#7A7265]">Message</label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                      placeholder="How may our concierge assist your daily ritual?"
                      className="w-full bg-[#FFFFFF] border border-[#DFD9CE] rounded-xl p-4 text-xs text-[#1C1A17] focus:outline-none focus:ring-1 focus:ring-[#8C6D46]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#1C1A17] hover:bg-[#332F2B] text-[#FAF8F5] py-3 rounded-xl text-xs font-semibold tracking-widest uppercase transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send to Concierge</span>
                  </button>
                </form>
              )}

              {/* Maison Ateliers & Global Operational Hubs */}
              <div className="border-t border-[#E7E2D8] pt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-[#7A7265]">
                <div>
                  <div className="font-serif font-medium text-[#1C1A17] flex items-center gap-1.5 mb-1">
                    <MapPin className="w-3.5 h-3.5 text-[#8C6D46]" />
                    <span>Paris Atelier</span>
                  </div>
                  <p className="text-[11px]">18 Place Vendôme, 75001 Paris, France</p>
                </div>
                <div>
                  <div className="font-serif font-medium text-[#1C1A17] flex items-center gap-1.5 mb-1">
                    <MapPin className="w-3.5 h-3.5 text-[#8C6D46]" />
                    <span>New York Flagship</span>
                  </div>
                  <p className="text-[11px]">740 Madison Avenue, New York, NY 10065</p>
                </div>
                <div>
                  <div className="font-serif font-medium text-[#1C1A17] flex items-center gap-1.5 mb-1">
                    <MapPin className="w-3.5 h-3.5 text-[#34D399]" />
                    <span>Pune HQ <span className="text-[9px] bg-[#E8F3EB] text-[#2F6B3D] font-bold px-1.5 py-0.5 rounded-full uppercase">Operational</span></span>
                  </div>
                  <p className="text-[11px]">Cyber City Tech Park, Baner, Pune, MH 411045, India</p>
                </div>
                <div>
                  <div className="font-serif font-medium text-[#1C1A17] flex items-center gap-1.5 mb-1">
                    <MapPin className="w-3.5 h-3.5 text-[#8C6D46]" />
                    <span>Uttarakhand Sanctuary</span>
                  </div>
                  <p className="text-[11px]">Garhwal Range, Rishikesh, Uttarakhand 249201, India</p>
                </div>
                <div>
                  <div className="font-serif font-medium text-[#1C1A17] flex items-center gap-1.5 mb-1">
                    <MapPin className="w-3.5 h-3.5 text-[#34D399]" />
                    <span>Kanpur Bio-Park <span className="text-[9px] bg-[#E8F3EB] text-[#2F6B3D] font-bold px-1.5 py-0.5 rounded-full uppercase">Operational</span></span>
                  </div>
                  <p className="text-[11px]">cGMP Diagnostics & Synthesis Hub, Kanpur, UP 208001, India</p>
                </div>
                <div>
                  <div className="font-serif font-medium text-[#1C1A17] flex items-center gap-1.5 mb-1">
                    <Mail className="w-3.5 h-3.5 text-[#8C6D46]" />
                    <span>Careers & Concierge</span>
                  </div>
                  <a href="mailto:careers@maisonhygia.com" className="text-[11px] text-[#8C6D46] hover:underline font-mono">
                    careers@maisonhygia.com
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
