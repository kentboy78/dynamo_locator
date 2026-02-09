
import React, { useState, useEffect, useRef } from 'react';
import { chatWithConcierge } from '../services/geminiService';
import { Outlet, Product, OutletProduct, RouteResponse } from '../types';
import { findClosestOutlets } from '../services/routingService';
import { Icons } from '../constants';

interface ConciergeProps {
  outlets: Outlet[];
  outletProducts: OutletProduct[];
  products: Product[];
}

interface Message {
  role: 'user' | 'model';
  text: string;
}

export default function Concierge({ outlets, outletProducts, products }: ConciergeProps) {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: "Hello! I'm your Fireplace Concierge. I'd love to help you find the perfect heating solution for your home. To get started, what's your postcode and what are you looking for in a fireplace?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [searchResult, setSearchResult] = useState<RouteResponse | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping, searchResult]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    const history = messages.map(m => ({ role: m.role, parts: [{ text: m.text }] }));
    const responseText = await chatWithConcierge(history, userMsg);

    setIsTyping(false);
    setMessages(prev => [...prev, { role: 'model', text: responseText }]);

    // Check for search trigger — supports [TRIGGER_SEARCH:POSTCODE] and [TRIGGER_SEARCH:POSTCODE:SKU]
    const match = responseText.match(/\[TRIGGER_SEARCH:(\d+)(?::([^\]]+))?\]/);
    if (match && match[1]) {
      const pc = match[1];
      const sku = match[2] || '';
      const res = findClosestOutlets({
        postcode: pc,
        max_results: 3,
        intent: 'sales',
        product_line: 'any',
        requirements: sku ? { product_sku: sku, require_on_display: true } : undefined,
      }, outlets, outletProducts, products);
      setSearchResult(res);
    }
  };

  return (
    <div className="max-w-5xl mx-auto h-[calc(100vh-8rem)] flex flex-col relative z-10 font-sans">
      <div className="glass-panel rounded-t-[2rem] p-6 border-b border-white/5 flex items-center justify-between relative overflow-hidden">
        {/* Decorative glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-[60px] pointer-events-none" />

        <div className="flex items-center gap-4 relative z-10">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-slate-900 shadow-lg shadow-amber-500/20">
            <Icons.Fire />
          </div>
          <div>
            <h2 className="font-bold text-xl text-white tracking-tight">Fireplace Expert</h2>
            <div className="flex items-center gap-2 mt-1">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <p className="text-xs text-emerald-400 font-bold tracking-wide uppercase">Online & Ready</p>
            </div>
          </div>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-900/40 backdrop-blur-sm border-x border-white/5 scroll-smooth"
      >
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 fade-in duration-300`}>
            <div className={`max-w-[80%] rounded-2xl px-6 py-4 shadow-lg backdrop-blur-md ${m.role === 'user'
                ? 'bg-gradient-to-br from-amber-500 to-amber-600 text-white rounded-br-sm shadow-amber-500/10'
                : 'bg-slate-800/80 text-slate-200 border border-white/10 rounded-bl-sm'
              }`}>
              <p className="whitespace-pre-wrap leading-relaxed text-sm md:text-base">{m.text.replace(/\[TRIGGER_SEARCH:[^\]]*\]/, '')}</p>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start animate-in slide-in-from-bottom-2 fade-in duration-300">
            <div className="bg-slate-800/80 rounded-2xl rounded-bl-sm px-6 py-5 border border-white/10 shadow-lg">
              <div className="flex gap-1.5">
                <div className="w-2 h-2 bg-amber-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-amber-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-amber-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}

        {searchResult && (
          <div className="flex justify-start animate-in slide-in-from-bottom-4 fade-in duration-500">
            <div className="w-full max-w-md glass-panel rounded-[2rem] p-6 border-amber-500/30 bg-amber-500/5 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 to-transparent opacity-50" />

              <h3 className="text-amber-500 font-bold mb-4 flex items-center gap-2 relative z-10 text-sm uppercase tracking-widest">
                <Icons.Location /> Closest Outlets for You
              </h3>

              {searchResult.notes.filter(n => n.startsWith('fallback')).length > 0 && (
                <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3 mb-3 relative z-10">
                  {searchResult.notes.filter(n => n.startsWith('fallback')).map((n, i) => (
                    <p key={i} className="text-amber-400/80 text-xs">{n.replace('fallback: ', '')}</p>
                  ))}
                </div>
              )}

              <div className="space-y-3 relative z-10">
                {searchResult.top_outlets.map((o, idx) => (
                  <div key={o.id} className="bg-slate-900/60 p-4 rounded-xl border border-white/10 flex justify-between items-center group/card cursor-pointer hover:border-amber-500/50 hover:bg-slate-900/80 transition-all">
                    <div>
                      <p className="font-bold text-sm text-white flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-500 flex items-center justify-center text-[10px] border border-amber-500/30">
                          {idx + 1}
                        </span>
                        {o.name}
                      </p>
                      <p className="text-xs text-slate-400 pl-7">{o.suburb}, {o.state}</p>
                      {o.has_burn_demos && (
                        <p className="text-[10px] text-amber-400 pl-7 mt-1 font-bold">Burn demos available</p>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-white">{o.distance_km}km</p>
                      <p className="text-[10px] text-amber-500 font-bold uppercase group-hover/card:underline">View Outlet</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-col gap-3 relative z-10">
                <button className="bg-amber-500 text-slate-900 rounded-xl py-3 font-bold text-sm shadow-lg hover:shadow-amber-500/25 hover:bg-amber-400 transition-all">
                  Send my details to these outlets
                </button>
                <button className="bg-white/5 text-slate-400 rounded-xl py-2 font-bold text-xs hover:bg-white/10 hover:text-white transition-all">
                  Maybe later
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="glass-panel rounded-b-[2rem] p-6 border-t border-white/5 shadow-2xl relative z-20">
        <form onSubmit={handleSend} className="flex gap-4">
          <input
            type="text"
            className="flex-1 bg-slate-900/50 border border-slate-700 rounded-2xl px-6 py-4 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 text-white placeholder-slate-500 transition-all outline-none"
            placeholder="Type your message here..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isTyping}
          />
          <button
            type="submit"
            disabled={isTyping || !input.trim()}
            className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-slate-900 shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:hover:scale-100"
          >
            <svg className="w-6 h-6 rotate-90" fill="currentColor" viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" /></svg>
          </button>
        </form>
      </div>
    </div>
  );
}
