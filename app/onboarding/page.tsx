"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useUserStore } from "@/store/useAppStore";
import { ArrowRight, ArrowLeft, Camera, Check, X, Globe } from "lucide-react";

const STEPS = [
  { id: 1, title: "Basic Info" },
  { id: 2, title: "Travel Style" },
  { id: 3, title: "Destinations" },
  { id: 4, title: "Personality" },
  { id: 5, title: "Profile Photo" },
];

const TRAVEL_STYLES = [
  { id: 'Adventure', label: 'Adventure', desc: 'Seeking thrills and off-road paths.' },
  { id: 'Cultural', label: 'Cultural', desc: 'Museums, history, and local arts.' },
  { id: 'Relax', label: 'Relax', desc: 'Beaches, spas, and slow days.' },
  { id: 'Party', label: 'Party', desc: 'Nightlife and social gatherings.' },
];

const PERSONALITY_TRAITS = [
  'Outgoing', 'Quiet', 'Foodie', 'Early Bird', 'Night Owl', 
  'Hiker', 'Photographer', 'History Buff', 'Yoga', 'Nature', 
  'Chill', 'Budget-conscious'
];

export default function OnboardingPage() {
  const router = useRouter();
  const setUser = useUserStore((state) => state.setUser);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<any>({
    name: "",
    age: "",
    nationality: "",
    travelStyle: "",
    destinations: [],
    personality: [],
  });
  const [newDest, setNewDest] = useState("");
  const [isFinishing, setIsFinishing] = useState(false);

  const toggleTag = (list: string[], item: string, field: string) => {
    if (list.includes(item)) {
      setFormData({ ...formData, [field]: list.filter(i => i !== item) });
    } else {
      setFormData({ ...formData, [field]: [...list, item] });
    }
  };

  const nextStep = () => {
    if (step < 5) setStep(step + 1);
    else handleFinish();
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleFinish = () => {
    setIsFinishing(true);
    setTimeout(() => {
      setUser({ 
        ...formData, 
        id: 'me', 
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${formData.name}`,
        plan: 'Free',
        isVerified: false
      });
      router.push("/dashboard");
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-background text-text-primary flex flex-col font-sans relative overflow-hidden">
      <div className="mesh-bg" />
      <div className="fixed top-[-15%] left-[-10%] w-[50%] h-[50%] bg-accent/5 blur-[140px] rounded-full pointer-events-none" />
      <div className="fixed bottom-[-15%] right-[-10%] w-[45%] h-[45%] bg-accent-dim/8 blur-[120px] rounded-full pointer-events-none" />
      <div className="fixed top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[30%] h-[30%] bg-accent/5 blur-[100px] rounded-full pointer-events-none" />

      {/* Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-white/5 z-50">
        <motion.div 
          className="h-full"
          initial={{ width: "0%" }}
          animate={{ width: `${(step / 5) * 100}%` }}
          transition={{ duration: 0.8, ease: "circOut" }}
          style={{ background: "linear-gradient(90deg, #3B82F6, #60A5FA, #93C5FD)" }}
        />
      </div>

      <main className="flex-1 flex items-center justify-center p-6 relative overflow-hidden">
        <div className="max-w-xl w-full relative z-10">
          <AnimatePresence mode="wait">
            {!isFinishing ? (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex items-center gap-4 mb-8">
                  <span className="gradient-text text-[10px] font-black uppercase tracking-[0.4em]">
                    Step 0{step}
                  </span>
                  <div className="h-px w-8 bg-white/10" />
                  <span className="text-text-muted text-[10px] font-black uppercase tracking-[0.4em]">
                    Onboarding
                  </span>
                </div>
                
                <h2 className="font-display text-5xl font-bold mb-12 tracking-tighter leading-tight gradient-text">
                  {STEPS[step-1].title}
                </h2>

                <div className="space-y-8">
                  {step === 1 && (
                    <div className="space-y-4">
                      <div className="group">
                        <label className="text-[10px] font-black uppercase tracking-widest text-text-muted mb-2 block px-4 transition-colors group-focus-within:text-accent">Name</label>
                        <input 
                          type="text" 
                          placeholder="What should we call you?"
                          className="input"
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="group">
                          <label className="text-[10px] font-black uppercase tracking-widest text-text-muted mb-2 block px-4 transition-colors group-focus-within:text-accent">Age</label>
                          <input 
                            type="number" 
                            placeholder="Years"
                            className="input"
                            value={formData.age}
                            onChange={(e) => setFormData({...formData, age: e.target.value})}
                          />
                        </div>
                        <div className="group">
                          <label className="text-[10px] font-black uppercase tracking-widest text-text-muted mb-2 block px-4 transition-colors group-focus-within:text-accent">Nationality</label>
                          <input 
                            type="text" 
                            placeholder="Country"
                            className="input"
                            value={formData.nationality}
                            onChange={(e) => setFormData({...formData, nationality: e.target.value})}
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="grid grid-cols-1 gap-4">
                      {TRAVEL_STYLES.map(style => (
                        <motion.button
                          key={style.id}
                          whileHover={{ scale: 1.01 }}
                          whileTap={{ scale: 0.99 }}
                          onClick={() => setFormData({...formData, travelStyle: style.id})}
                          className={`glass-card text-left p-6 rounded-3xl border transition-all relative overflow-hidden group ${
                            formData.travelStyle === style.id 
                              ? "border-accent/40" 
                              : "border-border hover:border-accent/20"
                          }`}
                        >
                          <div className="relative z-10">
                            <div className="font-display text-xl mb-1">{style.label}</div>
                            <div className="text-xs text-text-muted group-hover:text-text-primary transition-colors">{style.desc}</div>
                          </div>
                          {formData.travelStyle === style.id && (
                            <motion.div layoutId="activeStyle" className="absolute inset-0 border border-accent rounded-3xl" />
                          )}
                        </motion.button>
                      ))}
                    </div>
                  )}

                  {step === 3 && (
                    <div className="glass-card p-6 rounded-[2rem] space-y-6">
                      <div className="flex gap-2">
                        <input 
                          type="text" 
                          placeholder="Where to next? (e.g. Bali)"
                          className="input flex-1"
                          value={newDest}
                          onChange={(e) => setNewDest(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && (setFormData({...formData, destinations: [...formData.destinations, newDest]}), setNewDest(""))}
                        />
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => (setFormData({...formData, destinations: [...formData.destinations, newDest]}), setNewDest(""))}
                          className="btn-shadowset-accent px-8"
                        >
                          Add
                        </motion.button>
                      </div>
                      <div className="flex flex-wrap gap-3">
                        {formData.destinations.map((d: string) => (
                          <motion.span 
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            key={d} 
                            className="badge badge-accent px-4 py-2 flex items-center gap-2"
                          >
                            {d}
                            <motion.button
                              whileHover={{ scale: 1.2 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => setFormData({...formData, destinations: formData.destinations.filter((dest: string) => dest !== d)})} 
                              className="hover:text-white transition-colors"
                            >
                              <X size={12} />
                            </motion.button>
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  )}

                  {step === 4 && (
                    <div className="grid grid-cols-2 gap-3">
                      {PERSONALITY_TRAITS.map(trait => (
                        <motion.button
                          key={trait}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => toggleTag(formData.personality, trait, 'personality')}
                          className={`p-5 rounded-2xl border text-[10px] font-black uppercase tracking-widest transition-all ${
                            formData.personality.includes(trait)
                              ? "bg-accent/10 border-accent text-accent shadow-[0_0_20px_rgba(59,130,246,0.15)]"
                              : "glass border-border text-text-muted hover:border-accent/30"
                          }`}
                        >
                          {trait}
                        </motion.button>
                      ))}
                    </div>
                  )}

                  {step === 5 && (
                    <div className="glass-card p-10 rounded-[2rem] flex flex-col items-center">
                      <motion.div
                        whileHover={{ scale: 1.02, borderColor: "rgba(96, 165, 250, 0.4)" }}
                        className="w-48 h-48 rounded-[3rem] border-2 border-dashed border-white/10 flex flex-col items-center justify-center gap-4 group cursor-pointer hover:border-accent/30 transition-all mb-8 relative overflow-hidden bg-surface"
                      >
                        <Camera className="text-text-muted group-hover:text-accent transition-all group-hover:scale-110" size={32} />
                        <span className="text-[10px] font-black uppercase tracking-widest text-text-muted group-hover:text-accent transition-colors">Upload Photo</span>
                      </motion.div>
                      <p className="text-xs text-text-muted text-center max-w-[240px] font-medium leading-relaxed">
                        A clear photo helps your matches get to know you better.
                      </p>
                    </div>
                  )}
                </div>

                {/* Footer Controls */}
                <div className="flex items-center justify-between mt-16 pt-8 border-t border-white/5">
                  <motion.button
                    whileHover={{ x: -3 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={prevStep}
                    className={`btn-shadowset flex items-center gap-2 ${step === 1 ? "opacity-0 pointer-events-none" : ""}`}
                  >
                    <ArrowLeft size={14} /> Back
                  </motion.button>
                  <motion.button
                    whileHover={{ x: 3 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={nextStep}
                    disabled={step === 1 && !formData.name}
                    className="btn-shadowset-accent flex items-center gap-2 disabled:opacity-30 disabled:pointer-events-none"
                  >
                    {step === 5 ? "Finish Setup" : "Continue"} <ArrowRight size={14} />
                  </motion.button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center"
              >
                <div className="relative w-32 h-32 mx-auto mb-12">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 rounded-full border-2 border-dashed border-accent/30"
                  />
                  <div className="absolute inset-4 rounded-full border border-accent/20 flex items-center justify-center">
                    <motion.div
                      animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <Globe className="text-accent" size={32} />
                    </motion.div>
                  </div>
                </div>
                <h3 className="font-display text-4xl font-bold mb-4 tracking-tighter gradient-text">Finding your matches…</h3>
                <p className="text-text-muted text-sm font-medium">Comparing your vibe with 1,200+ nomads worldwide.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
