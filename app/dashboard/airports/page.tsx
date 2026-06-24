"use client";

import Sidebar from "@/components/dashboard/Sidebar";
import { motion } from "framer-motion";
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
      <main className="flex-1 ml-[240px] p-10 max-w-6xl">
        <header className="mb-12">
          <h1 className="font-display text-4xl font-bold tracking-tighter mb-2">Plans d'aéroports</h1>
          <p className="text-text-muted text-sm font-medium">Naviguez dans les aéroports comme un pro.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-1 space-y-4">
            <div className="relative">
              <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
              <input type="text" placeholder="Code ou ville..." className="w-full bg-[#161616] border border-white/5 p-3.5 pl-10 rounded-xl outline-none focus:border-accent/30 transition-all text-xs font-medium"
                value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            {filtered.map(airport => (
              <button key={airport.code} onClick={() => setSelected(airport)}
                className={`w-full text-left p-5 rounded-2xl border transition-all ${selected.code === airport.code ? 'bg-accent/5 border-accent/20' : 'bg-[#161616] border-white/5 hover:border-white/20'}`}>
                <div className="flex items-center gap-3 mb-1">
                  <Plane size={14} className="text-accent" />
                  <span className="font-bold text-sm">{airport.code}</span>
                </div>
                <div className="text-[9px] text-text-muted font-medium">{airport.name}</div>
                <div className="text-[9px] text-text-muted">{airport.city}</div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-3">
            <motion.div key={selected.code} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <div className="glass p-8 rounded-[3rem] border-border/50">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-14 h-14 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center"><Plane size={24} className="text-accent" /></div>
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
                    <motion.div key={zone.id} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.2 }}
                      className="absolute glass px-4 py-3 rounded-2xl border-white/10 flex items-center gap-3"
                      style={{ top: `${20 + i * 25}%`, left: `${10 + i * 15}%` }}>
                      <MapPin size={14} className="text-accent" />
                      <span className="text-[9px] font-bold">{zone.label}</span>
                    </motion.div>
                  ))}
                </div>
                <div className="grid gap-4">
                  {selected.zones.map((zone, i) => (
                    <motion.div key={zone.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                      className="glass p-6 rounded-[2.5rem] border-border/50 hover:border-accent/20 transition-all">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="font-display text-lg font-bold">{zone.label}</h3>
                          <p className="text-[10px] text-text-muted">{zone.detail}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${zone.statusColor} ${zone.statusColor === 'text-match-green' ? 'bg-match-green/10' : zone.statusColor === 'text-yellow-400' ? 'bg-yellow-400/10' : 'bg-blue-400/10'}`}>
                          {zone.status}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {zone.services.map(s => (
                          <span key={s} className="px-3 py-1.5 bg-[#161616] border border-white/5 rounded-xl text-[8px] font-black uppercase tracking-widest text-text-muted flex items-center gap-1.5">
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