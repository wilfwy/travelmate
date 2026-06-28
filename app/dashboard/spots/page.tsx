"use client";

import Sidebar from "@/components/dashboard/Sidebar";
import { motion, type Variants } from "framer-motion";
import { useState } from "react";
import { MapPin, Star, ThumbsUp, ThumbsDown, Navigation, DollarSign, Search, Filter, X } from "lucide-react";

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
const itemAnim: Variants = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } } };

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
      <main className="flex-1 ml-[240px] p-10 max-w-6xl relative overflow-hidden">
        {/* Decorative blur blobs */}
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-accent/5 blur-3xl rounded-full pointer-events-none animate-pulse-glow" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/5 blur-3xl rounded-full pointer-events-none" />

        <motion.div initial="hidden" animate="show" variants={container}>
          <motion.header variants={itemAnim} className="mb-12">
            <h1 className="font-display text-4xl font-bold tracking-tighter mb-2">
              <span className="gradient-text">Découverte</span>
            </h1>
            <p className="text-text-muted text-sm font-medium mb-6">Lieux &amp; activités géolocalisées recommandés par la communauté.</p>
            <div className="flex gap-3">
              <div className="relative flex-1 max-w-md">
                <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
                <input type="text" placeholder="Rechercher un lieu..." className="input w-full pl-10"
                  value={search} onChange={(e) => setSearch(e.target.value)} />
              </div>
              {CATEGORIES.map(cat => (
                <motion.button
                  key={cat}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setFilterCat(filterCat === cat ? '' : cat)}
                  className={`tag ${filterCat === cat ? 'tag-accent' : ''}`}>
                  {cat}
                </motion.button>
              ))}
            </div>
          </motion.header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((place, i) => (
              <motion.div
                key={place.id}
                variants={itemAnim}
                whileHover={{ scale: 1.02, y: -4 }}
                className="glass-card glass-card-hoverable p-6 rounded-[2.5rem] group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2 group-hover:bg-accent/10 transition-colors" />
                <div className="text-4xl mb-4 relative z-10">{place.image}</div>
                <div className="flex items-start justify-between mb-2 relative z-10">
                  <h3 className="font-display text-lg font-bold tracking-tight">{place.name}</h3>
                  <span className="badge badge-accent text-[7px]">{place.distance}</span>
                </div>
                <div className="flex items-center gap-3 text-[10px] text-text-muted mb-3 relative z-10">
                  <div className="flex items-center gap-1"><Star size={10} className="text-yellow-400" />{place.rating}</div>
                  <span>({place.voteCount} avis)</span>
                  <span className="tag text-[7px]">{'$'.repeat(place.priceLevel)}</span>
                </div>
                <p className="text-[10px] text-text-muted mb-4 font-medium leading-relaxed relative z-10">{place.description}</p>
                <div className="flex flex-wrap gap-1.5 mb-5 relative z-10">
                  {place.tags.map(t => <span key={t} className="tag text-[7px]">{t}</span>)}
                </div>
                <div className="flex items-center gap-3 relative z-10">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className="btn-shadowset-accent flex-1 py-3 text-[9px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2"
                  >
                    <Navigation size={12} /> Y aller
                  </motion.button>
                  <div className="flex gap-1">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => toggleVote(place.id, 'up')}
                      className={`p-3 rounded-xl border transition-all ${place.userVote === 'up' ? 'bg-match-green/10 border-match-green/20 text-match-green' : 'glass-card border-white/5 hover:border-accent/20'}`}
                    >
                      <ThumbsUp size={12} />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => toggleVote(place.id, 'down')}
                      className={`p-3 rounded-xl border transition-all ${place.userVote === 'down' ? 'bg-red-400/10 border-red-400/20 text-red-400' : 'glass-card border-white/5 hover:border-accent/20'}`}
                    >
                      <ThumbsDown size={12} />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  );
}
