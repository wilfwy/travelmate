"use client";

import Sidebar from "@/components/dashboard/Sidebar";
import MatchCard from "@/components/match/MatchCard";
import FilterBar from "@/components/matching/FilterBar";
import { useMatchStore, usePlanStore, useFilterStore } from "@/store/useAppStore";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { useState } from "react";
import { Sparkles, AlertCircle, SlidersHorizontal, MapPin, Plane } from "lucide-react";
import Link from "next/link";

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
const itemAnim: Variants = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } } };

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
        <motion.div initial="hidden" animate="show" variants={container} className="flex flex-col flex-1">
          {/* Decorative blur blobs */}
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-accent/5 blur-3xl rounded-full pointer-events-none animate-pulse-glow" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/5 blur-3xl rounded-full pointer-events-none" />

          <motion.header variants={itemAnim} className="mb-12">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="font-display text-4xl font-bold tracking-tighter mb-2">
                  <span className="gradient-text">Discovery</span>
                </h1>
                <p className="text-text-muted text-sm font-medium">Find companions who match your vibe and itinerary.</p>
              </div>
              <div className="flex items-center gap-3">
                <Link href="/dashboard/nearby">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className="btn-shadowset flex items-center gap-2"
                  >
                    <MapPin size={14} /> Qui est là
                  </motion.button>
                </Link>
                <Link href="/dashboard/flights">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className="btn-shadowset flex items-center gap-2"
                  >
                    <Plane size={14} /> Vols
                  </motion.button>
                </Link>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setShowFilters(true)}
                  className={`px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all flex items-center gap-2 ${
                    hasActiveFilters
                      ? "btn-shadowset-accent"
                      : "btn-shadowset"
                  }`}
                >
                  <SlidersHorizontal size={14} />
                  Filtres
                  {hasActiveFilters && <span className="badge badge-accent w-2 h-2 p-0 rounded-full" />}
                </motion.button>
              </div>
            </div>
          </motion.header>

          <motion.div variants={itemAnim} className="flex-1 flex items-center justify-center relative">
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
                    whileHover={i === 0 ? { scale: 1.02 } : undefined}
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
                    className="text-center w-full glass-card p-10 rounded-[3rem]"
                  >
                    <div className="w-24 h-24 bg-accent/5 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 border border-accent/10">
                      <Sparkles className="text-accent" size={32} />
                    </div>
                    <h3 className="font-display text-3xl font-bold mb-4 tracking-tighter">
                      <span className="gradient-text">Discovery Complete</span>
                    </h3>
                    <p className="text-text-muted text-sm leading-relaxed mb-8 max-w-[240px] mx-auto font-medium">
                      We&apos;re finding more nomads for you. Check back later or expand your destinations.
                    </p>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setCurrentIndex(0)}
                      className="btn-shadowset-accent px-8 py-4 text-[10px] font-black uppercase tracking-[0.2em]"
                    >
                      Refresh Feed
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white/5 rounded-full" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-white/5 rounded-full opacity-50" />
            </div>
          </motion.div>

          <motion.div variants={itemAnim} className="mt-12 flex justify-center">
            <div className="glass-card px-6 py-3 rounded-full flex items-center gap-3">
              <AlertCircle size={14} className="text-accent" />
              <span className="badge badge-accent text-[9px]">
                Daily Limit: <span className="text-text-primary">{liked.length} / 5</span>
              </span>
            </div>
          </motion.div>
        </motion.div>
      </main>

      <FilterBar isOpen={showFilters} onClose={() => setShowFilters(false)} />
    </div>
  );
}
