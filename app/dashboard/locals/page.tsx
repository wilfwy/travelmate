"use client";

import Sidebar from "@/components/dashboard/Sidebar";
import { motion } from "framer-motion";
import { useState } from "react";
import { MapPin, Star, MessageCircle, Globe, Award, Check, Search, Navigation } from "lucide-react";

const MOCK_GUIDES = [
  { id: 'g1', name: 'Wayan', avatar: 'W', city: 'Ubud', languages: ['Balinais', 'Indonésien', 'English'], specialty: 'Rizières & temples', pricePerHour: 25, rating: 4.9, reviewCount: 87, bio: 'Guide certifié depuis 12 ans. Je vous emmène hors des sentiers battus.', verified: true },
  { id: 'g2', name: 'Made', avatar: 'M', city: 'Seminyak', languages: ['Indonésien', 'English', 'Français'], specialty: 'Street food & marchés', pricePerHour: 20, rating: 4.7, reviewCount: 54, bio: 'Gourmand passionné, je connais les meilleurs warungs de Bali.', verified: true },
  { id: 'g3', name: 'Ketut', avatar: 'K', city: 'Ubud', languages: ['Balinais', 'English'], specialty: 'Yoga & méditation', pricePerHour: 30, rating: 4.8, reviewCount: 112, bio: 'Professeur de yoga certifié. Découvrez la spiritualité balinaise.', verified: false },
  { id: 'g4', name: 'Nyoman', avatar: 'N', city: 'Canggu', languages: ['Indonésien', 'English', 'Japonais'], specialty: 'Surf & plages', pricePerHour: 35, rating: 4.6, reviewCount: 43, bio: 'Surfeur pro, je connais les meilleurs spots selon votre niveau.', verified: true },
];

export default function LocalsPage() {
  const [search, setSearch] = useState('');

  const filtered = MOCK_GUIDES.filter(g => g.name.toLowerCase().includes(search.toLowerCase()) || g.city.toLowerCase().includes(search.toLowerCase()) || g.specialty.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="flex min-h-screen bg-background text-text-primary">
      <Sidebar />
      <main className="flex-1 ml-[240px] p-10 max-w-6xl">
        <header className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <h1 className="font-display text-4xl font-bold tracking-tighter">Locals First</h1>
            <div className="px-3 py-1 bg-accent/5 border border-accent/10 rounded-full text-[9px] font-black uppercase tracking-widest text-accent flex items-center gap-1"><Award size={10} /> Guides locaux</div>
          </div>
          <p className="text-text-muted text-sm font-medium mb-6">Explorez avec des authentiques habitants certifiés.</p>
          <div className="relative max-w-md">
            <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
            <input type="text" placeholder="Rechercher un guide, une ville..." className="w-full bg-[#161616] border border-white/5 p-3.5 pl-10 rounded-xl outline-none focus:border-accent/30 transition-all text-xs font-medium"
              value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((guide, i) => (
            <motion.div key={guide.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className="glass p-6 rounded-[2.5rem] border-border/50 hover:border-accent/20 transition-all group">
              <div className="flex items-start gap-5">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full bg-surface-brighter border border-border flex items-center justify-center">
                    <span className="font-display text-2xl font-bold text-accent/40">{guide.avatar}</span>
                  </div>
                  {guide.verified && <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-accent border-2 border-background flex items-center justify-center"><Check size={10} className="text-background" /></div>}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="font-display text-lg font-bold">{guide.name}</h3>
                    <div className="flex items-center gap-1 text-[9px] text-yellow-400"><Star size={10} />{guide.rating}</div>
                    <span className="text-[8px] text-text-muted">({guide.reviewCount})</span>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-text-muted mb-2">
                    <MapPin size={10} className="text-accent" />{guide.city}
                    <span className="w-1 h-1 bg-border rounded-full" />
                    <Globe size={10} className="text-accent" />{guide.languages.join(', ')}
                  </div>
                  <p className="text-[10px] text-text-muted font-medium mb-2">{guide.bio}</p>
                  <span className="inline-block px-3 py-1 bg-accent/5 border border-accent/10 rounded-full text-[8px] font-black uppercase tracking-widest text-accent mb-5">{guide.specialty}</span>
                  <div className="flex items-center justify-between">
                    <div><span className="font-display text-xl font-bold">{guide.pricePerHour}$</span><span className="text-[9px] text-text-muted font-medium"> / heure</span></div>
                    <button className="px-5 py-3 bg-accent text-background rounded-xl text-[9px] font-black uppercase tracking-[0.2em] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2"><MessageCircle size={12} /> Contacter</button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}