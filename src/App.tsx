/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MessageSquare, 
  Utensils, 
  Wine, 
  Calendar, 
  Info, 
  Send, 
  ChevronRight, 
  Star, 
  Clock, 
  Users,
  Menu as MenuIcon,
  X,
  ChefHat,
  ShieldCheck
} from 'lucide-react';
import { RESTAURANT_DATA } from './constants';
import { chatWithMaitreD } from './services/geminiService';

// Types
type Tab = 'chat' | 'menu' | 'wine' | 'reserve' | 'about';

interface Message {
  role: 'user' | 'model';
  text: string;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('chat');
  const [reservationSubmitted, setReservationSubmitted] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: "Bonsoir. Enchanté. I am your digital Maître D’ for L’Étoile d’Or. How may I assist you this evening? Perhaps a recommendation from our seasonal menu, or a pairing from our cellar?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsTyping(true);

    try {
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));
      const response = await chatWithMaitreD(userMessage, history);
      setMessages(prev => [...prev, { role: 'model', text: response || "I apologize, but I seem to have lost my train of thought. How else may I serve you?" }]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "I apologize, monsieur/madame, but I am experiencing a momentary lapse. Please try again." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row overflow-hidden bg-luxury-black text-white font-sans">
      {/* Sidebar / Navigation */}
      <aside className="w-full lg:w-80 border-b lg:border-b-0 lg:border-r border-gold/20 p-8 flex flex-col justify-between z-10 bg-luxury-black">
        <div>
          <div className="mb-12">
            <h1 className="text-4xl font-serif gold-gradient tracking-widest uppercase">L’Étoile d’Or</h1>
            <p className="text-xs tracking-[0.3em] text-gold/60 uppercase mt-2">The Golden Star</p>
          </div>

          <nav className="space-y-4">
            <NavButton 
              active={activeTab === 'chat'} 
              onClick={() => setActiveTab('chat')} 
              icon={<MessageSquare size={18} />} 
              label="Maître D’ Chat" 
            />
            <NavButton 
              active={activeTab === 'menu'} 
              onClick={() => setActiveTab('menu')} 
              icon={<Utensils size={18} />} 
              label="Le Menu" 
            />
            <NavButton 
              active={activeTab === 'wine'} 
              onClick={() => setActiveTab('wine')} 
              icon={<Wine size={18} />} 
              label="La Carte des Vins" 
            />
            <NavButton 
              active={activeTab === 'reserve'} 
              onClick={() => setActiveTab('reserve')} 
              icon={<Calendar size={18} />} 
              label="Reservations" 
            />
            <NavButton 
              active={activeTab === 'about'} 
              onClick={() => setActiveTab('about')} 
              icon={<Info size={18} />} 
              label="Our Story" 
            />
          </nav>
        </div>

        <div className="mt-12 pt-8 border-t border-gold/10">
          <div className="flex items-center gap-3 text-gold/80 mb-4">
            <ShieldCheck size={16} />
            <span className="text-[10px] uppercase tracking-widest">Elegant Attire Required</span>
          </div>
          <p className="text-[10px] text-white/40 leading-relaxed uppercase tracking-wider">
            12 Place de la Concorde, Paris<br />
            +33 1 42 65 25 25
          </p>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 relative flex flex-col h-[calc(100vh-80px)] lg:h-screen">
        <AnimatePresence mode="wait">
          {activeTab === 'chat' && (
            <motion.div 
              key="chat"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex-1 flex flex-col p-4 lg:p-8 overflow-hidden"
            >
              <div className="flex-1 overflow-y-auto space-y-6 pr-4 custom-scrollbar">
                {messages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] p-4 rounded-2xl ${
                      msg.role === 'user' 
                        ? 'bg-gold text-luxury-black font-medium' 
                        : 'luxury-card text-white/90 border-l-2 border-gold'
                    }`}>
                      <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="luxury-card p-4 rounded-2xl flex gap-1">
                      <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1.5 h-1.5 bg-gold rounded-full" />
                      <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1.5 h-1.5 bg-gold rounded-full" />
                      <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1.5 h-1.5 bg-gold rounded-full" />
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              <div className="mt-6 relative">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Inquire with the Maître D’..."
                  className="w-full bg-luxury-gray border border-gold/20 rounded-full py-4 px-6 pr-16 focus:outline-none focus:border-gold/50 transition-colors text-sm"
                />
                <button 
                  onClick={handleSendMessage}
                  className="absolute right-2 top-2 bottom-2 w-12 bg-gold text-luxury-black rounded-full flex items-center justify-center hover:bg-gold-light transition-colors"
                >
                  <Send size={18} />
                </button>
              </div>
            </motion.div>
          )}

          {activeTab === 'menu' && (
            <motion.div 
              key="menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 overflow-y-auto p-8 lg:p-16"
            >
              <div className="max-w-3xl mx-auto">
                <header className="text-center mb-16">
                  <h2 className="text-5xl font-serif gold-gradient mb-4 italic">Le Menu Gastronomique</h2>
                  <div className="w-24 h-px bg-gold/30 mx-auto" />
                </header>

                <MenuSection title="Les Entrées" items={RESTAURANT_DATA.menu.starters} />
                <MenuSection title="Les Plats Principaux" items={RESTAURANT_DATA.menu.mains} />
                <MenuSection title="Les Desserts" items={RESTAURANT_DATA.menu.desserts} />
              </div>
            </motion.div>
          )}

          {activeTab === 'wine' && (
            <motion.div 
              key="wine"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 overflow-y-auto p-8 lg:p-16"
            >
              <div className="max-w-3xl mx-auto">
                <header className="text-center mb-16">
                  <h2 className="text-5xl font-serif gold-gradient mb-4 italic">La Carte des Vins</h2>
                  <p className="text-xs tracking-widest text-gold/60 uppercase">Curated by our Head Sommelier</p>
                  <div className="w-24 h-px bg-gold/30 mx-auto mt-4" />
                </header>

                <WineSection title="Champagne" items={RESTAURANT_DATA.wineList.champagne} />
                <WineSection title="Bordeaux" items={RESTAURANT_DATA.wineList.bordeaux} />
                <WineSection title="Bourgogne" items={RESTAURANT_DATA.wineList.burgundy} />
              </div>
            </motion.div>
          )}

          {activeTab === 'reserve' && (
            <motion.div 
              key="reserve"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex-1 flex items-center justify-center p-8"
            >
              <div className="luxury-card p-8 lg:p-12 rounded-3xl max-w-xl w-full border border-gold/20">
                <AnimatePresence mode="wait">
                  {!reservationSubmitted ? (
                    <motion.div
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <h2 className="text-4xl font-serif gold-gradient mb-8 text-center italic">Request a Table</h2>
                      <form className="space-y-6" onSubmit={(e) => {
                        e.preventDefault();
                        setReservationSubmitted(true);
                      }}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <InputGroup label="Name" placeholder="Monsieur/Madame..." required />
                          <InputGroup label="Email" placeholder="your@email.com" type="email" required />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          <InputGroup label="Date" type="date" required />
                          <InputGroup label="Time" type="time" required />
                          <InputGroup label="Guests" type="number" placeholder="2" required />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] uppercase tracking-widest text-gold/60 ml-1">Special Requests</label>
                          <textarea 
                            className="w-full bg-luxury-gray border border-gold/20 rounded-2xl p-4 focus:outline-none focus:border-gold/50 transition-colors text-sm min-h-[100px]"
                            placeholder="Dietary requirements, celebrations..."
                          />
                        </div>
                        <button type="submit" className="w-full py-4 bg-gold text-luxury-black font-bold rounded-full hover:bg-gold-light transition-all transform hover:scale-[1.02] active:scale-[0.98] uppercase tracking-widest text-xs">
                          Confirm Reservation
                        </button>
                        <p className="text-[10px] text-center text-white/40 uppercase tracking-widest">
                          Confirmation will be sent via email within 24 hours.
                        </p>
                      </form>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-center space-y-6 py-12"
                    >
                      <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-8 border border-gold/30">
                        <Star className="text-gold" size={40} />
                      </div>
                      <h2 className="text-4xl font-serif gold-gradient italic">Merci Beaucoup</h2>
                      <p className="text-white/70 italic leading-relaxed">
                        Your request has been received with the utmost priority. <br />
                        Our concierge will contact you shortly to finalize your evening at L’Étoile d’Or.
                      </p>
                      <button 
                        onClick={() => setReservationSubmitted(false)}
                        className="text-gold text-[10px] uppercase tracking-[0.3em] hover:text-gold-light transition-colors mt-8"
                      >
                        Make another request
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {activeTab === 'about' && (
            <motion.div 
              key="about"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 overflow-y-auto p-8 lg:p-16"
            >
              <div className="max-w-4xl mx-auto space-y-24">
                <section className="text-center space-y-8">
                  <h2 className="text-6xl font-serif gold-gradient italic">Our Philosophy</h2>
                  <p className="text-xl font-light leading-relaxed text-white/80 max-w-2xl mx-auto italic">
                    "{RESTAURANT_DATA.philosophy}"
                  </p>
                </section>

                <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                  <div className="relative aspect-[3/4] rounded-full overflow-hidden border-2 border-gold/20 p-2">
                    <img 
                      src="https://picsum.photos/seed/chef/800/1000" 
                      alt="Chef Jean-Luc Beaumont" 
                      className="w-full h-full object-cover rounded-full grayscale hover:grayscale-0 transition-all duration-700"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="space-y-6">
                    <div className="flex items-center gap-4 text-gold">
                      <ChefHat size={32} />
                      <h3 className="text-4xl font-serif italic">Chef de Cuisine</h3>
                    </div>
                    <h4 className="text-2xl font-serif text-gold-light">{RESTAURANT_DATA.chef.name}</h4>
                    <p className="text-white/70 leading-relaxed font-light">
                      {RESTAURANT_DATA.chef.bio}
                    </p>
                    <div className="flex gap-2">
                      {[1, 2, 3].map(i => <Star key={i} size={20} fill="#D4AF37" className="text-gold" />)}
                    </div>
                  </div>
                </section>

                <section className="luxury-card p-12 rounded-[40px] border border-gold/10">
                  <h3 className="text-3xl font-serif gold-gradient mb-12 text-center italic">Private Dining</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {RESTAURANT_DATA.privateDining.options.map((opt, i) => (
                      <div key={i} className="space-y-4">
                        <h4 className="text-xl font-serif text-gold-light">{opt.name}</h4>
                        <div className="flex items-center gap-2 text-[10px] text-gold/60 uppercase tracking-widest">
                          <Users size={12} />
                          <span>{opt.capacity}</span>
                        </div>
                        <p className="text-sm text-white/60 leading-relaxed italic">{opt.description}</p>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Background Decoration */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 blur-[120px] rounded-full -z-10" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold/5 blur-[100px] rounded-full -z-10" />
      </main>
    </div>
  );
}

// Subcomponents
function NavButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 group ${
        active 
          ? 'bg-gold text-luxury-black shadow-lg shadow-gold/20' 
          : 'text-white/60 hover:text-gold hover:bg-gold/5'
      }`}
    >
      <span className={`${active ? 'text-luxury-black' : 'text-gold/60 group-hover:text-gold'} transition-colors`}>
        {icon}
      </span>
      <span className="text-xs uppercase tracking-[0.2em] font-medium">{label}</span>
      {active && <motion.div layoutId="active-pill" className="ml-auto"><ChevronRight size={14} /></motion.div>}
    </button>
  );
}

function MenuSection({ title, items }: { title: string, items: any[] }) {
  return (
    <section className="mb-20">
      <h3 className="text-2xl font-serif text-gold-light mb-10 text-center uppercase tracking-widest">{title}</h3>
      <div className="space-y-12">
        {items.map((item, i) => (
          <div key={i} className="group cursor-default">
            <div className="flex justify-between items-baseline mb-2">
              <h4 className="text-xl font-serif group-hover:text-gold transition-colors italic">{item.name}</h4>
              <div className="flex-1 mx-4 border-b border-gold/10 border-dotted" />
              <span className="text-gold font-serif text-lg">€{item.price}</span>
            </div>
            <p className="text-sm text-white/50 font-light italic leading-relaxed">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function WineSection({ title, items }: { title: string, items: any[] }) {
  return (
    <section className="mb-20">
      <h3 className="text-2xl font-serif text-gold-light mb-10 text-center uppercase tracking-widest">{title}</h3>
      <div className="space-y-12">
        {items.map((item, i) => (
          <div key={i} className="group luxury-card p-6 rounded-2xl border border-transparent hover:border-gold/30 transition-all">
            <div className="flex justify-between items-baseline mb-3">
              <h4 className="text-xl font-serif group-hover:text-gold transition-colors italic">{item.name}</h4>
              <span className="text-gold font-serif text-lg">€{item.price}</span>
            </div>
            <p className="text-xs text-white/40 uppercase tracking-widest mb-3">Tasting Notes</p>
            <p className="text-sm text-white/70 font-light italic leading-relaxed">{item.notes}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function InputGroup({ label, type = "text", placeholder, value, onChange, required }: any) {
  return (
    <div className="space-y-2">
      <label className="text-[10px] uppercase tracking-widest text-gold/60 ml-1">{label}</label>
      <input 
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="w-full bg-luxury-gray border border-gold/20 rounded-full py-3 px-6 focus:outline-none focus:border-gold/50 transition-colors text-sm"
      />
    </div>
  );
}
