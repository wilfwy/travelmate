"use client";

import Sidebar from "@/components/dashboard/Sidebar";
import { useNearbyStore } from "@/store/useAppStore";
import { motion } from "framer-motion";
import { useState } from "react";
import { MapPin, Users, Navigation, RefreshCw, Filter, MessageCircle, Eye, EyeOff, Loader2 } from "lucide-react";

export default function NearbyPage() {
  const { travelers, refresh } = useNearbyStore();
  const [showOnlyAvailable, setShowOnlyAvailable] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const filteredTravelers = showOnlyAvailable
    ? travelers.filter(t => t.status === "available")
    : travelers;

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      refresh();
      setIsRefreshing(false);
    }, 1500);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "available": return "bg-match-green";
      case "busy": return "bg-yellow-400";
      case "away": return "bg-text-muted";
      default: return "bg-text-muted";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "available": return "Disponible";
      case "busy": return "Occupé";
      case "away": return "Absent";
      default: return status;
    }
  };

  return (
    <div className="flex min-h-screen bg-background text-text-primary">
      <Sidebar />
      <main className="flex-1 ml-[240px] p-10 max-w-6xl">
        <header className="flex items-center justify-between mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <h1 className="font-display text-4xl font-bold tracking-tighter">Qui est là ?</h1>
              <div className="px-3 py-1 bg-accent/5 border border-accent/10 rounded-full text-[9px] font-black uppercase tracking-widest text-accent">
                {filteredTravelers.length} voyageurs
              </div>
            </div>
            <p className="text-text-muted text-sm font-medium">Voyageurs à proximité, prêts à partager un moment.</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowOnlyAvailable(!showOnlyAvailable)}
              className={`px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all flex items-center gap-2 ${
                showOnlyAvailable ? "bg-match-green/10 border border-match-green/20 text-match-green" : "border border-border text-text-muted hover:bg-surface"
              }`}
            >
              {showOnlyAvailable ? <Eye size={14} /> : <EyeOff size={14} />}
              {showOnlyAvailable ? "Disponibles" : "Tous"}
            </button>
            <button
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="px-4 py-2.5 border border-border rounded-xl text-[10px] font-black uppercase tracking-widest text-text-muted hover:bg-surface transition-all flex items-center gap-2"
            >
              <RefreshCw size={14} className={isRefreshing ? "animate-spin" : ""} />
              Actualiser
            </button>
          </div>
        </header>

        {/* Mini Map Area */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-8 rounded-[3.5rem] border-border/50 mb-10 relative overflow-hidden"
        >
          <div className="flex items-center gap-4 mb-6">
            <Navigation size={18} className="text-accent" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-text-muted">À proximité</span>
            <span className="text-[9px] text-accent font-black uppercase tracking-widest ml-auto">Ubud, Bali</span>
          </div>
          <div className="relative h-48 rounded-[2.5rem] bg-surface border border-border overflow-hidden">
            {/* Animated dots representing travelers */}
            {filteredTravelers.map((t, i) => (
              <motion.div
                key={t.uid}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: i * 0.15, type: "spring" }}
                className="absolute"
                style={{ top: `${20 + i * 15}%`, left: `${15 + i * 20}%` }}
              >
                <div className="relative">
                  <div className={`w-4 h-4 rounded-full ${t.status === "available" ? "bg-match-green" : "bg-text-muted"} shadow-[0_0_10px_rgba(59,130,246,0.3)]`} />
                  <motion.div
                    animate={{ scale: [1, 1.5], opacity: [0.4, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 rounded-full border border-accent"
                  />
                </div>
                <span className="absolute top-full left-1/2 -translate-x-1/2 mt-1 text-[7px] font-black text-text-muted whitespace-nowrap">
                  {t.name}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Travelers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredTravelers.map((traveler, i) => (
            <motion.div
              key={traveler.uid}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass p-6 rounded-[2.5rem] border-border/50 hover:border-accent/20 transition-all group"
            >
              <div className="flex items-start gap-5">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full bg-surface-brighter border border-border flex items-center justify-center">
                    <span className="font-display text-2xl font-bold text-accent/40">{traveler.name[0]}</span>
                  </div>
                  <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-background ${getStatusColor(traveler.status)}`} />
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-3">
                      <h3 className="font-display text-lg font-bold tracking-tight">{traveler.name}, {traveler.age}</h3>
                      <div className="px-2 py-0.5 bg-accent/5 border border-accent/10 rounded-full text-[7px] font-black text-accent">
                        {traveler.compatibility}%
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-[10px] text-text-muted mb-3">
                    <MapPin size={10} className="text-accent" />
                    <span>{traveler.location}</span>
                    <span className="w-1 h-1 bg-border rounded-full" />
                    <Navigation size={10} className="text-accent" />
                    <span>{traveler.distance}</span>
                  </div>

                  <div className="flex items-center gap-2 mb-4">
                    <span className={`px-2 py-0.5 rounded-full text-[7px] font-black uppercase tracking-widest ${
                      traveler.status === "available" ? "bg-match-green/10 text-match-green" :
                      traveler.status === "busy" ? "bg-yellow-400/10 text-yellow-400" :
                      "bg-text-muted/10 text-text-muted"
                    }`}>
                      {getStatusLabel(traveler.status)}
                    </span>
                    <span className="text-[8px] text-text-muted font-medium">Actif il y a {traveler.lastActive}</span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {traveler.tags.map((tag) => (
                      <span key={tag} className="px-2.5 py-1 bg-[#161616] border border-white/5 rounded-full text-[7px] font-black uppercase tracking-widest text-text-muted">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button className="w-full py-3 border border-accent/20 text-accent rounded-xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-accent/5 transition-all flex items-center justify-center gap-2">
                    <MessageCircle size={12} /> Contacter
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredTravelers.length === 0 && (
          <div className="glass p-16 rounded-[3.5rem] border-border/50 text-center">
            <Users size={48} className="text-text-muted mx-auto mb-4 opacity-30" />
            <h3 className="font-display text-2xl font-bold mb-2">Aucun voyageur à proximité</h3>
            <p className="text-text-muted text-sm font-medium">Réessayez plus tard ou élargissez votre zone.</p>
          </div>
        )}
      </main>
    </div>
  );
}