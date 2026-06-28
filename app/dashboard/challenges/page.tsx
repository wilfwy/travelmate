"use client";

import Sidebar from "@/components/dashboard/Sidebar";
import { motion, type Variants } from "framer-motion";
import { useState } from "react";
import { Trophy, Sparkles } from "lucide-react";

const MOCK_CHALLENGES = [
  { id: 'c1', emoji: '🍜', title: 'Street Food Master', description: 'Goûtez 5 plats de rue différents dans 3 quartiers distincts.', points: 50, category: 'gastronomie' as const, status: 'inprogress' as const },
  { id: 'c2', emoji: '🌋', title: 'Volcan Explorer', description: 'Gravissez un volcan actif et prenez une photo au sommet.', points: 100, category: 'aventure' as const, status: 'todo' as const },
  { id: 'c3', emoji: '📸', title: 'Golden Hour Hunter', description: 'Capturez le lever ET le coucher du soleil au même endroit.', points: 75, category: 'photo' as const, status: 'done' as const },
  { id: 'c4', emoji: '🤝', title: '3 New Friends', description: 'Engagez la conversation avec 3 voyageurs dans votre auberge.', points: 60, category: 'social' as const, status: 'todo' as const },
  { id: 'c5', emoji: '🗺️', title: 'Off the Grid', description: 'Passez une journée sans GPS ni carte, uniquement à l\'instinct.', points: 90, category: 'exploration' as const, status: 'todo' as const },
  { id: 'c6', emoji: '🍳', title: 'Cooking Class', description: 'Prenez un cours de cuisine locale et reproduisez la recette chez vous.', points: 70, category: 'gastronomie' as const, status: 'done' as const },
];

const CATEGORIES = ['gastronomie', 'exploration', 'social', 'photo', 'aventure'];
const EMOJIS: Record<string, string> = { gastronomie: '🍜', exploration: '🗺️', social: '🤝', photo: '📸', aventure: '🌋' };

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
const itemAnim: Variants = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } } };

export default function ChallengesPage() {
  type ChallengeStatus = "todo" | "inprogress" | "done";
  const [challenges, setChallenges] = useState<{ id: string; emoji: string; title: string; description: string; points: number; category: string; status: ChallengeStatus }[]>(
    MOCK_CHALLENGES.map(c => ({ ...c, status: c.status as ChallengeStatus }))
  );
  const [filter, setFilter] = useState('');

  const toggleStatus = (id: string) => {
    setChallenges(prev => prev.map(c => {
      if (c.id !== id) return c;
      const next = c.status === 'todo' ? 'inprogress' : c.status === 'inprogress' ? 'done' : 'todo';
      return { ...c, status: next as typeof c.status };
    }));
  };

  const filtered = filter ? challenges.filter(c => c.category === filter) : challenges;
  const totalPoints = challenges.filter(c => c.status === 'done').reduce((sum, c) => sum + c.points, 0);
  const allPoints = challenges.reduce((sum, c) => sum + c.points, 0);

  return (
    <div className="flex min-h-screen bg-background text-text-primary">
      <Sidebar />
      <main className="flex-1 ml-[240px] p-10 max-w-5xl relative">
        <div className="fixed top-[-200px] right-[-200px] w-[500px] h-[500px] bg-accent/5 blur-3xl rounded-full pointer-events-none" />
        <div className="fixed bottom-[-200px] left-[-200px] w-[400px] h-[400px] bg-accent/5 blur-3xl rounded-full pointer-events-none" />
        <motion.div initial="hidden" animate="show" variants={container}>
        <header className="flex items-center justify-between mb-12">
          <div>
            <h1 className="font-display text-4xl font-bold tracking-tighter mb-2 gradient-text">Défis voyageur</h1>
            <p className="text-text-muted text-sm font-medium">Transformez chaque voyage en aventure ludique.</p>
          </div>
          <div className="flex items-center gap-3 glass-card px-6 py-3 rounded-full border-border/50">
            <Trophy size={16} className="text-yellow-400" />
            <span className="font-bold text-lg">{totalPoints}</span>
            <span className="text-[9px] text-text-muted font-black uppercase tracking-widest">pts</span>
          </div>
        </header>

        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {CATEGORIES.map(cat => (
            <motion.button key={cat} onClick={() => setFilter(filter === cat ? '' : cat)}
              whileHover={{ scale: 1.02, x: 2 }} whileTap={{ scale: 0.97 }}
              className={`tag px-5 py-3 rounded-xl border text-[8px] font-black uppercase tracking-widest whitespace-nowrap flex items-center gap-2 transition-all ${filter === cat ? 'tag-active bg-accent/10 border-accent text-accent' : 'bg-[#161616] border-white/5 text-text-muted hover:border-white/20'}`}>
              <span>{EMOJIS[cat]}</span> {cat}
            </motion.button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((challenge, i) => (
            <motion.div key={challenge.id} variants={itemAnim}
              whileHover={{ scale: 1.02, x: 2 }} whileTap={{ scale: 0.97 }}
              className={`glass-card-hoverable p-6 rounded-[2.5rem] border transition-all cursor-pointer group ${challenge.status === 'done' ? 'glass-card-success' : challenge.status === 'inprogress' ? 'border-accent/30 bg-accent/5' : 'border-border/50'}`}
              onClick={() => toggleStatus(challenge.id)}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{challenge.emoji}</span>
                  <div>
                    <h3 className="font-display text-base font-bold tracking-tight">{challenge.title}</h3>
                    <div className={`badge text-[8px] ${challenge.status === 'done' ? 'badge-success' : challenge.status === 'inprogress' ? 'badge-warning' : 'badge-accent'}`}>
                      {challenge.status === 'done' ? '✅ Complété' : challenge.status === 'inprogress' ? '🔄 En cours' : '📋 À faire'}
                    </div>
                  </div>
                </div>
                <div className={`badge text-[9px] ${challenge.status === 'done' ? 'badge-success' : 'badge-accent'}`}>
                  +{challenge.points} pts
                </div>
              </div>
              <p className="text-[10px] text-text-muted font-medium leading-relaxed">{challenge.description}</p>
            </motion.div>
          ))}
        </div>
        </motion.div>
      </main>
    </div>
  );
}