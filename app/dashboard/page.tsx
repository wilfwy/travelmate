"use client";

import Sidebar from "@/components/dashboard/Sidebar";
import WorldMap from "@/components/dashboard/WorldMap";
import { useUserStore, useMatchStore, useMessageStore, useItineraryStore } from "@/store/useAppStore";
import { motion } from "framer-motion";
import { Heart, MessageSquare, Map, Zap, Clock, ArrowRight, MapPin } from "lucide-react";

export default function DashboardPage() {
  const { user } = useUserStore();
  const { matches, matchesThisMonth } = useMatchStore();
  const { conversations } = useMessageStore();
  const { events } = useItineraryStore();

  const stats = [
    { label: "Correspondances actives", value: matches.length, icon: Heart, color: "text-accent" },
    { label: "Messages non lus", value: 3, icon: MessageSquare, color: "text-blue-400" },
    { label: "Voyages planifiés", value: events.length, icon: Map, color: "text-green-400" },
    { label: "Compatibilité moy.", value: "92%", icon: Zap, color: "text-yellow-400" },
  ];

  return (
    <div className="flex min-h-screen bg-background text-text-primary">
      <Sidebar />
      
      <main className="flex-1 ml-[240px] p-12 max-w-[1600px] mx-auto">
        <header className="mb-16 flex items-end justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-accent">Statut: Actif</span>
              <div className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
            </div>
            <h1 className="font-display text-6xl font-bold tracking-tighter mb-4 leading-[0.8]">
              Bonjour, {user?.name?.split(' ')[0] || "Ami"}
            </h1>
            <p className="text-text-muted text-sm font-medium max-w-md leading-relaxed">
              Votre réseau est actuellement actif dans 6 villes. Vous avez 3 connexions en attente et 1 mise à jour d'itinéraire partagé.
            </p>
          </div>
          <div className="flex gap-3">
            <button className="btn-shadowset">
              Voir l'itinéraire
            </button>
            <button className="btn-shadowset-accent">
              Trouver des correspondances
            </button>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass p-8 rounded-[2.5rem] border-border/50 hover:border-accent/20 transition-all group relative overflow-hidden"
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-8">
                  <div className={`w-10 h-10 rounded-xl bg-surface-brighter border border-border flex items-center justify-center ${stat.color}`}>
                    <stat.icon size={18} />
                  </div>
                  <div className="text-[10px] font-black text-text-muted group-hover:text-text-primary transition-colors">+12%</div>
                </div>
                <div className="text-4xl font-display font-bold mb-2 tracking-tighter">{stat.value}</div>
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-text-muted">{stat.label}</p>
              </div>
              <div className="absolute bottom-0 right-0 translate-y-1/2 translate-x-1/2 w-24 h-24 bg-accent/5 blur-2xl rounded-full group-hover:bg-accent/10 transition-colors" />
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Content */}
          <div className="col-span-12 lg:col-span-8 space-y-16">
            {/* World Map Section */}
            <section>
              <h2 className="section-label">Activité mondiale</h2>
              <div className="glass p-10 rounded-[3.5rem] border-border/50 overflow-hidden relative">
                <WorldMap />
              </div>
            </section>

            {/* Recent Matches Feed */}
            <section>
              <div className="flex items-center justify-between mb-8">
                <h2 className="section-label mb-0 flex-1">Recommandé pour vous</h2>
                <button className="text-[10px] font-black uppercase tracking-widest text-text-muted hover:text-accent transition-all flex items-center gap-2 group">
                  Explorer tout <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {matches.slice(0, 3).map((match, i) => (
                  <motion.div
                    key={match.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="glass p-8 rounded-[3rem] border-border/50 group cursor-pointer hover:border-accent/20 transition-all relative overflow-hidden"
                  >
                    <div className="relative mb-8">
                      <div className="w-full aspect-square rounded-[2.5rem] bg-surface-brighter border border-border flex items-center justify-center group-hover:scale-105 transition-transform">
                        <span className="font-display text-5xl font-bold text-accent/30">
                          {match.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div className="absolute -bottom-3 -right-3 w-12 h-12 glass rounded-2xl flex items-center justify-center border-accent/20 text-[11px] font-black text-accent shadow-xl">
                        {match.compatibilityScore}%
                      </div>
                    </div>
                    <h3 className="font-display text-xl mb-1 tracking-tight">{match.name}, {match.age}</h3>
                    <div className="flex items-center gap-2 text-text-muted mb-6">
                      <span className="text-[10px] font-black uppercase tracking-widest">{match.nationality}</span>
                      <span className="w-1 h-1 bg-border rounded-full" />
                      <span className="text-[10px] font-bold">Prochaine: {match.nextDestination}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {match.sharedTraits.slice(0, 2).map(trait => (
                        <span key={trait} className="px-3 py-1.5 bg-surface-brighter border border-border rounded-xl text-[9px] font-black uppercase tracking-widest text-text-muted">
                          {trait}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Panel */}
          <div className="col-span-12 lg:col-span-4 space-y-16">
            {/* Upcoming Destinations */}
            <section>
              <h2 className="section-label">Votre voyage</h2>
              <div className="space-y-4">
                {['Bali', 'Kyoto', 'Zermatt'].map((dest, i) => (
                  <div key={dest} className="glass p-6 rounded-[2.5rem] border-border/50 flex items-center justify-between group cursor-pointer hover:border-accent/20 transition-all">
                    <div className="flex items-center gap-5">
                      <div className="w-12 h-12 rounded-2xl bg-surface-brighter border border-border flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
                        <MapPin size={20} />
                      </div>
                      <div>
                        <div className="text-sm font-bold tracking-tight mb-0.5">{dest}</div>
                        <div className="text-[10px] text-text-muted font-black uppercase tracking-widest">Dans {12 + i * 5} jours</div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end">
                      <div className="w-2 h-2 bg-accent rounded-full mb-1 shadow-[0_0_10px_rgba(59,130,246,0.3)]" />
                      <span className="text-[8px] font-black text-accent uppercase tracking-[0.2em]">Actif</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Activity Feed */}
            <section>
              <h2 className="section-label">Mises à jour en direct</h2>
              <div className="glass p-8 rounded-[3rem] border-border/50 space-y-8">
                {[
                  { user: 'Marc', action: 'a partagé un nouvel itinéraire pour Bali', time: 'Il y a 2m' },
                  { user: 'Sarah', action: 'a rejoint votre réseau', time: 'Il y a 1h' },
                  { user: 'Alex', action: 'a aimé votre voyage à Kyoto', time: 'Il y a 3h' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 group cursor-pointer">
                    <div className="w-8 h-8 rounded-full bg-surface-brighter border border-border flex items-center justify-center text-[10px] font-black text-accent shrink-0">
                      {item.user[0]}
                    </div>
                    <div className="flex-1">
                      <p className="text-[11px] leading-relaxed">
                        <span className="font-black text-text-primary uppercase tracking-tighter mr-1">{item.user}</span>
                        <span className="text-text-muted font-medium">{item.action}</span>
                      </p>
                      <span className="text-[9px] font-black text-text-muted uppercase tracking-widest mt-1 block">{item.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}