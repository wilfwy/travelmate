"use client";

import Sidebar from "@/components/dashboard/Sidebar";
import { motion } from "framer-motion";
import { useState } from "react";
import { MessageCircle, Heart, Search, MapPin, Plus, ChevronRight, MessageSquare } from "lucide-react";

const MOCK_THREADS = [
  { id: 'f1', destination: 'Bali', title: 'Meilleurs spots de snorkeling ?', author: 'Elena', avatar: 'E', content: 'Je cherche des spots de snorkeling accessibles depuis Ubud. Des recommandations ?', replies: 12, likes: 34, time: 'Il y a 2h', tags: ['plage', 'nature', 'conseil'] },
  { id: 'f2', destination: 'Kyoto', title: 'Où acheter un kimono authentique ?', author: 'Marie', avatar: 'M', content: 'Je veux éviter les attrapes-touristes...', replies: 8, likes: 21, time: 'Il y a 5h', tags: ['shopping', 'culture', 'authentique'] },
  { id: 'f3', destination: 'Bali', title: 'Alerte arnaque : location scooter', author: 'Lukas', avatar: 'L', content: 'Attention aux agences qui gardent vos passeports !', replies: 24, likes: 87, time: 'Il y a 1j', tags: ['arnaque', 'transport', 'avertissement'] },
  { id: 'f4', destination: 'Marrakech', title: 'Est-ce sûr en ce moment ?', author: 'Sophie', avatar: 'S', content: 'Je prévois un voyage solo à Marrakech, des retours récents ?', replies: 15, likes: 42, time: 'Il y a 3j', tags: ['sécurité', 'solo', 'conseil'] },
  { id: 'f5', destination: 'Lisbonne', title: 'Meilleurs pastéis de nata', author: 'Thomas', avatar: 'T', content: 'Le débat ultime : Manteigaria vs Pastéis de Belém ?', replies: 31, likes: 56, time: 'Il y a 4j', tags: ['foodie', 'gastronomie', 'débat'] },
];

const DESTINATIONS = ['Toutes', 'Bali', 'Kyoto', 'Marrakech', 'Lisbonne', 'Zermatt'];

export default function ForumPage() {
  const [destFilter, setDestFilter] = useState('Toutes');
  const [search, setSearch] = useState('');

  const filtered = MOCK_THREADS.filter(t => {
    if (destFilter !== 'Toutes' && t.destination !== destFilter) return false;
    if (search && !t.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="flex min-h-screen bg-background text-text-primary">
      <Sidebar />
      <main className="flex-1 ml-[240px] p-10 max-w-5xl">
        <header className="flex items-center justify-between mb-12">
          <div>
            <h1 className="font-display text-4xl font-bold tracking-tighter mb-2">Forum voyageurs</h1>
            <p className="text-text-muted text-sm font-medium">Discutez par destination, partagez vos astuces.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
              <input type="text" placeholder="Rechercher..." className="bg-[#161616] border border-white/5 p-3 pl-10 rounded-xl outline-none focus:border-accent/30 transition-all text-xs font-medium w-48"
                value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <button className="px-5 py-3 bg-accent text-background rounded-xl text-[10px] font-black uppercase tracking-[0.2em] hover:scale-105 active:scale-95 transition-all flex items-center gap-2">
              <Plus size={14} /> Nouveau sujet
            </button>
          </div>
        </header>

        <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
          {DESTINATIONS.map(d => (
            <button key={d} onClick={() => setDestFilter(d)}
              className={`px-5 py-3 rounded-xl border text-[8px] font-black uppercase tracking-widest whitespace-nowrap transition-all ${destFilter === d ? 'bg-accent/10 border-accent text-accent' : 'bg-[#161616] border-white/5 text-text-muted hover:border-white/20'}`}>
              {d}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {filtered.map((thread, i) => (
            <motion.div key={thread.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="glass p-6 rounded-[2.5rem] border-border/50 hover:border-accent/20 transition-all group cursor-pointer">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-surface-brighter border border-border flex items-center justify-center shrink-0">
                  <span className="font-display text-lg font-bold text-accent/40">{thread.avatar}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="font-display text-base font-bold tracking-tight">{thread.title}</h3>
                    <span className="px-2 py-0.5 bg-accent/5 border border-accent/10 rounded-full text-[7px] font-black uppercase tracking-widest text-accent shrink-0">{thread.destination}</span>
                  </div>
                  <p className="text-[10px] text-text-muted font-medium mb-3 leading-relaxed">{thread.content}</p>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {thread.tags.map(t => <span key={t} className="px-2 py-1 bg-[#161616] border border-white/5 rounded-full text-[7px] font-black uppercase tracking-widest text-text-muted">{t}</span>)}
                  </div>
                  <div className="flex items-center gap-4 text-[9px] text-text-muted">
                    <span className="font-medium text-text-primary">{thread.author}</span>
                    <span className="w-1 h-1 bg-border rounded-full" />
                    <span>{thread.time}</span>
                    <span className="w-1 h-1 bg-border rounded-full" />
                    <span className="flex items-center gap-1"><MessageSquare size={10} /> {thread.replies} réponses</span>
                    <span className="flex items-center gap-1"><Heart size={10} /> {thread.likes}</span>
                  </div>
                </div>
                <ChevronRight size={16} className="text-text-muted opacity-30 group-hover:opacity-100 transition-all" />
              </div>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}