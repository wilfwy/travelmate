"use client";

import Sidebar from "@/components/dashboard/Sidebar";
import { motion, type Variants } from "framer-motion";
import { useState } from "react";
import { MapPin, Calendar, DollarSign, Plus, Plane, Users, ArrowRight, Edit3, Trash2, Sparkles, Check } from "lucide-react";
import Link from "next/link";

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
const itemAnim: Variants = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } } };

const MOCK_TRIPS = [
  { id: 't1', destination: 'Bali', country: 'Indonésie', emoji: '🇮🇩', startDate: '2026-07-15', endDate: '2026-07-30', budget: 2500, currency: '€', status: 'confirmed' as const, companions: ['Elena', 'Lukas'], itineraryDays: 7 },
  { id: 't2', destination: 'Kyoto', country: 'Japon', emoji: '🇯🇵', startDate: '2026-09-10', endDate: '2026-09-20', budget: 3500, currency: '€', status: 'planning' as const, companions: [], itineraryDays: 5 },
  { id: 't3', destination: 'Marrakech', country: 'Maroc', emoji: '🇲🇦', startDate: '2026-10-05', endDate: '2026-10-12', budget: 1200, currency: '€', status: 'planning' as const, companions: ['Marie'], itineraryDays: 3 },
];

const DESTINATIONS = ['Bali', 'Kyoto', 'Marrakech', 'Lisbonne', 'Zermatt', 'Bangkok', 'Hanoï', 'Bogota'];
const BUDGET_RANGES = ['Budget', 'Modéré', 'Confort', 'Premium'];

export default function TripsPage() {
  const [showCreate, setShowCreate] = useState(false);
  const [showSerendipity, setShowSerendipity] = useState(false);
  const [form, setForm] = useState({ destination: '', startDate: '', endDate: '', budget: '', currency: '€', companions: '' });

  const handleCreate = () => {
    setShowCreate(false);
  };

  return (
    <div className="flex min-h-screen bg-background text-text-primary">
      <Sidebar />
      <main className="flex-1 ml-[240px] p-10 max-w-6xl relative overflow-hidden">
        {/* Decorative blur blobs */}
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-accent/5 blur-3xl rounded-full pointer-events-none animate-pulse-glow" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/5 blur-3xl rounded-full pointer-events-none" />

        <motion.div initial="hidden" animate="show" variants={container}>
          <motion.header variants={itemAnim} className="flex items-center justify-between mb-12">
            <div>
              <h1 className="font-display text-4xl font-bold tracking-tighter mb-2">
                <span className="gradient-text">Mes voyages</span>
              </h1>
              <p className="text-text-muted text-sm font-medium">Créez, planifiez et gérez vos aventures.</p>
            </div>
            <div className="flex items-center gap-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setShowSerendipity(true)}
                className="btn-shadowset flex items-center gap-2"
              >
                <Sparkles size={14} /> Serendipity
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setShowCreate(true)}
                className="btn-shadowset-accent flex items-center gap-2"
              >
                <Plus size={14} /> Nouveau voyage
              </motion.button>
            </div>
          </motion.header>

          {/* Trips Grid */}
          <motion.div variants={itemAnim} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MOCK_TRIPS.map((trip, i) => (
              <motion.div
                key={trip.id}
                variants={itemAnim}
                whileHover={{ scale: 1.02, y: -4 }}
                className="glass-card glass-card-hoverable p-8 rounded-[3rem] relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2 group-hover:bg-accent/10 transition-colors" />
                <div className="text-4xl mb-6 relative z-10">{trip.emoji}</div>
                <div className="flex items-center justify-between mb-2 relative z-10">
                  <h3 className="font-display text-2xl font-bold tracking-tight">{trip.destination}</h3>
                  <span className={`badge ${trip.status === 'confirmed' ? 'badge-success' : 'badge-warning'}`}>
                    {trip.status}
                  </span>
                </div>
                <p className="text-[10px] text-text-muted font-medium mb-6 relative z-10">{trip.country}</p>
                <div className="space-y-3 mb-6 relative z-10">
                  <div className="flex items-center gap-3 text-[10px] text-text-muted">
                    <Calendar size={12} className="text-accent" />
                    <span>{trip.startDate} → {trip.endDate}</span>
                  </div>
                  <div className="flex items-center gap-3 text-[10px] text-text-muted">
                    <DollarSign size={12} className="text-accent" />
                    <span className="font-bold gradient-text">{trip.budget}{trip.currency}</span>
                  </div>
                  <div className="flex items-center gap-3 text-[10px] text-text-muted">
                    <Plane size={12} className="text-accent" />
                    <span>{trip.itineraryDays} jours d&apos;itinéraire</span>
                  </div>
                  <div className="flex items-center gap-3 text-[10px] text-text-muted">
                    <Users size={12} className="text-accent" />
                    <span>{trip.companions.length > 0 ? trip.companions.join(', ') : 'Solo'}</span>
                  </div>
                </div>
                <div className="flex gap-2 relative z-10">
                  <Link href="/dashboard/itinerary" className="flex-1">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      className="btn-shadowset-accent w-full py-3 text-[9px] font-black uppercase tracking-[0.2em]"
                    >
                      Itinéraire
                    </motion.button>
                  </Link>
                  <Link href="/dashboard/wallet" className="flex-1">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      className="btn-shadowset w-full py-3 text-[9px] font-black uppercase tracking-[0.2em]"
                    >
                      Budget
                    </motion.button>
                  </Link>
                </div>
              </motion.div>
            ))}
            {/* Create card */}
            <motion.button
              variants={itemAnim}
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setShowCreate(true)}
              className="glass-card glass-card-hoverable p-8 rounded-[3rem] border-dashed border-2 flex flex-col items-center justify-center gap-4 h-full min-h-[320px] group"
            >
              <div className="w-16 h-16 rounded-2xl bg-accent/5 border border-accent/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Plus size={28} className="text-accent" />
              </div>
              <span className="text-sm font-bold text-text-muted group-hover:text-accent transition-colors">Créer un voyage</span>
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Create Modal */}
        {showCreate && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={() => setShowCreate(false)} className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="relative w-full max-w-lg glass-card p-10 rounded-[3.5rem]">
              <h2 className="font-display text-3xl font-bold mb-8 tracking-tighter">
                <span className="gradient-text">Nouveau voyage</span>
              </h2>
              <div className="space-y-5">
                <div className="group">
                  <label className="section-label mb-2">Destination</label>
                  <input type="text" placeholder="Où allez-vous ?" className="input w-full"
                    value={form.destination} onChange={(e) => setForm({ ...form, destination: e.target.value })} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="group">
                    <label className="section-label mb-2">Départ</label>
                    <input type="date" className="input w-full"
                      value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} />
                  </div>
                  <div className="group">
                    <label className="section-label mb-2">Retour</label>
                    <input type="date" className="input w-full"
                      value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} />
                  </div>
                </div>
                <div className="group">
                  <label className="section-label mb-2">Budget estimé</label>
                  <div className="flex gap-3">
                    <input type="number" placeholder="2500" className="input flex-1"
                      value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} />
                    <select className="input"
                      value={form.currency} onChange={(e) => setForm({ ...form, currency: e.target.value })}>
                      <option>€</option><option>$</option><option>£</option><option>¥</option>
                    </select>
                  </div>
                </div>
                <div className="flex gap-3 mt-3">
                  {BUDGET_RANGES.map(r => (
                    <button key={r} className={`tag flex-1 py-3 text-center ${form.budget === r ? 'tag-accent' : ''}`}
                      onClick={() => setForm({ ...form, budget: r })}>{r}</button>
                  ))}
                </div>
              </div>
              <div className="flex gap-4 mt-10 pt-6 border-t border-border">
                <button onClick={() => setShowCreate(false)} className="flex-1 py-4 text-[10px] font-black uppercase tracking-widest text-text-muted hover:text-text-primary transition-all">Annuler</button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleCreate}
                  className="btn-shadowset-accent flex-1 py-4 text-[10px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2"
                >
                  <Plane size={14} /> Créer le voyage
                </motion.button>
              </div>
            </motion.div>
          </div>
        )}

        {/* Serendipity Modal */}
        {showSerendipity && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={() => setShowSerendipity(false)} className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="relative w-full max-w-md glass-card p-10 rounded-[3.5rem] border-accent/20 bg-accent/5 text-center">
              <Sparkles size={40} className="text-accent mx-auto mb-6" />
              <h2 className="font-display text-3xl font-bold mb-4 tracking-tighter">
                <span className="gradient-text">Mode Serendipity</span>
              </h2>
              <p className="text-text-muted text-sm mb-8 font-medium leading-relaxed">
                Laissez-nous vous surprendre. Nous générons un voyage aléatoire basé sur votre profil et vos préférences.
              </p>
              <div className="glass-card p-6 rounded-[2.5rem] mb-8 text-left">
                <div className="flex items-center gap-3 mb-4">
                  <Check size={16} className="text-match-green" />
                  <span className="text-xs font-medium text-text-muted">Destination surprise selon votre DNA</span>
                </div>
                <div className="flex items-center gap-3 mb-4">
                  <Check size={16} className="text-match-green" />
                  <span className="text-xs font-medium text-text-muted">Itinéraire généré par IA</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check size={16} className="text-match-green" />
                  <span className="text-xs font-medium text-text-muted">Match avec d&apos;autres voyageurs au même moment</span>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => { setShowSerendipity(false); }}
                className="btn-shadowset-accent w-full py-5 text-[10px] font-black uppercase tracking-[0.2em]"
              >
                Lancer Serendipity
              </motion.button>
            </motion.div>
          </div>
        )}
      </main>
    </div>
  );
}
