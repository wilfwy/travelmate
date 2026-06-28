"use client";

import Sidebar from "@/components/dashboard/Sidebar";
import { motion, type Variants } from "framer-motion";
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
      <main className="flex-1 ml-[240px] p-10 max-w-6xl relative">
        <div className="fixed top-40 left-1/4 w-96 h-96 bg-accent/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="fixed bottom-20 right-1/4 w-80 h-80 bg-blue-500/5 blur-[100px] rounded-full pointer-events-none" />

        <motion.header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <h1 className="font-display text-4xl font-bold tracking-tighter"><span className="gradient-text">Locals First</span></h1>
            <span className="badge badge-accent"><Award size={10} /> Guides locaux</span>
          </div>
          <p className="text-text-muted text-sm font-medium mb-6">Explorez avec des authentiques habitants certifiés.</p>
          <div className="relative max-w-md">
            <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
            <input type="text" placeholder="Rechercher un guide, une ville..." className="input pl-10"
              value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
        </motion.header>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((guide, i) => (
            <motion.div key={guide.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className="glass-card glass-card-hoverable p-6 rounded-[2.5rem] relative overflow-hidden">
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-accent/5 blur-[80px] rounded-full group-hover:bg-accent/10 transition-colors" />
              <div className="flex items-start gap-5 relative z-10">
                <motion.div className="relative" whileHover={{ scale: 1.08 }} transition={{ type: "spring", stiffness: 300 }}>
                  <div className="w-16 h-16 rounded-full bg-surface-brighter border border-border flex items-center justify-center overflow-hidden">
                    <span className="font-display text-2xl font-bold text-accent/40">{guide.avatar}</span>
                  </div>
                  {guide.verified && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.1 + 0.2, type: "spring" }} className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-accent border-2 border-background flex items-center justify-center"><Check size={10} className="text-background" /></motion.div>}
                </motion.div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="font-display text-lg font-bold">{guide.name}</h3>
                    <span className="badge badge-warning text-[9px] flex items-center gap-1"><Star size={10} />{guide.rating}</span>
                    <span className="text-[8px] text-text-muted">({guide.reviewCount})</span>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-text-muted mb-2">
                    <MapPin size={10} className="text-accent" />{guide.city}
                    <span className="w-1 h-1 bg-border rounded-full" />
                    <Globe size={10} className="text-accent" />{guide.languages.join(', ')}
                  </div>
                  <p className="text-[10px] text-text-muted font-medium mb-2">{guide.bio}</p>
                  <span className="tag text-[9px] mb-5 inline-flex">{guide.specialty}</span>
                  <div className="flex items-center justify-between">
                    <div><span className="font-display text-xl font-bold">{guide.pricePerHour}$</span><span className="text-[9px] text-text-muted font-medium"> / heure</span></div>
                    <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="btn-shadowset-accent flex items-center gap-2"><MessageCircle size={12} /> Contacter</motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </main>
    </div>
  );
}