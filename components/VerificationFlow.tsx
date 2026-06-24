"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useUserStore } from "@/store/useAppStore";
import { ShieldCheck, Upload, User, Check, Loader2 } from "lucide-react";
import { useState } from "react";

export default function VerificationFlow({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const setVerified = useUserStore(state => state.setVerified);

  const handleNext = () => {
    if (step === 2) {
      setIsProcessing(true);
      setTimeout(() => {
        setIsProcessing(false);
        setStep(3);
        setVerified(true);
      }, 3000);
    } else {
      setStep(step + 1);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-background/90 backdrop-blur-2xl"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-lg glass p-12 rounded-[3.5rem] border-white/10 shadow-2xl text-center"
          >
            <div className="flex flex-col items-center">
              {step === 1 && (
                <>
                  <div className="w-20 h-20 bg-accent/5 rounded-[2rem] flex items-center justify-center mb-8 border border-accent/10">
                    <ShieldCheck className="text-accent" size={32} />
                  </div>
                  <h2 className="font-display text-4xl font-bold mb-4 tracking-tighter">Identity Check</h2>
                  <p className="text-text-muted text-sm leading-relaxed mb-10 max-w-[320px] font-medium">
                    Confirmed identities build trust. Upload an official document to join our verified network.
                  </p>
                  <div className="w-full h-48 bg-[#161616] border-2 border-dashed border-white/5 rounded-[2.5rem] flex flex-col items-center justify-center gap-4 group cursor-pointer hover:border-accent/30 transition-all mb-10">
                    <Upload className="text-text-muted group-hover:text-accent transition-all group-hover:scale-110" size={32} />
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-text-muted group-hover:text-accent transition-colors">Upload Passport or ID</span>
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <div className="w-20 h-20 bg-accent/5 rounded-[2rem] flex items-center justify-center mb-8 border border-accent/10">
                    <User className="text-accent" size={32} />
                  </div>
                  <h2 className="font-display text-4xl font-bold mb-4 tracking-tighter">Live Capture</h2>
                  <p className="text-text-muted text-sm leading-relaxed mb-10 max-w-[320px] font-medium">
                    Position your face within the frame. This ensures you're a real human and matches your ID.
                  </p>
                  <div className="relative w-64 h-64 rounded-full border-2 border-accent/20 p-2 mb-10 overflow-hidden">
                    <div className="absolute inset-0 rounded-full border border-dashed border-accent/30 animate-spin-slow pointer-events-none" />
                    <div className="relative w-full h-full rounded-full overflow-hidden bg-surface flex items-center justify-center">
                      {isProcessing ? (
                        <div className="absolute inset-0 bg-background/60 backdrop-blur-sm flex flex-col items-center justify-center gap-4 z-10">
                          <Loader2 className="text-accent animate-spin" size={32} />
                          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-accent">Analyzing Biometrics</span>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-2 opacity-20">
                          <User size={80} className="text-text-muted" />
                        </div>
                      )}
                      {/* Scanning line animation */}
                      {!isProcessing && (
                        <motion.div 
                          animate={{ top: ['0%', '100%', '0%'] }}
                          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                          className="absolute left-0 right-0 h-px bg-accent/50 shadow-[0_0_10px_rgba(201,185,154,0.5)] z-0"
                        />
                      )}
                    </div>
                  </div>
                </>
              )}

              {step === 3 && (
                <>
                  <motion.div 
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="w-24 h-24 bg-accent/5 rounded-[2.5rem] flex items-center justify-center mb-8 border border-accent/20 relative"
                  >
                    <Check className="text-accent" size={40} />
                    <motion.div 
                      animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="absolute inset-0 rounded-[2.5rem] border border-accent"
                    />
                  </motion.div>
                  <h2 className="font-display text-4xl font-bold mb-4 tracking-tighter">Verification Sent</h2>
                  <p className="text-text-muted text-sm leading-relaxed mb-10 max-w-[320px] font-medium">
                    Our AI is reviewing your application. You'll receive your verified badge in the next 24 hours.
                  </p>
                  <div className="glass px-6 py-4 rounded-2xl border-white/5 flex items-center gap-4 mb-10 bg-accent/5">
                    <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center">
                      <ShieldCheck size={16} className="text-accent" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-accent">Verified Network Badge Pending</span>
                  </div>
                </>
              )}

              <div className="flex gap-4 w-full pt-4 border-t border-white/5">
                <button 
                  onClick={onClose}
                  className="flex-1 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-text-muted hover:text-text-primary transition-all"
                >
                  {step === 3 ? "Return to Dashboard" : "Cancel"}
                </button>
                {step < 3 && (
                  <button 
                    onClick={handleNext}
                    disabled={isProcessing}
                    className="flex-1 py-5 bg-accent text-background rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:scale-100 shadow-[0_0_20px_rgba(201,185,154,0.2)]"
                  >
                    {isProcessing ? "Processing..." : step === 1 ? "Next Step" : "Capture Identity"}
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
