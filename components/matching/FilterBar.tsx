"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useFilterStore } from "@/store/useAppStore";
import { SlidersHorizontal, X, RotateCcw, MapPin, DollarSign, Calendar, Users, Shield, Tag } from "lucide-react";
import type { VerificationLevelType } from "@/types";

interface FilterBarProps {
  isOpen: boolean;
  onClose: () => void;
}

const TRAVEL_STYLES = ["Adventure", "Cultural", "Relax", "Party", "Nature", "Foodie", "Luxury", "Budget"];
const GENDERS = ["Homme", "Femme", "Non-binaire", "Tous"];
const VERIFICATION_LABELS = ["0 - Aucune", "1 - Email", "2 - Identité", "3 - Live"];

export default function FilterBar({ isOpen, onClose }: FilterBarProps) {
  const { filters, setFilter, resetFilters } = useFilterStore();
  const [localFilters, setLocalFilters] = useState({ ...filters });

  const applyFilters = () => {
    Object.entries(localFilters).forEach(([key, value]) => {
      setFilter(key as keyof typeof filters, value);
    });
    onClose();
  };

  const toggleArrayItem = (field: "gender" | "travelStyle", value: string) => {
    setLocalFilters((prev) => ({
      ...prev,
      [field]: prev[field].includes(value)
        ? prev[field].filter((v) => v !== value)
        : [...prev[field], value],
    }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-background/90 backdrop-blur-2xl"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-lg glass p-10 rounded-[3.5rem] border-white/10 shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-accent/5 border border-accent/10 flex items-center justify-center">
                  <SlidersHorizontal size={18} className="text-accent" />
                </div>
                <h2 className="font-display text-2xl font-bold tracking-tighter">Filtres</h2>
              </div>
              <button onClick={onClose} className="text-text-muted hover:text-text-primary transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="space-y-8">
              {/* Destination */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <MapPin size={14} className="text-accent" />
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-text-muted">Destination</span>
                </div>
                <input
                  type="text"
                  placeholder="Où voulez-vous aller ?"
                  className="w-full bg-[#161616] border border-white/5 p-4 rounded-xl outline-none focus:border-accent/30 transition-all text-sm font-medium"
                  value={localFilters.destination}
                  onChange={(e) => setLocalFilters({ ...localFilters, destination: e.target.value })}
                />
              </div>

              {/* Budget */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <DollarSign size={14} className="text-accent" />
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-text-muted">Budget</span>
                </div>
                <div className="flex gap-4 items-center">
                  <input
                    type="number"
                    placeholder="Min"
                    className="w-full bg-[#161616] border border-white/5 p-4 rounded-xl outline-none focus:border-accent/30 transition-all text-sm font-medium"
                    value={localFilters.budgetMin}
                    onChange={(e) => setLocalFilters({ ...localFilters, budgetMin: Number(e.target.value) })}
                  />
                  <span className="text-text-muted text-xs">—</span>
                  <input
                    type="number"
                    placeholder="Max"
                    className="w-full bg-[#161616] border border-white/5 p-4 rounded-xl outline-none focus:border-accent/30 transition-all text-sm font-medium"
                    value={localFilters.budgetMax}
                    onChange={(e) => setLocalFilters({ ...localFilters, budgetMax: Number(e.target.value) })}
                  />
                  <span className="text-text-muted text-[10px] font-black uppercase tracking-widest">$</span>
                </div>
              </div>

              {/* Age Range */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Users size={14} className="text-accent" />
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-text-muted">Âge</span>
                </div>
                <div className="flex gap-4 items-center">
                  <input
                    type="number"
                    placeholder="18"
                    min={18}
                    max={99}
                    className="w-full bg-[#161616] border border-white/5 p-4 rounded-xl outline-none focus:border-accent/30 transition-all text-sm font-medium"
                    value={localFilters.ageMin}
                    onChange={(e) => setLocalFilters({ ...localFilters, ageMin: Number(e.target.value) })}
                  />
                  <span className="text-text-muted text-xs">—</span>
                  <input
                    type="number"
                    placeholder="80"
                    min={18}
                    max={99}
                    className="w-full bg-[#161616] border border-white/5 p-4 rounded-xl outline-none focus:border-accent/30 transition-all text-sm font-medium"
                    value={localFilters.ageMax}
                    onChange={(e) => setLocalFilters({ ...localFilters, ageMax: Number(e.target.value) })}
                  />
                  <span className="text-text-muted text-[10px] font-black uppercase tracking-widest">ans</span>
                </div>
              </div>

              {/* Gender */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Users size={14} className="text-accent" />
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-text-muted">Genre</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {GENDERS.map((g) => (
                    <button
                      key={g}
                      onClick={() => toggleArrayItem("gender", g)}
                      className={`px-4 py-2 rounded-xl border text-[9px] font-black uppercase tracking-widest transition-all ${
                        localFilters.gender.includes(g)
                          ? "bg-accent/10 border-accent text-accent"
                          : "bg-[#161616] border-white/5 text-text-muted hover:border-white/20"
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              {/* Travel Style */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Tag size={14} className="text-accent" />
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-text-muted">Style de voyage</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {TRAVEL_STYLES.map((style) => (
                    <button
                      key={style}
                      onClick={() => toggleArrayItem("travelStyle", style)}
                      className={`px-4 py-2 rounded-xl border text-[9px] font-black uppercase tracking-widest transition-all ${
                        localFilters.travelStyle.includes(style)
                          ? "bg-accent/10 border-accent text-accent"
                          : "bg-[#161616] border-white/5 text-text-muted hover:border-white/20"
                      }`}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>

              {/* Verification Level */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Shield size={14} className="text-accent" />
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-text-muted">Niveau de vérification min.</span>
                </div>
                <div className="flex gap-2">
                  {VERIFICATION_LABELS.map((label, i) => (
                    <button
                      key={label}
                      onClick={() => setLocalFilters({ ...localFilters, verificationLevelMin: i as VerificationLevelType })}
                      className={`flex-1 py-3 rounded-xl border text-[8px] font-black uppercase tracking-widest transition-all ${
                        localFilters.verificationLevelMin === i
                          ? "bg-accent/10 border-accent text-accent"
                          : "bg-[#161616] border-white/5 text-text-muted hover:border-white/20"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Date Range */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Calendar size={14} className="text-accent" />
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-text-muted">Période</span>
                </div>
                <div className="flex gap-4 items-center">
                  <input
                    type="date"
                    className="w-full bg-[#161616] border border-white/5 p-4 rounded-xl outline-none focus:border-accent/30 transition-all text-sm font-medium text-text-muted"
                    value={localFilters.dateRange?.[0] || ""}
                    onChange={(e) =>
                      setLocalFilters({
                        ...localFilters,
                        dateRange: [e.target.value, localFilters.dateRange?.[1] || ""] as [string, string],
                      })
                    }
                  />
                  <span className="text-text-muted text-xs">—</span>
                  <input
                    type="date"
                    className="w-full bg-[#161616] border border-white/5 p-4 rounded-xl outline-none focus:border-accent/30 transition-all text-sm font-medium text-text-muted"
                    value={localFilters.dateRange?.[1] || ""}
                    onChange={(e) =>
                      setLocalFilters({
                        ...localFilters,
                        dateRange: [localFilters.dateRange?.[0] || "", e.target.value] as [string, string],
                      })
                    }
                  />
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between mt-10 pt-6 border-t border-white/5">
              <button
                onClick={() => { resetFilters(); setLocalFilters({ ...filters }); }}
                className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-text-muted hover:text-text-primary transition-all"
              >
                <RotateCcw size={12} /> Réinitialiser
              </button>
              <div className="flex gap-3">
                <button
                  onClick={onClose}
                  className="px-6 py-3 border border-border rounded-xl text-[10px] font-black uppercase tracking-widest text-text-muted hover:bg-surface transition-all"
                >
                  Annuler
                </button>
                <button
                  onClick={applyFilters}
                  className="px-8 py-3 bg-accent text-background rounded-xl text-[10px] font-black uppercase tracking-[0.2em] hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_0_20px_rgba(59,130,246,0.2)]"
                >
                  Appliquer
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}