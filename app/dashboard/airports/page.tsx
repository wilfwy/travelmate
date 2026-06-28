"use client";

import Sidebar from "@/components/dashboard/Sidebar";
import { motion, type Variants } from "framer-motion";
import { useState } from "react";
import { Plane, Search, MapPin, Wifi, Coffee, ShoppingBag, Luggage, Clock, Navigation } from "lucide-react";

const AIRPORTS = [
  { code: 'DPS', name: 'Aéroport International Ngurah Rai', city: 'Bali', zones: [
    { id: 'z1', label: 'Terminal International', detail: 'Vols long-courriers', status: 'Ouvert', statusColor: 'text-match-green', services: ['Duty Free', 'Lounge', 'WiFi', 'Restaurants'] },
    { id: 'z2', label: 'Terminal Domestique', detail: 'Vols intérieurs Indonésie', status: 'Ouvert', statusColor: 'text-match-green', services: ['WiFi', 'Café', 'ATM'] },
    { id: 'z3', label: 'Zone Arrivée', detail: 'Livraison bagages & sortie', status: 'Fluide', statusColor: 'text-blue-400', services: ['Bagages', 'Taxi', 'e-SIM'] },
  ]},
  { code: 'CDG', name: 'Aéroport Charles de Gaulle', city: 'Paris', zones: [
    { id: 'z4', label: 'Terminal 2E', detail: 'Vols internationaux', status: 'Ouvert', statusColor: 'text-match-green', services: ['Lounge', 'Duty Free', 'Restaurants', 'Douche'] },
    { id: 'z5', label: 'Terminal 2F', detail: 'Schengen', status: 'Modéré', statusColor: 'text-yellow-400', services: ['WiFi', 'Shopping', 'Café'] },
    { id: 'z6', label: 'Gare TGV', detail: 'Correspondance ferroviaire', status: 'Ouvert', statusColor: 'text-match-green', services: ['Train', 'Consigne', 'Restauration'] },
  ]},
];

export default function AirportsPage() {
  const [selected, setSelected] = useState(AIRPORTS[0]);
  const [search, setSearch] = useState('');

  const filtered = AIRPORTS.filter(a => a.code.toLowerCase().includes(search.toLowerCase()) || a.city.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="flex min-h-screen bg-background text-text-primary">
      <Sidebar />
      <main className="flex-1 ml-[240px] p-10 max-w-6xl relative">
        <div className="fixed top-60 right-1/3 w-96 h-96 bg-accent/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="fixed bottom-40 left-1/4 w-72 h-72 bg-blue-500/5 blur-[100px] rounded-full pointer-events-none" />

        <motion.header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
          <h1 className="font-display text-4xl font-bold tracking-tighter mb-2"><span className="gradient-text">Plans d&apos;aéroports</span></h1>
          <p className="text-text-muted text-sm font-medium">Naviguez dans les aéroports comme un pro.</p>
        </motion.header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-1 space-y-4">
            <div className="relative">
              <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
              <input type="text" placeholder="Code ou ville..." className="input pl-10"
                value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            {filtered.map(airport => (
              <motion.button key={airport.code} onClick={() => setSelected(airport)} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                className={`w-full text-left p-5 rounded-2xl border transition-all ${selected.code === airport.code ? 'glass-card border-accent/30 bg-accent/5' : 'glass border-white/5 hover:border-white/20'}`}>
                <div className="flex items-center gap-3 mb-1">
                  <Plane size={14} className="text-accent" />
                  <span className="font-bold text-sm">{airport.code}</span>
                </div>
                <div className="text-[9px] text-text-muted font-medium">{airport.name}</div>
                <div className="text-[9px] text-text-muted">{airport.city}</div>
              </motion.button>
            ))}
          </motion.div>

          <div className="lg:col-span-3">
            <motion.div key={selected.code} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <div className="glass-card p-8 rounded-[3rem] relative overflow-hidden">
                <div className="absolute -top-32 -left-32 w-64 h-64 bg-accent/5 blur-[100px] rounded-full" />
                <div className="flex items-center gap-4 mb-8 relative z-10">
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200 }} className="w-14 h-14 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center"><Plane size={24} className="text-accent" /></motion.div>
                  <div>
                    <h2 className="font-display text-3xl font-bold tracking-tighter">{selected.code}</h2>
                    <p className="text-[10px] text-text-muted font-medium">{selected.name}</p>
                  </div>
                </div>
                <div className="relative h-64 rounded-[2.5rem] bg-surface border border-border overflow-hidden mb-8">
                  <div className="absolute inset-0 flex items-center justify-center opacity-20">
                    <Plane size={80} strokeWidth={0.5} className="text-accent" />
                  </div>
                  {selected.zones.map((zone, i) => (
                    <motion.div key={zone.id} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.2, type: "spring" }}
                      className="absolute glass px-4 py-3 rounded-2xl border-white/10 flex items-center gap-3"
                      style={{ top: `${20 + i * 25}%`, left: `${10 + i * 15}%` }}>
                      <MapPin size={14} className="text-accent" />
                      <span className="text-[9px] font-bold">{zone.label}</span>
                    </motion.div>
                  ))}
                </div>
                <div className="grid gap-4 relative z-10">
                  {selected.zones.map((zone, i) => (
                    <motion.div key={zone.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                      className="glass-card glass-card-hoverable p-6 rounded-[2.5rem] relative overflow-hidden">
                      <div className="absolute -top-16 -right-16 w-32 h-32 bg-accent/5 blur-[60px] rounded-full group-hover:bg-accent/10 transition-colors" />
                      <div className="flex items-center justify-between mb-4 relative z-10">
                        <div>
                          <h3 className="font-display text-lg font-bold">{zone.label}</h3>
                          <p className="text-[10px] text-text-muted">{zone.detail}</p>
                        </div>
                        <span className={`badge ${zone.statusColor === 'text-match-green' ? 'badge-success' : zone.statusColor === 'text-yellow-400' ? 'badge-warning' : 'badge-accent'}`}>
                          {zone.status}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2 relative z-10">
                        {zone.services.map(s => (
                          <span key={s} className="tag text-[9px] flex items-center gap-1.5">
                            {s === 'WiFi' ? <Wifi size={10} /> : s === 'Restaurants' || s === 'Café' || s === 'Restauration' ? <Coffee size={10} /> : s === 'Shopping' || s === 'Duty Free' ? <ShoppingBag size={10} /> : s === 'Bagages' || s === 'Consigne' ? <Luggage size={10} /> : <Clock size={10} />}
                            {s}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}