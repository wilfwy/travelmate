"use client";

import { motion } from "framer-motion";
import { Match } from "@/lib/mock-data";
import { MapPin, Check, X } from "lucide-react";

interface MatchCardProps {
  match: Match;
  onLike: () => void;
  onSkip: () => void;
}

export default function MatchCard({ match, onLike, onSkip }: MatchCardProps) {
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-[#60A5FA]"; // Accent
    if (score >= 75) return "text-blue-300/70";
    return "text-blue-200/50";
  };

  return (
    <motion.div
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={(e, info) => {
        if (info.offset.x > 100) onLike();
        if (info.offset.x < -100) onSkip();
      }}
      whileDrag={{ scale: 1.05 }}
      className="relative w-full max-w-sm aspect-[3/4] glass-card rounded-[3rem] p-1 group cursor-grab active:cursor-grabbing"
    >
      <div className="relative w-full h-full rounded-[2.8rem] overflow-hidden bg-surface">
        {/* Initials-based Avatar */}
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-surface to-background">
          <div className="relative">
            <div className="w-32 h-32 rounded-full border-2 border-accent/20 flex items-center justify-center">
              <span className="font-display text-5xl font-bold text-accent/40">{getInitials(match.name)}</span>
            </div>
            
            {/* Pulsing ring */}
            <motion.div 
              animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0, 0.2] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute inset-0 rounded-full border border-accent/30"
            />
          </div>
        </div>

        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent pointer-events-none" />

        {/* Compatibility Ring */}
        <div className="absolute top-8 right-8">
          <div className="relative w-16 h-16 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90">
              <circle
                cx="32"
                cy="32"
                r="28"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-white/5"
              />
              <motion.circle
                cx="32"
                cy="32"
                r="28"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray="175.9"
                initial={{ strokeDashoffset: 175.9 }}
                animate={{ strokeDashoffset: 175.9 * (1 - match.compatibilityScore / 100) }}
                transition={{ duration: 2, ease: "easeOut", delay: 0.2 }}
                className={getScoreColor(match.compatibilityScore)}
              />
            </svg>
            <span className="absolute text-[10px] font-black text-text-primary tracking-tighter">{match.compatibilityScore}%</span>
          </div>
        </div>

        {/* Info */}
        <div className="absolute bottom-10 left-10 right-10">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="font-display text-3xl font-bold text-text-primary tracking-tighter">
              {match.name}, {match.age}
            </h3>
            <span className="text-xs font-black uppercase tracking-widest text-text-muted">{match.nationality}</span>
          </div>

          <div className="flex items-center gap-2 text-accent mb-6">
            <MapPin size={14} />
            <span className="text-xs font-bold tracking-tight">Next: {match.nextDestination}</span>
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {match.sharedTraits.map(trait => (
              <span key={trait} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-black uppercase tracking-widest text-text-muted">
                {trait}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button 
              onClick={(e) => { e.stopPropagation(); onLike(); }}
              className="flex-1 btn-shadowset-accent flex items-center justify-center gap-2"
            >
              <Check size={12} /> Connect
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); onSkip(); }}
              className="btn-shadowset"
            >
              Skip
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
