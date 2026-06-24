"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useVerificationStore } from "@/store/useAppStore";
import { Mail, Smartphone, IdCard, ScanLine, ShieldCheck, Check, Lock, Loader2, X } from "lucide-react";
import type { VerificationLevelType } from "@/types";

const LEVELS: { level: VerificationLevelType; label: string; desc: string; icon: any; color: string }[] = [
  { level: 1, label: "Niveau 1 — Email", desc: "Vérification par email", icon: Mail, color: "text-blue-400" },
  { level: 2, label: "Niveau 2 — Identité", desc: "Pièce d'identité + téléphone", icon: IdCard, color: "text-yellow-400" },
  { level: 3, label: "Niveau 3 — Live", desc: "Reconnaissance faciale en direct", icon: ShieldCheck, color: "text-green-400" },
];

interface VerificationLevelFlowProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function VerificationLevelFlow({ isOpen, onClose }: VerificationLevelFlowProps) {
  const { verification, verifyEmail, verifyPhone, verifyId, verifyLive, setLevel } = useVerificationStore();
  const [activeStep, setActiveStep] = useState<1 | 2 | 3>(1);
  const [processing, setProcessing] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [smsCode, setSmsCode] = useState("");
  const [smsSent, setSmsSent] = useState(false);
  const [showScan, setShowScan] = useState(false);

  const handleLevel1 = () => {
    setProcessing(true);
    setTimeout(() => {
      verifyEmail();
      setProcessing(false);
      setActiveStep(2);
    }, 1500);
  };

  const handlePhoneSubmit = () => {
    setSmsSent(true);
  };

  const handleCodeVerify = () => {
    setProcessing(true);
    setTimeout(() => {
      verifyPhone();
      setProcessing(false);
      setActiveStep(3);
    }, 1000);
  };

  const handleIdUpload = () => {
    setProcessing(true);
    setTimeout(() => {
      verifyId();
      setProcessing(false);
      setShowScan(true);
    }, 2000);
  };

  const handleLiveScan = () => {
    setProcessing(true);
    setTimeout(() => {
      verifyLive();
      setProcessing(false);
    }, 3000);
  };

  const allVerified = verification.liveVerified;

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
            className="relative w-full max-w-xl glass p-10 rounded-[3.5rem] border-white/10 shadow-2xl"
          >
            <button onClick={onClose} className="absolute top-8 right-8 text-text-muted hover:text-text-primary transition-colors">
              <X size={20} />
            </button>

            <div className="flex flex-col items-center text-center mb-10">
              <div className="w-16 h-16 bg-accent/5 rounded-[2rem] flex items-center justify-center mb-6 border border-accent/10">
                <ShieldCheck className="text-accent" size={28} />
              </div>
              <h2 className="font-display text-3xl font-bold mb-2 tracking-tighter">Vérification d'identité</h2>
              <p className="text-text-muted text-sm font-medium">3 niveaux de confiance pour une communauté plus sûre.</p>
            </div>

            {/* Level Progress */}
            <div className="flex items-center justify-center gap-4 mb-10">
              {LEVELS.map((lvl, i) => {
                const done = verification.level >= lvl.level;
                const active = activeStep === lvl.level;
                return (
                  <div key={lvl.level} className="flex items-center gap-4">
                    <div className="flex flex-col items-center">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border transition-all ${
                        done ? "bg-accent/10 border-accent text-accent" : active ? "border-accent/30 text-accent bg-accent/5" : "border-white/10 text-text-muted"
                      }`}>
                        {done ? <Check size={18} /> : <lvl.icon size={18} />}
                      </div>
                      <span className={`text-[8px] font-black uppercase tracking-widest mt-2 ${done ? "text-accent" : active ? "text-accent/80" : "text-text-muted"}`}>
                        Niveau {lvl.level}
                      </span>
                    </div>
                    {i < LEVELS.length - 1 && <div className={`w-8 h-px ${verification.level > lvl.level ? "bg-accent" : "bg-white/10"}`} />}
                  </div>
                );
              })}
            </div>

            {/* Active Step Content */}
            {!allVerified && (
              <>
                {activeStep === 1 && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                    <div className="glass p-6 rounded-[2.5rem] border-white/5 bg-accent/5">
                      <div className="flex items-center gap-4 mb-4">
                        <Mail size={20} className="text-accent" />
                        <div className="text-left">
                          <div className="text-sm font-bold">Vérification Email</div>
                          <div className="text-[10px] text-text-muted font-medium">alex.nomad@example.com</div>
                        </div>
                        {verification.emailVerified && <Check size={16} className="text-match-green ml-auto" />}
                      </div>
                      {!verification.emailVerified && (
                        <button
                          onClick={handleLevel1}
                          disabled={processing}
                          className="w-full py-3 bg-accent text-background rounded-xl text-[10px] font-black uppercase tracking-[0.2em] hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                        >
                          {processing ? <Loader2 size={14} className="animate-spin" /> : null}
                          Envoyer le lien de vérification
                        </button>
                      )}
                    </div>
                  </motion.div>
                )}

                {activeStep === 2 && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                    <div className="glass p-6 rounded-[2.5rem] border-white/5 space-y-4">
                      <div className="flex items-center gap-4">
                        <Smartphone size={20} className="text-accent" />
                        <div className="text-left">
                          <div className="text-sm font-bold">Vérification téléphone</div>
                          <div className="text-[10px] text-text-muted font-medium">Recevez un code SMS</div>
                        </div>
                        {verification.phoneVerified && <Check size={16} className="text-match-green ml-auto" />}
                      </div>

                      {!verification.phoneVerified && (
                        <>
                          {!smsSent ? (
                            <div className="flex gap-2">
                              <input
                                type="tel"
                                placeholder="+33612345678"
                                className="flex-1 bg-[#161616] border border-white/5 p-3 rounded-xl outline-none focus:border-accent/30 transition-all text-sm font-medium"
                                value={phoneNumber}
                                onChange={(e) => setPhoneNumber(e.target.value)}
                              />
                              <button
                                onClick={handlePhoneSubmit}
                                className="px-6 py-3 bg-accent text-background rounded-xl text-[10px] font-black uppercase tracking-[0.2em] hover:scale-[1.02] active:scale-[0.98] transition-all"
                              >
                                Envoyer
                              </button>
                            </div>
                          ) : (
                            <div className="flex gap-2">
                              <input
                                type="text"
                                placeholder="Code à 6 chiffres"
                                className="flex-1 bg-[#161616] border border-white/5 p-3 rounded-xl outline-none focus:border-accent/30 transition-all text-sm font-medium tracking-widest text-center"
                                value={smsCode}
                                onChange={(e) => setSmsCode(e.target.value)}
                                maxLength={6}
                              />
                              <button
                                onClick={handleCodeVerify}
                                disabled={smsCode.length < 6 || processing}
                                className="px-6 py-3 bg-accent text-background rounded-xl text-[10px] font-black uppercase tracking-[0.2em] hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 flex items-center gap-2"
                              >
                                {processing ? <Loader2 size={14} className="animate-spin" /> : "Vérifier"}
                              </button>
                            </div>
                          )}
                        </>
                      )}

                      {verification.phoneVerified && !verification.idVerified && (
                        <div className="pt-4 border-t border-white/5">
                          <button
                            onClick={handleIdUpload}
                            disabled={processing}
                            className="w-full py-4 bg-accent/5 border border-accent/20 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-accent/10 transition-all flex items-center justify-center gap-2"
                          >
                            {processing ? <Loader2 size={14} className="animate-spin" /> : <IdCard size={14} />}
                            {processing ? "Analyse en cours..." : "Uploader une pièce d'identité"}
                          </button>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}

                {activeStep === 3 && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                    {!showScan ? (
                      <div className="glass p-6 rounded-[2.5rem] border-white/5 text-center">
                        <IdCard size={32} className="text-accent mx-auto mb-4" />
                        <h3 className="text-sm font-bold mb-2">Pièce d'identité requise</h3>
                        <p className="text-[10px] text-text-muted mb-6 font-medium">Passeport, carte d'identité ou permis.</p>
                        <button
                          onClick={handleIdUpload}
                          disabled={processing}
                          className="w-full py-4 bg-accent text-background rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                        >
                          {processing ? <Loader2 size={14} className="animate-spin" /> : <Lock size={14} />}
                          {processing ? "Analyse sécurisée..." : "Uploader mon document"}
                        </button>
                      </div>
                    ) : (
                      <div className="glass p-6 rounded-[2.5rem] border-white/5 text-center">
                        <div className="relative w-48 h-48 mx-auto mb-6">
                          <div className="absolute inset-0 rounded-[2rem] border-2 border-dashed border-accent/30 animate-spin-slow pointer-events-none" />
                          <div className="absolute inset-4 rounded-[1.5rem] border border-accent/10 bg-surface flex items-center justify-center overflow-hidden">
                            {processing ? (
                              <div className="flex flex-col items-center gap-3">
                                <Loader2 className="text-accent animate-spin" size={32} />
                                <span className="text-[8px] font-black uppercase tracking-[0.2em] text-accent">Scan biométrique</span>
                              </div>
                            ) : (
                              <ScanLine size={48} className="text-accent opacity-30" />
                            )}
                            {!processing && (
                              <motion.div
                                animate={{ top: ["0%", "100%", "0%"] }}
                                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                                className="absolute left-0 right-0 h-px bg-accent/50 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                              />
                            )}
                          </div>
                        </div>
                        <h3 className="text-sm font-bold mb-2">Reconnaissance faciale</h3>
                        <p className="text-[10px] text-text-muted mb-6 font-medium">Positionnez votre visage dans le cadre pour la vérification live.</p>
                        <button
                          onClick={handleLiveScan}
                          disabled={processing}
                          className="w-full py-4 bg-accent text-background rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                        >
                          {processing ? <Loader2 size={14} className="animate-spin" /> : <ScanLine size={14} />}
                          {processing ? "Scan en cours..." : "Lancer le scan live"}
                        </button>
                      </div>
                    )}
                  </motion.div>
                )}
              </>
            )}

            {allVerified && (
              <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center py-6">
                <div className="w-24 h-24 bg-match-green/5 rounded-[2.5rem] flex items-center justify-center mx-auto mb-6 border border-match-green/20 relative">
                  <Check className="text-match-green" size={40} />
                  <motion.div
                    animate={{ scale: [1, 1.5], opacity: [0.4, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 rounded-[2.5rem] border border-match-green"
                  />
                </div>
                <h2 className="font-display text-3xl font-bold mb-2 tracking-tighter">Vérifié !</h2>
                <p className="text-text-muted text-sm font-medium mb-8">Vous avez atteint le niveau 3 de vérification.</p>
                <div className="glass p-6 rounded-[2.5rem] border-white/5 bg-match-green/5">
                  <div className="flex items-center gap-3 justify-center">
                    <ShieldCheck size={20} className="text-match-green" />
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-match-green">Compte entièrement vérifié</span>
                  </div>
                </div>
              </motion.div>
            )}

            {!allVerified && (
              <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Lock size={12} className="text-text-muted" />
                  <span className="text-[8px] font-black uppercase tracking-widest text-text-muted">Chiffré de bout en bout</span>
                </div>
                <div className="flex gap-3">
                  {activeStep > 1 && (
                    <button
                      onClick={() => setActiveStep((activeStep - 1) as 1 | 2 | 3)}
                      className="text-[10px] font-black uppercase tracking-widest text-text-muted hover:text-text-primary transition-all"
                    >
                      Retour
                    </button>
                  )}
                  {activeStep < 3 && verification.level >= activeStep && (
                    <button
                      onClick={() => setActiveStep((activeStep + 1) as 1 | 2 | 3)}
                      className="px-6 py-3 bg-accent text-background rounded-xl text-[10px] font-black uppercase tracking-[0.2em] hover:scale-[1.02] active:scale-[0.98] transition-all"
                    >
                      Niveau suivant
                    </button>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}