"use client";

import Sidebar from "@/components/dashboard/Sidebar";
import WorldMap from "@/components/dashboard/WorldMap";
import { useUserStore, useMatchStore, useMessageStore, useItineraryStore } from "@/store/useAppStore";
import { motion, type Variants } from "framer-motion";
import { Heart, MessageSquare, Map, Zap, ArrowRight, MapPin, Activity, Users, Star, TrendingUp } from "lucide-react";
import Link from "next/link";

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const itemAnim: Variants = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } } };

export default function DashboardPage() {
  const { user } = useUserStore();
  const { matches, matchesThisMonth } = useMatchStore();
  const { conversations } = useMessageStore();
  const { events } = useItineraryStore();

  const stats = [
    { label: "Correspondances actives", value: matches.length, icon: Heart, color: "text-accent", change: "+12%" },
    { label: "Messages non lus", value: conversations.length, icon: MessageSquare, color: "text-blue-400", change: "+3" },
    { label: "Voyages planifiés", value: events.length, icon: Map, color: "text-match-green", change: "+2" },
    { label: "Compatibilité moy.", value: "92%", icon: Zap, color: "text-yellow-400", change: "+5%" },
  ];

  return (
    <div className="flex min-h-screen bg-background text-text-primary">
      <Sidebar />
      
      <main className="flex-1 ml-[240px] p-10 max-w-[1600px] mx-auto">
        <motion.div initial="hidden" animate="show" variants={container}>
          <motion.header variants={itemAnim} className="mb-12">
            <div className="flex items-center gap-2 mb-4">
              <span className="badge badge-accent animate-pulse-glow">
                <Activity size={10} /> Statut: Actif
              </span>
            </div>
            <div className="flex items-end justify-between">
              <div>
                <h1 className="font-display text-5xl font-bold tracking-tighter mb-3">
                  Bonjour, <span className="gradient-text">{user?.name?.split(' ')[0] || "Ami"}</span>
                </h1>
                <p className="text-text-muted text-sm font-medium max-w-md leading-relaxed">
                  Votre réseau est actif dans <span className="text-accent font-bold">6 villes</span>.
                  Vous avez <span className="text-accent font-bold">3 connexions</span> en attente.
                </p>
              </div>
              <div className="flex gap-3">
                <Link href="/dashboard/trips">
                  <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="btn-shadowset">
                    Voir l&apos;itinéraire
                  </motion.button>
                </Link>
                <Link href="/dashboard/matches">
                  <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="btn-shadowset-accent flex items-center gap-2">
                    <Users size={12} /> Trouver des correspondances
                  </motion.button>
                </Link>
              </div>
            </div>
          </motion.header>

          {/* Stats Grid */}
          <motion.div variants={itemAnim} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="glass-card glass-card-hoverable p-8 rounded-[2.5rem] relative overflow-hidden"
              >
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-11 h-11 rounded-xl bg-surface-brighter border border-border flex items-center justify-center ${stat.color}`}>
                      <stat.icon size={20} />
                    </div>
                    <span className="badge badge-success text-[9px]">{stat.change}</span>
                  </div>
                  <div className="text-4xl font-display font-bold mb-2 tracking-tighter">{stat.value}</div>
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-text-muted">{stat.label}</p>
                </div>
                <div className="absolute bottom-0 right-0 translate-y-1/2 translate-x-1/2 w-28 h-28 bg-accent/5 blur-3xl rounded-full group-hover:bg-accent/10 transition-colors" />
              </motion.div>
            ))}
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Main Content */}
            <div className="col-span-12 lg:col-span-8 space-y-14">
              {/* World Map Section */}
              <motion.section variants={itemAnim}>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="section-label mb-0 flex-1">Activité mondiale</h2>
                  <div className="flex items-center gap-2 text-[10px] font-black text-text-muted uppercase tracking-widest">
                    <TrendingUp size={12} className="text-match-green" />
                    <span className="text-match-green">+24%</span>
                    <span className="ml-1">ce mois</span>
                  </div>
                </div>
                <div className="glass p-8 rounded-[3rem] border-border/50 overflow-hidden relative">
                  <WorldMap />
                </div>
              </motion.section>

              {/* Recent Matches Feed */}
              <motion.section variants={itemAnim}>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="section-label mb-0 flex-1">Recommandé pour vous</h2>
                  <Link href="/dashboard/matches">
                    <button className="text-[10px] font-black uppercase tracking-widest text-text-muted hover:text-accent transition-all flex items-center gap-2 group">
                      Explorer tout <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {matches.slice(0, 3).map((match, i) => (
                    <motion.div
                      key={match.id}
                      className="glass-card glass-card-hoverable p-8 rounded-[3rem] relative overflow-hidden"
                    >
                      <div className="relative mb-6">
                        <div className="w-full aspect-square rounded-[2.5rem] bg-gradient-to-br from-surface-brighter to-surface border border-border flex items-center justify-center overflow-hidden">
                          <span className="font-display text-5xl font-bold text-accent/30 select-none">
                            {match.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div className="absolute -bottom-3 -right-3 w-12 h-12 glass rounded-2xl flex items-center justify-center border-accent/20 text-[11px] font-black text-accent shadow-xl animate-float">
                          {match.compatibilityScore}%
                        </div>
                      </div>
                      <h3 className="font-display text-xl mb-1 tracking-tight">{match.name}, {match.age}</h3>
                      <div className="flex items-center gap-2 text-text-muted mb-4">
                        <span className="text-[10px] font-black uppercase tracking-widest">{match.nationality}</span>
                        <span className="w-1 h-1 bg-border rounded-full" />
                        <span className="text-[10px] font-bold">Prochaine: {match.nextDestination}</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {match.sharedTraits.slice(0, 3).map(trait => (
                          <span key={trait} className="tag text-[9px]">{trait}</span>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.section>
            </div>

            {/* Right Panel */}
            <div className="col-span-12 lg:col-span-4 space-y-10">
              {/* Upcoming Destinations */}
              <motion.section variants={itemAnim}>
                <h2 className="section-label">Votre voyage</h2>
                <div className="space-y-3">
                  {[
                    { dest: 'Bali', days: 12, flag: '🇮🇩' },
                    { dest: 'Kyoto', days: 17, flag: '🇯🇵' },
                    { dest: 'Zermatt', days: 24, flag: '🇨🇭' },
                  ].map((item, i) => (
                    <motion.div
                      key={item.dest}
                      whileHover={{ x: 4 }}
                      className="glass-card glass-card-hoverable p-5 rounded-[2rem] flex items-center justify-between"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-surface-brighter border border-border flex items-center justify-center text-2xl">
                          {item.flag}
                        </div>
                        <div>
                          <div className="text-sm font-bold tracking-tight mb-0.5">{item.dest}</div>
                          <div className="text-[10px] text-text-muted font-black uppercase tracking-widest">Dans {item.days} jours</div>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className="status-dot status-dot-online" />
                        <span className="text-[8px] font-black text-match-green uppercase tracking-[0.2em]">Actif</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.section>

              {/* Activity Feed */}
              <motion.section variants={itemAnim}>
                <h2 className="section-label">Mises à jour en direct</h2>
                <div className="glass p-6 rounded-[2.5rem] border-border/50 space-y-6">
                  {[
                    { user: 'Marc', action: 'a partagé un itinéraire pour Bali', time: 'Il y a 2m', color: 'text-accent' },
                    { user: 'Sarah', action: 'a rejoint votre réseau', time: 'Il y a 1h', color: 'text-match-green' },
                    { user: 'Alex', action: 'a aimé votre voyage à Kyoto', time: 'Il y a 3h', color: 'text-yellow-400' },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      whileHover={{ x: 4 }}
                      className="flex gap-4 group cursor-pointer items-start"
                    >
                      <div className={`w-9 h-9 rounded-full bg-surface-brighter border border-border flex items-center justify-center text-[10px] font-black shrink-0 ${item.color}`}>
                        {item.user[0]}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] leading-relaxed">
                          <span className="font-black text-text-primary uppercase tracking-tighter mr-1">{item.user}</span>
                          <span className="text-text-muted font-medium">{item.action}</span>
                        </p>
                        <span className="text-[9px] font-black text-text-muted/60 uppercase tracking-widest mt-1 block">{item.time}</span>
                      </div>
                      <div className="w-2 h-2 rounded-full bg-accent/30 mt-1.5 shrink-0" />
                    </motion.div>
                  ))}
                </div>
              </motion.section>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
