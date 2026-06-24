"use client";

import Sidebar from "@/components/dashboard/Sidebar";
import { motion } from "framer-motion";
import { useState } from "react";
import { BookOpen, MapPin, Heart, MessageCircle, Plus, Globe, Lock, Users, Image as ImageIcon, Smile, X } from "lucide-react";

const MOCK_ENTRIES = [
  { id: 'j1', date: '2026-07-16', title: 'Jour 1 — L\'arrivée à Bali', text: 'L\'atterrissage à Denpasar m\'a immédiatement transporté. L\'air chaud et humide, les odeurs d\'encens et de fruits tropicaux... Je suis arrivé à Ubud en fin d\'après-midi, la villa est magnifique. Demain : exploration des rizières !', author: 'Moi', avatar: 'A', images: [], mood: '🌟', isPublic: true, location: 'Ubud, Bali', likes: 12, comments: 3 },
  { id: 'j2', date: '2026-07-17', title: 'Rizières de Tegallalang', text: 'Réveil à 6h pour éviter la foule. Les rizières étaient absolument magnifiques au lever du soleil. J\'ai rencontré Elena sur place, quelle coincidence ! On a décidé de faire la randonnée ensemble.', author: 'Moi', avatar: 'A', images: [], mood: '🌄', isPublic: true, location: 'Tegallalang, Bali', likes: 25, comments: 7 },
  { id: 'j3', date: '2026-07-18', title: 'Mon carnet secret', text: 'Réflexion personnelle sur ce voyage. Parfois j\'ai l\'impression que ces moments sont trop parfaits pour être réels. Chaque rencontre me transforme un peu plus.', author: 'Moi', avatar: 'A', images: [], mood: '📝', isPublic: false, location: 'Ubud, Bali', likes: 0, comments: 0 },
  { id: 'j4', date: '2026-07-14', title: 'Bali avant le départ', text: 'Plus que 2 jours avant le grand départ ! La valise est presque prête. J\'ai préparé une playlist spéciale pour le vol.', author: 'Elena', avatar: 'E', images: [], mood: '🎒', isPublic: true, location: 'Paris', likes: 8, comments: 2 },
];

export default function JournalPage() {
  const [entries, setEntries] = useState(MOCK_ENTRIES);
  const [filter, setFilter] = useState<'all' | 'public' | 'private'>('all');

  const filtered = entries.filter(e => filter === 'all' ? true : filter === 'public' ? e.isPublic : !e.isPublic);

  return (
    <div className="flex min-h-screen bg-background text-text-primary">
      <Sidebar />
      <main className="flex-1 ml-[240px] p-10 max-w-5xl">
        <header className="flex items-center justify-between mb-12">
          <div>
            <h1 className="font-display text-4xl font-bold tracking-tighter mb-2">Travel Journal</h1>
            <p className="text-text-muted text-sm font-medium">Documentez votre voyage, publiquement ou en privé.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex bg-[#161616] border border-white/5 rounded-xl p-1">
              {(['all', 'public', 'private'] as const).map(f => (
                <button key={f} onClick={() => setFilter(f)} className={`px-4 py-2 rounded-lg text-[8px] font-black uppercase tracking-widest transition-all ${filter === f ? 'bg-accent text-background' : 'text-text-muted hover:text-text-primary'}`}>
                  {f === 'all' ? 'Tous' : f === 'public' ? 'Publics' : 'Privés'}
                </button>
              ))}
            </div>
            <button className="px-5 py-3 bg-accent text-background rounded-xl text-[10px] font-black uppercase tracking-[0.2em] hover:scale-105 active:scale-95 transition-all flex items-center gap-2">
              <Plus size={14} /> Nouvelle note
            </button>
          </div>
        </header>

        <div className="space-y-6">
          {filtered.map((entry, i) => (
            <motion.div key={entry.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className="glass p-8 rounded-[3rem] border-border/50 hover:border-accent/20 transition-all group">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-surface-brighter border border-border flex items-center justify-center">
                    <span className="font-display text-lg font-bold text-accent/40">{entry.avatar}</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="font-display text-lg font-bold">{entry.title}</h3>
                      {!entry.isPublic && <Lock size={10} className="text-yellow-400" />}
                    </div>
                    <div className="flex items-center gap-3 text-[9px] text-text-muted">
                      <span className="font-medium">{entry.author}</span>
                      <span className="w-1 h-1 bg-border rounded-full" />
                      <span>{entry.date}</span>
                      <span className="w-1 h-1 bg-border rounded-full" />
                      <MapPin size={10} className="text-accent" />
                      <span>{entry.location}</span>
                    </div>
                  </div>
                </div>
                <span className="text-2xl">{entry.mood}</span>
              </div>
              <p className="text-xs text-text-muted font-medium leading-relaxed mb-6">{entry.text}</p>
              <div className="flex items-center gap-4 text-[10px] text-text-muted">
                <button className="flex items-center gap-1.5 hover:text-accent transition-colors"><Heart size={12} /> {entry.likes}</button>
                <button className="flex items-center gap-1.5 hover:text-accent transition-colors"><MessageCircle size={12} /> {entry.comments}</button>
                <button className="flex items-center gap-1.5 hover:text-accent transition-colors"><ImageIcon size={12} /> Ajouter une photo</button>
              </div>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}