"use client";

import Sidebar from "@/components/dashboard/Sidebar";
import { motion } from "framer-motion";
import { useState } from "react";
import { AlertTriangle, Shield, MapPin, Phone, Bell, CheckCircle, X, Users, Radio, Navigation, Eye, EyeOff, MessageCircle, AlertCircle } from "lucide-react";

const MOCK_ALERTS = [
  { id: 'a1', destination: 'Bali', type: 'weather', severity: 'warning' as const, title: 'Alerte pluies intenses', description: 'Fortes précipitations prévues dans le sud de Bali cette semaine. Risques d\'inondations localisées.', date: '2026-07-18', source: 'Météo France' },
  { id: 'a2', destination: 'Bali', type: 'security', severity: 'info' as const, title: 'Sécurité routière', description: 'Augmentation des contrôles de police sur les axes principaux. Assurez-vous d\'avoir votre permis international.', date: '2026-07-16', source: 'Ambassade de France' },
  { id: 'a3', destination: 'Marrakech', type: 'political', severity: 'critical' as const, title: 'Manifestations prévues', description: 'Rassemblement annoncé place Jemaa el-Fna ce week-end. Évitez le secteur en fin de journée.', date: '2026-07-20', source: 'Consulat' },
];

const SEVERITY_COLORS = { info: 'text-blue-400', warning: 'text-yellow-400', critical: 'text-red-400' };
const SEVERITY_BG = { info: 'bg-blue-400/10', warning: 'bg-yellow-400/10', critical: 'bg-red-400/10' };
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
    <div className="flex min-h-screen bg-background text-text-primary">
      <Sidebar />
      <main className="flex-1 ml-[240px] p-10 max-w-6xl">
        <header className="mb-12">
          <h1 className="font-display text-4xl font-bold tracking-tighter mb-2">Sécurité</h1>
          <p className="text-text-muted text-sm font-medium">SOS, position partagée et alertes destination.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left — SOS & Position */}
          <div className="lg:col-span-1 space-y-6">
            {/* SOS Button */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
              <motion.button
                onClick={triggerSOS}
                disabled={sosActive}
                animate={sosTriggered ? { scale: [1, 1.05, 1] } : {}}
                transition={sosTriggered ? { repeat: Infinity, duration: 1 } : {}}
                className={`relative w-48 h-48 rounded-full flex flex-col items-center justify-center transition-all mx-auto ${sosActive ? 'bg-red-500' : 'bg-red-500/20 hover:bg-red-500/30 border-2 border-red-500/50'}`}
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
                    <AlertTriangle size={40} className="text-red-400" />
                    <span className="text-red-400 text-lg font-black mt-2 uppercase tracking-widest">SOS</span>
                    <span className="text-red-400/60 text-[9px] font-medium">Alerte immédiate</span>
                  </>
                )}
                {!sosActive && (
                  <motion.div animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.1, 0.3] }} transition={{ duration: 3, repeat: Infinity }}
                    className="absolute inset-0 rounded-full border-2 border-red-400" />
                )}
              </motion.button>
              {sosActive && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 glass p-4 rounded-2xl border-red-500/20 bg-red-500/10">
                  <p className="text-[10px] text-red-400 font-medium text-center">Alerte envoyée à vos contacts d'urgence. Position partagée en temps réel.</p>
                </motion.div>
              )}
            </motion.div>

            {/* Position Sharing */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass p-6 rounded-[2.5rem] border-border/50">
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
              <div className="glass p-4 rounded-2xl border-white/5 bg-accent/5 flex items-center gap-3">
                <MapPin size={14} className="text-accent" />
                <span className="text-[9px] font-medium">-8.5181, 115.2590 · Ubud, Bali</span>
              </div>
            </motion.div>

            {/* Signalement */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass p-6 rounded-[2.5rem] border-border/50">
              <div className="flex items-center gap-3 mb-4">
                <Shield size={16} className="text-accent" />
                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-accent">Signalement</h3>
              </div>
              <p className="text-[10px] text-text-muted font-medium mb-4 leading-relaxed">Signalez un comportement inapproprié ou un utilisateur suspect.</p>
              <button className="w-full py-3 border border-red-400/20 text-red-400 rounded-xl text-[9px] font-black uppercase tracking-[0.2em] hover:bg-red-400/5 transition-all flex items-center justify-center gap-2">
                <AlertCircle size={12} /> Signaler un utilisateur
              </button>
            </motion.div>
          </div>

          {/* Right — Alerts */}
          <div className="lg:col-span-2">
            <h3 className="section-label mb-6">Alertes destination</h3>
            <div className="space-y-4">
              {MOCK_ALERTS.map((alert, i) => (
                <motion.div key={alert.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                  className={`glass p-6 rounded-[2.5rem] border transition-all ${alert.severity === 'critical' ? 'border-red-500/20 bg-red-500/5' : alert.severity === 'warning' ? 'border-yellow-400/20 bg-yellow-400/5' : 'border-border/50'}`}>
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-xl ${SEVERITY_BG[alert.severity]} flex items-center justify-center ${SEVERITY_COLORS[alert.severity]}`}>
                      {alert.type === 'weather' ? <AlertTriangle size={16} /> : alert.type === 'security' ? <Shield size={16} /> : <Bell size={16} />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <div className="flex items-center gap-2">
                          <MapPin size={10} className="text-accent" />
                          <span className="text-[9px] font-bold text-accent">{alert.destination}</span>
                        </div>
                        <span className={`px-2 py-0.5 rounded-full text-[7px] font-black uppercase tracking-widest ${SEVERITY_BG[alert.severity]} ${SEVERITY_COLORS[alert.severity]}`}>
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