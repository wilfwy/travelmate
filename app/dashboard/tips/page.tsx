"use client";

import Sidebar from "@/components/dashboard/Sidebar";
import { motion, type Variants } from "framer-motion";
import { useState } from "react";
import { MapPin, Heart, MessageCircle, ThumbsUp, AlertTriangle, TrendingUp, DollarSign, Shield, Utensils } from "lucide-react";

const MOCK_TIPS = [
  { id: 'tp1', destination: 'Bali', user: 'Elena', avatar: 'E', text: 'Utilisez Grab plutôt que les taxis traditionnels à Bali. Les prix sont 3x moins chers et tout se fait via l\'app.', likes: 45, liked: false, time: 'Il y a 1h', category: 'bons_plans' as const },
  { id: 'tp2', destination: 'Bali', user: 'Lukas', avatar: 'L', text: '⚠️ Arnaque fréquente au temple d\'Uluwatu : des gens vous proposent de "garder" votre scooter contre un billet. Refusez, le parking est gratuit.', likes: 89, liked: true, time: 'Il y a 3h', category: 'arnaque' as const },
  { id: 'tp3', destination: 'Kyoto', user: 'Marie', avatar: 'M', text: 'Le Japan Rail Pass est rentable seulement si vous faites Tokyo → Kyoto → Osaka. Calculez bien avant d\'acheter !', likes: 32, liked: false, time: 'Il y a 5h', category: 'transport' as const },
  { id: 'tp4', destination: 'Ubud', user: 'Alex', avatar: 'A', text: 'Meilleur warung d\'Ubud : Ibu Oka 3 pour le babi guling (cochon lacté). Comptez 30k IDR environ.', likes: 67, liked: false, time: 'Il y a 8h', category: 'nourriture' as const },
  { id: 'tp5', destination: 'Bali', user: 'Sophie', avatar: 'S', text: 'Téléchargez l\'app "E-Money" ou "GoPay" pour les paiements. Beaucoup d\'endroits ne prennent pas la carte.', likes: 28, liked: false, time: 'Il y a 1j', category: 'securite' as const },
];

const CATEGORIES = [
  { key: 'bons_plans', label: 'Bons plans', icon: TrendingUp, color: 'text-match-green' },
  { key: 'arnaque', label: 'Arnaques', icon: AlertTriangle, color: 'text-red-400' },
  { key: 'transport', label: 'Transport', icon: DollarSign, color: 'text-blue-400' },
  { key: 'nourriture', label: 'Nourriture', icon: Utensils, color: 'text-orange-400' },
  { key: 'securite', label: 'Sécurité', icon: Shield, color: 'text-purple-400' },
];

export default function TipsPage() {
  const [tips, setTips] = useState(MOCK_TIPS);
  const [filterCat, setFilterCat] = useState('');

  const filtered = filterCat ? tips.filter(t => t.category === filterCat) : tips;

  const toggleLike = (id: string) => {
    setTips(tips.map(t => t.id === id ? { ...t, liked: !t.liked, likes: t.liked ? t.likes - 1 : t.likes + 1 } : t));
  };

  return (
    <div className="flex min-h-screen bg-background text-text-primary">
      <Sidebar />
      <main className="flex-1 ml-[240px] p-10 max-w-5xl">
        <header className="mb-12">
          <h1 className="font-display text-4xl font-bold tracking-tighter mb-2">Tips en direct</h1>
          <p className="text-text-muted text-sm font-medium">Astuces et alertes en temps réel de la communauté.</p>
        </header>

        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {CATEGORIES.map(cat => (
            <button key={cat.key} onClick={() => setFilterCat(filterCat === cat.key ? '' : cat.key)}
              className={`px-5 py-3 rounded-xl border text-[8px] font-black uppercase tracking-widest whitespace-nowrap flex items-center gap-2 transition-all ${filterCat === cat.key ? 'bg-accent/10 border-accent text-accent' : 'bg-[#161616] border-white/5 text-text-muted hover:border-white/20'}`}>
              <cat.icon size={12} className={cat.color} /> {cat.label}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {filtered.map((tip, i) => (
            <motion.div key={tip.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="glass p-6 rounded-[2.5rem] border-border/50 hover:border-accent/20 transition-all">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-surface-brighter border border-border flex items-center justify-center shrink-0">
                  <span className="font-display text-lg font-bold text-accent/40">{tip.avatar}</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold">{tip.user}</span>
                    <span className="text-[8px] text-text-muted">{tip.time}</span>
                    <div className="flex items-center gap-1.5 ml-auto">
                      <MapPin size={10} className="text-accent" />
                      <span className="text-[8px] font-black uppercase tracking-widest text-accent">{tip.destination}</span>
                    </div>
                  </div>
                  <p className="text-xs text-text-muted font-medium leading-relaxed mb-4">{tip.text}</p>
                  <div className="flex items-center gap-4">
                    <button onClick={() => toggleLike(tip.id)} className={`flex items-center gap-1.5 text-[10px] transition-all ${tip.liked ? 'text-accent' : 'text-text-muted hover:text-accent'}`}>
                      <Heart size={12} fill={tip.liked ? 'currentColor' : 'none'} /> {tip.likes}
                    </button>
                    <button className="flex items-center gap-1.5 text-[10px] text-text-muted hover:text-accent transition-all">
                      <MessageCircle size={12} /> Partager
                    </button>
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