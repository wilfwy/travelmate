"use client";

import Sidebar from "@/components/dashboard/Sidebar";
import { useNearbyStore } from "@/store/useAppStore";
import { motion, type Variants } from "framer-motion";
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
      case "available": return "status-dot-online";
      case "busy": return "status-dot-away";
      case "away": return "status-dot-offline";
      default: return "status-dot-offline";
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
    <div className="flex min-h-screen bg-background text-text-primary relative">
      {/* Decorative blur blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-48 -right-32 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[150px]" />
        <div className="absolute -bottom-48 -left-32 w-[450px] h-[450px] bg-accent/5 rounded-full blur-[130px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-match-green/5 rounded-full blur-[100px]" />
      </div>
      <Sidebar />
      <main className="flex-1 ml-[240px] p-10 max-w-6xl relative z-10">
        <header className="flex items-center justify-between mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="gradient-text font-display text-4xl font-bold tracking-tighter">Qui est là ?</motion.h1>
              <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }} className="badge-accent badge">
                {filteredTravelers.length} voyageurs
              </motion.div>
            </div>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="text-text-muted text-sm font-medium">Voyageurs à proximité, prêts à partager un moment.</motion.p>
          </div>
          <div className="flex items-center gap-3">
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setShowOnlyAvailable(!showOnlyAvailable)}
              className={`btn-shadowset flex items-center gap-2 ${showOnlyAvailable ? 'btn-shadowset-accent' : ''}`}
            >
              {showOnlyAvailable ? <Eye size={14} /> : <EyeOff size={14} />}
              {showOnlyAvailable ? "Disponibles" : "Tous"}
            </motion.button>
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="btn-shadowset flex items-center gap-2"
            >
              <RefreshCw size={14} className={isRefreshing ? "animate-spin" : ""} />
              Actualiser
            </motion.button>
          </div>
        </header>

        {/* Mini Map Area */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-8 rounded-[3.5rem] mb-10 relative overflow-hidden"
        >
          <div className="flex items-center gap-4 mb-6">
            <Navigation size={18} className="text-accent" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-text-muted">À proximité</span>
            <span className="text-[9px] text-accent font-black uppercase tracking-widest ml-auto">Ubud, Bali</span>
          </div>
          <div className="relative h-48 rounded-[2.5rem] bg-surface border border-border overflow-hidden">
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
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="glass-card-hoverable glass-card p-6 rounded-[2.5rem]"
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
                      <div className="badge badge-accent">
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
                    <span className={`badge ${
                      traveler.status === "available" ? "badge-success" :
                      traveler.status === "busy" ? "badge-warning" :
                      "badge-accent"
                    }`}>
                      {getStatusLabel(traveler.status)}
                    </span>
                    <span className="text-[8px] text-text-muted font-medium">Actif il y a {traveler.lastActive}</span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {traveler.tags.map((tag) => (
                      <span key={tag} className="tag text-[9px]">{tag}</span>
                    ))}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    className="btn-shadowset-accent w-full flex items-center justify-center gap-2"
                  >
                    <MessageCircle size={12} /> Contacter
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredTravelers.length === 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-16 rounded-[3.5rem] text-center">
            <Users size={48} className="text-text-muted mx-auto mb-4 opacity-30" />
            <h3 className="font-display text-2xl font-bold mb-2">Aucun voyageur à proximité</h3>
            <p className="text-text-muted text-sm font-medium">Réessayez plus tard ou élargissez votre zone.</p>
          </motion.div>
        )}
      </main>
    </div>
  );
}
