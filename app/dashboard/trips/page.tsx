"use client";

import Sidebar from "@/components/dashboard/Sidebar";
import { motion } from "framer-motion";
import { useState } from "react";
import { MapPin, Calendar, DollarSign, Plus, Plane, Users, ArrowRight, MoreHorizontal, Edit3, Trash2, Sparkles, Check } from "lucide-react";
import Link from "next/link";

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
      <main className="flex-1 ml-[240px] p-10 max-w-6xl">
        <header className="flex items-center justify-between mb-12">
          <div>
            <h1 className="font-display text-4xl font-bold tracking-tighter mb-2">Mes voyages</h1>
            <p className="text-text-muted text-sm font-medium">Créez, planifiez et gérez vos aventures.</p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => setShowSerendipity(true)} className="px-5 py-3 border border-accent/20 text-accent rounded-xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-accent/5 transition-all flex items-center gap-2">
              <Sparkles size={14} /> Serendipity
            </button>
            <button onClick={() => setShowCreate(true)} className="px-5 py-3 bg-accent text-background rounded-xl text-[10px] font-black uppercase tracking-[0.2em] hover:scale-105 active:scale-95 transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(59,130,246,0.2)]">
              <Plus size={14} /> Nouveau voyage
            </button>
          </div>
        </header>

        {/* Trips Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_TRIPS.map((trip, i) => (
            <motion.div key={trip.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className="glass p-8 rounded-[3rem] border-border/50 hover:border-accent/20 transition-all group relative overflow-hidden"
            >
              <div className="text-4xl mb-6">{trip.emoji}</div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-display text-2xl font-bold tracking-tight">{trip.destination}</h3>
                <span className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${trip.status === 'confirmed' ? 'bg-match-green/10 text-match-green' : 'bg-yellow-400/10 text-yellow-400'}`}>
                  {trip.status}
                </span>
              </div>
              <p className="text-[10px] text-text-muted font-medium mb-6">{trip.country}</p>
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-[10px] text-text-muted">
                  <Calendar size={12} className="text-accent" />
                  <span>{trip.startDate} → {trip.endDate}</span>
                </div>
                <div className="flex items-center gap-3 text-[10px] text-text-muted">
                  <DollarSign size={12} className="text-accent" />
                  <span>{trip.budget}{trip.currency}</span>
                </div>
                <div className="flex items-center gap-3 text-[10px] text-text-muted">
                  <Plane size={12} className="text-accent" />
                  <span>{trip.itineraryDays} jours d'itinéraire</span>
                </div>
                <div className="flex items-center gap-3 text-[10px] text-text-muted">
                  <Users size={12} className="text-accent" />
                  <span>{trip.companions.length > 0 ? trip.companions.join(', ') : 'Solo'}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <Link href="/dashboard/itinerary" className="flex-1 py-3 bg-accent text-background rounded-xl text-[9px] font-black uppercase tracking-[0.2em] hover:scale-[1.02] active:scale-[0.98] transition-all text-center">
                  Itinéraire
                </Link>
                <Link href="/dashboard/wallet" className="flex-1 py-3 border border-border rounded-xl text-[9px] font-black uppercase tracking-[0.2em] text-text-muted hover:bg-surface transition-all text-center">
                  Budget
                </Link>
              </div>
            </motion.div>
          ))}
          {/* Create card */}
          <motion.button onClick={() => setShowCreate(true)} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="glass p-8 rounded-[3rem] border-dashed border-2 border-border/50 hover:border-accent/30 transition-all flex flex-col items-center justify-center gap-4 h-full min-h-[320px] group"
          >
            <div className="w-16 h-16 rounded-2xl bg-accent/5 border border-accent/10 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Plus size={28} className="text-accent" />
            </div>
            <span className="text-sm font-bold text-text-muted group-hover:text-accent transition-colors">Créer un voyage</span>
          </motion.button>
        </div>

        {/* Create Modal */}
        {showCreate && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={() => setShowCreate(false)} className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="relative w-full max-w-lg glass p-10 rounded-[3.5rem] border-white/10">
              <h2 className="font-display text-3xl font-bold mb-8 tracking-tighter">Nouveau voyage</h2>
              <div className="space-y-5">
                <div className="group">
                  <label className="text-[9px] font-black uppercase tracking-widest text-text-muted mb-2 block">Destination</label>
                  <input type="text" placeholder="Où allez-vous ?" className="w-full bg-[#161616] border border-white/5 p-4 rounded-xl outline-none focus:border-accent/30 transition-all text-sm font-medium"
                    value={form.destination} onChange={(e) => setForm({ ...form, destination: e.target.value })} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="group">
                    <label className="text-[9px] font-black uppercase tracking-widest text-text-muted mb-2 block">Départ</label>
                    <input type="date" className="w-full bg-[#161616] border border-white/5 p-4 rounded-xl outline-none focus:border-accent/30 transition-all text-sm"
                      value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} />
                  </div>
                  <div className="group">
                    <label className="text-[9px] font-black uppercase tracking-widest text-text-muted mb-2 block">Retour</label>
                    <input type="date" className="w-full bg-[#161616] border border-white/5 p-4 rounded-xl outline-none focus:border-accent/30 transition-all text-sm"
                      value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} />
                  </div>
                </div>
                <div className="group">
                  <label className="text-[9px] font-black uppercase tracking-widest text-text-muted mb-2 block">Budget estimé</label>
                  <div className="flex gap-3">
                    <input type="number" placeholder="2500" className="flex-1 bg-[#161616] border border-white/5 p-4 rounded-xl outline-none focus:border-accent/30 transition-all text-sm font-medium"
                      value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} />
                    <select className="bg-[#161616] border border-white/5 p-4 rounded-xl outline-none focus:border-accent/30 transition-all text-sm text-text-muted"
                      value={form.currency} onChange={(e) => setForm({ ...form, currency: e.target.value })}>
                      <option>€</option><option>$</option><option>£</option><option>¥</option>
                    </select>
                  </div>
                </div>
                <div className="flex gap-3 mt-3">
                  {BUDGET_RANGES.map(r => (
                    <button key={r} className={`flex-1 py-3 rounded-xl border text-[8px] font-black uppercase tracking-widest transition-all ${form.budget === r ? 'bg-accent/10 border-accent text-accent' : 'bg-[#161616] border-white/5 text-text-muted hover:border-white/20'}`}
                      onClick={() => setForm({ ...form, budget: r })}>{r}</button>
                  ))}
                </div>
              </div>
              <div className="flex gap-4 mt-10 pt-6 border-t border-white/5">
                <button onClick={() => setShowCreate(false)} className="flex-1 py-4 text-[10px] font-black uppercase tracking-widest text-text-muted hover:text-text-primary transition-all">Annuler</button>
                <button onClick={handleCreate} className="flex-1 py-4 bg-accent text-background rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2">
                  <Plane size={14} /> Créer le voyage
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {/* Serendipity Modal */}
        {showSerendipity && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={() => setShowSerendipity(false)} className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="relative w-full max-w-md glass p-10 rounded-[3.5rem] border-accent/20 bg-accent/5 text-center">
              <Sparkles size={40} className="text-accent mx-auto mb-6" />
              <h2 className="font-display text-3xl font-bold mb-4 tracking-tighter">Mode Serendipity</h2>
              <p className="text-text-muted text-sm mb-8 font-medium leading-relaxed">
                Laissez-nous vous surprendre. Nous générons un voyage aléatoire basé sur votre profil et vos préférences.
              </p>
              <div className="glass p-6 rounded-[2.5rem] border-white/5 mb-8 text-left">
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
                  <span className="text-xs font-medium text-text-muted">Match avec d'autres voyageurs au même moment</span>
                </div>
              </div>
              <button onClick={() => { setShowSerendipity(false); }} className="w-full py-5 bg-accent text-background rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_0_20px_rgba(59,130,246,0.3)]">
                Lancer Serendipity
              </button>
            </motion.div>
          </div>
        )}
      </main>
    </div>
  );
}