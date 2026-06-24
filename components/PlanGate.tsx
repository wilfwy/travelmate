"use client";

import { motion, AnimatePresence } from "framer-motion";
import { usePlanStore } from "@/store/useAppStore";
import { Check, X, Star } from "lucide-react";

import { useState } from "react";
import { PLANS } from "@/lib/plans";

export default function PlanGate({ children, feature }: { children: React.ReactNode, feature: string }) {
  const { plan, upgrade } = usePlanStore();
  const [showModal, setShowModal] = useState(false);

  if (plan === 'Premium') return <>{children}</>;

  return (
    <>
      <div className="relative group">
        <div className="blur-md pointer-events-none opacity-20 transition-all duration-700">
          {children}
        </div>
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-8 text-center bg-background/5 rounded-[3rem]">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center"
          >
            <div className="w-16 h-16 bg-accent/5 rounded-3xl flex items-center justify-center mb-6 border border-accent/20">
              <Star className="text-accent" size={24} />
            </div>
            <h3 className="font-display text-2xl font-bold mb-2 tracking-tighter">Premium Access Required</h3>
            <p className="text-[10px] text-text-muted font-black uppercase tracking-[0.3em] mb-8">{feature}</p>
            <button 
              onClick={() => setShowModal(true)}
              className="px-8 py-4 rounded-xl border border-accent text-accent text-[10px] font-black uppercase tracking-[0.2em] hover:bg-accent/5 transition-all shadow-[0_0_20px_rgba(201,185,154,0.1)]"
            >
              Unlock this Feature
            </button>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              className="absolute inset-0 bg-background/90 backdrop-blur-xl"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl glass p-12 rounded-[3.5rem] border-white/10 shadow-2xl overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8">
                <button onClick={() => setShowModal(false)} className="text-text-muted hover:text-white transition-colors">
                  <X size={24} />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-12">
                <div className="space-y-8">
                  <div>
                    <span className="text-accent text-[10px] font-black uppercase tracking-[0.4em] mb-4 block">Membership</span>
                    <h2 className="font-display text-4xl font-bold tracking-tighter leading-tight">Elevate your journey</h2>
                  </div>
                  
                  <div className="space-y-4">
                    {PLANS.PREMIUM.features.map(f => (
                      <div key={f} className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center">
                          <Check size={10} className="text-accent" />
                        </div>
                        <span className="text-xs font-bold text-text-muted">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col justify-center items-center bg-accent/5 rounded-[2.5rem] p-10 border border-accent/10">
                  <span className="text-[10px] font-black uppercase tracking-widest text-accent mb-2">Premium Plan</span>
                  <div className="flex items-baseline gap-1 mb-8">
                    <span className="text-5xl font-display font-bold">$12</span>
                    <span className="text-sm font-bold text-text-muted">/month</span>
                  </div>
                  <button 
                    onClick={() => { upgrade(); setShowModal(false); }}
                    className="w-full py-5 bg-accent text-background rounded-2xl text-[10px] font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-[0_0_30px_rgba(201,185,154,0.3)]"
                  >
                    Upgrade Now
                  </button>
                  <p className="text-[9px] text-text-muted mt-6 font-bold uppercase tracking-widest">Cancel anytime</p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
