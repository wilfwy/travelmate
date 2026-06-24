"use client";

import Sidebar from "@/components/dashboard/Sidebar";
import { motion } from "framer-motion";
import { useState } from "react";
import { MapPin, Star, ThumbsUp, ThumbsDown, Navigation, DollarSign, Search, Filter, X } from "lucide-react";

const MOCK_PLACES = [
  { id: 'p1', name: 'Ubud Monkey Forest', category: 'nature', lat: -8.5181, lng: 115.2590, rating: 4.5, voteCount: 234, priceLevel: 1, description: 'Sanctuaire de singes dans la jungle', tags: ['nature', 'animaux', 'culture'], distance: '1.2 km', userVote: null as 'up' | 'down' | null, image: '🌴' },
  { id: 'p2', name: 'Tegallalang Rice Terraces', category: 'nature', lat: -8.4317, lng: 115.2798, rating: 4.7, voteCount: 189, priceLevel: 1, description: 'Rizières en terrasses iconiques', tags: ['nature', 'photo', 'culture'], distance: '8.5 km', userVote: null, image: '🌾' },
  { id: 'p3', name: 'Sacred Monkey Forest Sanctuary', category: 'nature', rating: 4.3, voteCount: 156, priceLevel: 1, description: 'Forêt sacrée et temples', tags: ['culture', 'histoire'], distance: '0.5 km', userVote: 'up', image: '🏛️', lat: 0, lng: 0 },
  { id: 'p4', name: 'Room4Dessert', category: 'restaurant', rating: 4.8, voteCount: 312, priceLevel: 3, description: 'Desserts gastronomiques par Will Goldfarb', tags: ['foodie', 'gastronomie', 'luxe'], distance: '3.2 km', userVote: null, image: '🍰', lat: 0, lng: 0 },
  { id: 'p5', name: 'Atlas Beach Club', category: 'nightlife', rating: 4.2, voteCount: 567, priceLevel: 2, description: 'Plus grand beach club de Bali', tags: ['party', 'plage', 'cocktails'], distance: '12 km', userVote: 'down', image: '🍹', lat: 0, lng: 0 },
  { id: 'p6', name: 'Ubud Art Market', category: 'shopping', rating: 4.0, voteCount: 89, priceLevel: 1, description: 'Marché d\'artisanat local', tags: ['shopping', 'culture', 'souvenirs'], distance: '0.8 km', userVote: null, image: '🎨', lat: 0, lng: 0 },
];

const CATEGORIES = ['restaurant', 'museum', 'nature', 'nightlife', 'shopping', 'activity'];

export default function SpotsPage() {
  const [places, setPlaces] = useState(MOCK_PLACES);
  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState('');

  const filtered = places.filter(p => {
    if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (filterCat && p.category !== filterCat) return false;
    return true;
  });

  const toggleVote = (id: string, vote: 'up' | 'down') => {
    setPlaces(places.map(p => p.id === id ? { ...p, userVote: p.userVote === vote ? null : vote, voteCount: p.voteCount + (p.userVote === vote ? (vote === 'up' ? -1 : 1) : 0) } : p));
  };

  return (
    <div className="flex min-h-screen bg-background text-text-primary">
      <Sidebar />
      <main className="flex-1 ml-[240px] p-10 max-w-6xl">
        <header className="mb-12">
          <h1 className="font-display text-4xl font-bold tracking-tighter mb-2">Découverte</h1>
          <p className="text-text-muted text-sm font-medium mb-6">Lieux & activités géolocalisées recommandés par la communauté.</p>
          <div className="flex gap-3">
            <div className="relative flex-1 max-w-md">
              <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
              <input type="text" placeholder="Rechercher un lieu..." className="w-full bg-[#161616] border border-white/5 p-3.5 pl-10 rounded-xl outline-none focus:border-accent/30 transition-all text-xs font-medium"
                value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            {CATEGORIES.map(cat => (
              <button key={cat} onClick={() => setFilterCat(filterCat === cat ? '' : cat)}
                className={`px-4 py-3 rounded-xl border text-[8px] font-black uppercase tracking-widest transition-all ${filterCat === cat ? 'bg-accent/10 border-accent text-accent' : 'bg-[#161616] border-white/5 text-text-muted hover:border-white/20'}`}>
                {cat}
              </button>
            ))}
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((place, i) => (
            <motion.div key={place.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="glass p-6 rounded-[2.5rem] border-border/50 hover:border-accent/20 transition-all group">
              <div className="text-4xl mb-4">{place.image}</div>
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-display text-lg font-bold tracking-tight">{place.name}</h3>
                <span className="px-2 py-1 bg-accent/5 border border-accent/10 rounded-full text-[7px] font-black uppercase tracking-widest text-accent">{place.distance}</span>
              </div>
              <div className="flex items-center gap-3 text-[10px] text-text-muted mb-3">
                <div className="flex items-center gap-1"><Star size={10} className="text-yellow-400" />{place.rating}</div>
                <span>({place.voteCount} avis)</span>
                <span className="px-2 py-0.5 bg-[#161616] border border-white/5 rounded-full text-[7px] font-black uppercase tracking-widest">{'$'.repeat(place.priceLevel)}</span>
              </div>
              <p className="text-[10px] text-text-muted mb-4 font-medium leading-relaxed">{place.description}</p>
              <div className="flex flex-wrap gap-1.5 mb-5">
                {place.tags.map(t => <span key={t} className="px-2 py-1 bg-[#161616] border border-white/5 rounded-full text-[7px] font-black uppercase tracking-widest text-text-muted">{t}</span>)}
              </div>
              <div className="flex items-center gap-3">
                <button className="flex-1 py-3 border border-accent/20 text-accent rounded-xl text-[9px] font-black uppercase tracking-[0.2em] hover:bg-accent/5 transition-all flex items-center justify-center gap-2"><Navigation size={12} /> Y aller</button>
                <div className="flex gap-1">
                  <button onClick={() => toggleVote(place.id, 'up')} className={`p-3 rounded-xl border transition-all ${place.userVote === 'up' ? 'bg-match-green/10 border-match-green/20 text-match-green' : 'border-white/5 text-text-muted hover:border-accent/20'}`}><ThumbsUp size={12} /></button>
                  <button onClick={() => toggleVote(place.id, 'down')} className={`p-3 rounded-xl border transition-all ${place.userVote === 'down' ? 'bg-red-400/10 border-red-400/20 text-red-400' : 'border-white/5 text-text-muted hover:border-accent/20'}`}><ThumbsDown size={12} /></button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}