"use client";

import Sidebar from "@/components/dashboard/Sidebar";
import { motion, type Variants } from "framer-motion";
import { useState } from "react";
import { AlertTriangle, Shield, MapPin, Phone, Bell, CheckCircle, X, Users, Radio, Navigation, Eye, EyeOff, MessageCircle, AlertCircle } from "lucide-react";

const MOCK_ALERTS = [
  { id: 'a1', destination: 'Bali', type: 'weather', severity: 'warning' as const, title: 'Alerte pluies intenses', description: 'Fortes précipitations prévues dans le sud de Bali cette semaine. Risques d\'inondations localisées.', date: '2026-07-18', source: 'Météo France' },
  { id: 'a2', destination: 'Bali', type: 'security', severity: 'info' as const, title: 'Sécurité routière', description: 'Augmentation des contrôles de police sur les axes principaux. Assurez-vous d\'avoir votre permis international.', date: '2026-07-16', source: 'Ambassade de France' },
  { id: 'a3', destination: 'Marrakech', type: 'political', severity: 'critical' as const, title: 'Manifestations prévues', description: 'Rassemblement annoncé place Jemaa el-Fna ce week-end. Évitez le secteur en fin de journée.', date: '2026-07-20', source: 'Consulat' },
];

const SEVERITY_COLORS = { info: 'text-accent', warning: 'text-warning', critical: 'text-danger' };
const SEVERITY_BG = { info: 'bg-accent/10', warning: 'bg-warning/10', critical: 'bg-danger/10' };
const SEVERITY_LABELS = { info: 'Info', warning: 'Attention', critical: 'Critique' };

export default function SOSPage() {
  const [sosActive, setSosActive] = useState(false);
  const [sharingLocation, setSharingLocation] = useState(true);
  const [countdown, setCountdown] = useState(5);
  const [sosTriggered, setSosTriggered] = useState(false);

  const triggerSOS = () => {
    setSosTriggered(true);
    setSosActive(true);
    let c = 5;
    const interval = setInterval(() => {
      c--;
      setCountdown(c);
      if (c <= 0) {
        clearInterval(interval);
      }
    }, 1000);
    setTimeout(() => {
      setSosActive(false);
    }, 6000);
  };

  return (
    <div className="flex min-h-screen bg-background text-text-primary relative">
      {/* Decorative blur blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-danger/10 rounded-full blur-[150px]" />
        <div className="absolute -bottom-40 -left-40 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[120px]" />
      </div>
      <Sidebar />
      <main className="flex-1 ml-[240px] p-10 max-w-6xl relative z-10">
        <header className="mb-12">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="gradient-text font-display text-4xl font-bold tracking-tighter mb-2">Sécurité</motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="text-text-muted text-sm font-medium">SOS, position partagée et alertes destination.</motion.p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left — SOS & Position */}
          <div className="lg:col-span-1 space-y-6">
            {/* SOS Button */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card-danger p-8 rounded-[3rem] text-center">
              <motion.button
                onClick={triggerSOS}
                disabled={sosActive}
                animate={sosTriggered ? { scale: [1, 1.05, 1] } : {}}
                transition={sosTriggered ? { repeat: Infinity, duration: 1 } : {}}
                whileHover={!sosActive ? { scale: 1.05, boxShadow: "0 0 40px rgba(239,68,68,0.3)" } : {}}
                whileTap={!sosActive ? { scale: 0.95 } : {}}
                className={`relative w-48 h-48 rounded-full flex flex-col items-center justify-center transition-all mx-auto ${sosActive ? 'bg-danger' : 'bg-danger/20 hover:bg-danger/30 border-2 border-danger/50'}`}
              >
                {sosTriggered && countdown > 0 ? (
                  <>
                    <span className="font-display text-6xl font-bold text-white">{countdown}</span>
                    <span className="text-[10px] text-white/80 font-black uppercase tracking-widest mt-1">Envoi...</span>
                  </>
                ) : sosActive ? (
                  <>
                    <AlertTriangle size={40} className="text-white animate-pulse" />
                    <span className="text-white text-sm font-bold mt-2">SOS Envoyé</span>
                    <span className="text-white/60 text-[9px] font-medium">Contacts notifiés</span>
                  </>
                ) : (
                  <>
                    <AlertTriangle size={40} className="text-danger" />
                    <span className="text-danger text-lg font-black mt-2 uppercase tracking-widest">SOS</span>
                    <span className="text-danger/60 text-[9px] font-medium">Alerte immédiate</span>
                  </>
                )}
                {!sosActive && (
                  <motion.div animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.1, 0.3] }} transition={{ duration: 3, repeat: Infinity }}
                    className="absolute inset-0 rounded-full border-2 border-danger" />
                )}
              </motion.button>
              {sosActive && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 p-4 rounded-2xl bg-danger/10 border border-danger/20">
                  <p className="text-[10px] text-danger font-medium text-center">Alerte envoyée à vos contacts d'urgence. Position partagée en temps réel.</p>
                </motion.div>
              )}
            </motion.div>

            {/* Position Sharing */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-6 rounded-[2.5rem]">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Radio size={16} className="text-accent" />
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-accent">Position</span>
                </div>
                <button onClick={() => setSharingLocation(!sharingLocation)} className={`w-12 h-6 rounded-full transition-all relative ${sharingLocation ? 'bg-accent' : 'bg-white/10'}`}>
                  <motion.div animate={{ x: sharingLocation ? 24 : 2 }} className="w-5 h-5 bg-background rounded-full absolute top-0.5" />
                </button>
              </div>
              <p className="text-[10px] text-text-muted font-medium mb-4">Votre position est visible par vos contacts de confiance.</p>
              <div className="bg-accent/5 border border-accent/10 p-4 rounded-2xl flex items-center gap-3">
                <MapPin size={14} className="text-accent" />
                <span className="text-[9px] font-medium">-8.5181, 115.2590 · Ubud, Bali</span>
              </div>
            </motion.div>

            {/* Signalement */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-6 rounded-[2.5rem]">
              <div className="flex items-center gap-3 mb-4">
                <Shield size={16} className="text-accent" />
                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-accent">Signalement</h3>
              </div>
              <p className="text-[10px] text-text-muted font-medium mb-4 leading-relaxed">Signalez un comportement inapproprié ou un utilisateur suspect.</p>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                className="btn-shadowset border-danger/30 text-danger hover:bg-danger/10 hover:border-danger/50 w-full flex items-center justify-center gap-2"
              >
                <AlertCircle size={12} /> Signaler un utilisateur
              </motion.button>
            </motion.div>
          </div>

          {/* Right — Alerts */}
          <div className="lg:col-span-2">
            <h3 className="section-label mb-6">Alertes destination</h3>
            <div className="space-y-4">
              {MOCK_ALERTS.map((alert, i) => (
                <motion.div key={alert.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className={`glass-card p-6 rounded-[2.5rem] transition-all ${alert.severity === 'critical' ? 'glass-card-danger' : alert.severity === 'warning' ? 'border-warning/20 bg-warning/5' : ''}`}>
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${SEVERITY_BG[alert.severity]} ${SEVERITY_COLORS[alert.severity]}`}>
                      {alert.type === 'weather' ? <AlertTriangle size={16} /> : alert.type === 'security' ? <Shield size={16} /> : <Bell size={16} />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <div className="flex items-center gap-2">
                          <MapPin size={10} className="text-accent" />
                          <span className="text-[9px] font-bold text-accent">{alert.destination}</span>
                        </div>
                        <span className={`badge ${alert.severity === 'critical' ? 'badge-danger' : alert.severity === 'warning' ? 'badge-warning' : 'badge-accent'}`}>
                          {SEVERITY_LABELS[alert.severity]}
                        </span>
                        <span className="text-[8px] text-text-muted ml-auto">{alert.date}</span>
                      </div>
                      <h3 className="font-display text-base font-bold mb-1">{alert.title}</h3>
                      <p className="text-[10px] text-text-muted font-medium leading-relaxed">{alert.description}</p>
                      <span className="text-[8px] text-text-muted mt-2 block">Source : {alert.source}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
