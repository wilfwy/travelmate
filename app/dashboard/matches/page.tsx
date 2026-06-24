"use client";

import Sidebar from "@/components/dashboard/Sidebar";
import MatchCard from "@/components/match/MatchCard";
import FilterBar from "@/components/matching/FilterBar";
import { useMatchStore, usePlanStore, useFilterStore } from "@/store/useAppStore";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Sparkles, AlertCircle, SlidersHorizontal, MapPin, Plane } from "lucide-react";
import Link from "next/link";

export default function MatchesPage() {
  const { matches, liked, skipped, likeMatch, skipMatch } = useMatchStore();
  const { canMatch } = usePlanStore();
  const { filters } = useFilterStore();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showFilters, setShowFilters] = useState(false);

  const currentMatch = matches[currentIndex];
  const isOut = currentIndex >= matches.length;

  const handleLike = () => {
    if (!canMatch()) {
      alert("Plan limit reached! Upgrade to Premium for unlimited matches.");
      return;
    }
    likeMatch(currentMatch.id);
    setCurrentIndex(currentIndex + 1);
  };

  const handleSkip = () => {
    skipMatch(currentMatch.id);
    setCurrentIndex(currentIndex + 1);
  };

  const hasActiveFilters = filters.destination || filters.gender.length > 0 || filters.travelStyle.length > 0 ||
    filters.ageMin > 18 || filters.ageMax < 80 || filters.budgetMax < 10000 || filters.verificationLevelMin > 0;

  return (
    <div className="flex min-h-screen bg-background text-text-primary">
      <Sidebar />
      
      <main className="flex-1 ml-[240px] p-10 flex flex-col relative overflow-hidden h-screen">
        <header className="mb-12">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-display text-4xl font-bold tracking-tighter mb-2">Discovery</h1>
              <p className="text-text-muted text-sm font-medium">Find companions who match your vibe and itinerary.</p>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/dashboard/nearby">
                <button className="px-4 py-2.5 border border-border rounded-xl text-[10px] font-black uppercase tracking-widest text-text-muted hover:bg-surface transition-all flex items-center gap-2">
                  <MapPin size={14} /> Qui est là
                </button>
              </Link>
              <Link href="/dashboard/flights">
                <button className="px-4 py-2.5 border border-border rounded-xl text-[10px] font-black uppercase tracking-widest text-text-muted hover:bg-surface transition-all flex items-center gap-2">
                  <Plane size={14} /> Vols
                </button>
              </Link>
              <button
                onClick={() => setShowFilters(true)}
                className={`px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all flex items-center gap-2 ${
                  hasActiveFilters
                    ? "bg-accent text-background"
                    : "border border-border text-text-muted hover:bg-surface"
                }`}
              >
                <SlidersHorizontal size={14} />
                Filtres
                {hasActiveFilters && <span className="w-2 h-2 bg-background rounded-full" />}
              </button>
            </div>
          </div>
        </header>

        <div className="flex-1 flex items-center justify-center relative">
          <div className="w-full max-w-sm relative aspect-[3/4]">
            <AnimatePresence mode="popLayout">
              {matches.slice(currentIndex, currentIndex + 3).map((match, i) => (
                <motion.div
                  key={match.id}
                  style={{ 
                    zIndex: 10 - i,
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%'
                  }}
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ 
                    opacity: 1 - i * 0.2, 
                    scale: 1 - i * 0.05, 
                    y: i * 20,
                    pointerEvents: i === 0 ? 'auto' : 'none'
                  }}
                  exit={{ 
                    opacity: 0, 
                    scale: 1.1, 
                    x: 300, 
                    rotate: 15,
                    transition: { duration: 0.4, ease: "easeIn" }
                  }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <MatchCard 
                    match={match} 
                    onLike={handleLike} 
                    onSkip={handleSkip} 
                  />
                </motion.div>
              ))}

              {isOut && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center w-full"
                >
                  <div className="w-24 h-24 bg-accent/5 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 border border-accent/10">
                    <Sparkles className="text-accent" size={32} />
                  </div>
                  <h3 className="font-display text-3xl font-bold mb-4 tracking-tighter">Discovery Complete</h3>
                  <p className="text-text-muted text-sm leading-relaxed mb-8 max-w-[240px] mx-auto font-medium">
                    We're finding more nomads for you. Check back later or expand your destinations.
                  </p>
                  <button 
                    onClick={() => setCurrentIndex(0)}
                    className="px-8 py-4 rounded-xl border border-accent text-accent text-[10px] font-black uppercase tracking-[0.2em] hover:bg-accent/5 transition-all"
                  >
                    Refresh Feed
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white/5 rounded-full" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-white/5 rounded-full opacity-50" />
          </div>
        </div>

        <div className="mt-12 flex justify-center">
          <div className="glass px-6 py-3 rounded-full border-white/5 flex items-center gap-3 bg-accent/5">
            <AlertCircle size={14} className="text-accent" />
            <span className="text-[9px] font-black uppercase tracking-[0.2em] text-accent">
              Daily Limit: <span className="text-text-primary">{liked.length} / 5</span>
            </span>
          </div>
        </div>
      </main>

      <FilterBar isOpen={showFilters} onClose={() => setShowFilters(false)} />
    </div>
  );
}