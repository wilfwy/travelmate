"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Mail, Globe, X, ArrowLeft, Check, Loader2, Eye, EyeOff } from "lucide-react";
import { useAuthStore } from "@/store/useAppStore";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: "login" | "register";
}

export default function AuthModal({ isOpen, onClose, initialMode = "login" }: AuthModalProps) {
  const { login } = useAuthStore();
  const [mode, setMode] = useState<"login" | "register">(initialMode);
  const [step, setStep] = useState<"choose" | "email">("choose");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [emailStep, setEmailStep] = useState<"form" | "sent" | "success">("form");

  const handleEmailAuth = () => {
    setIsLoading(true);
    setTimeout(() => {
      if (mode === "register") {
        setEmailStep("sent");
      } else {
        login({
          uid: "user_1",
          email,
          name: name || email.split("@")[0],
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
          authProvider: "email",
        });
        setEmailStep("success");
        setTimeout(onClose, 1000);
      }
      setIsLoading(false);
    }, 1500);
  };

  const handleSocialAuth = (provider: "google" | "apple") => {
    setIsLoading(true);
    setTimeout(() => {
      login({
        uid: `user_${provider}_1`,
        email: `${provider}@user.com`,
        name: provider === "google" ? "Alex G." : "Alex A.",
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${provider}`,
        authProvider: provider,
      });
      setIsLoading(false);
      onClose();
    }, 1000);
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
            className="relative w-full max-w-md glass p-10 rounded-[3.5rem] border-white/10 shadow-2xl"
          >
            <button onClick={onClose} className="absolute top-8 right-8 text-text-muted hover:text-text-primary transition-colors">
              <X size={20} />
            </button>

            <div className="flex flex-col items-center text-center">
              {step === "choose" && (
                <>
                  <div className="w-16 h-16 bg-accent/5 rounded-[2rem] flex items-center justify-center mb-6 border border-accent/10">
                    <Mail className="text-accent" size={28} />
                  </div>
                  <h2 className="font-display text-3xl font-bold mb-2 tracking-tighter">
                    {mode === "login" ? "Bienvenue" : "Rejoignez TravelMate"}
                  </h2>
                  <p className="text-text-muted text-sm mb-10 font-medium">
                    {mode === "login" ? "Connectez-vous pour continuer" : "Créez votre compte voyageur"}
                  </p>

                  <div className="w-full space-y-3 mb-8">
                    <button
                      onClick={() => setStep("email")}
                      className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl border border-border bg-surface hover:bg-surface-brighter hover:border-accent/30 transition-all group"
                    >
                      <Mail size={18} className="text-text-muted group-hover:text-accent transition-colors" />
                      <span className="text-sm font-bold">
                        {mode === "login" ? "Continuer avec Email" : "S'inscrire avec Email"}
                      </span>
                    </button>
                    <button
                      onClick={() => handleSocialAuth("google")}
                      disabled={isLoading}
                      className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl border border-border bg-surface hover:bg-surface-brighter hover:border-accent/30 transition-all group disabled:opacity-50"
                    >
                      <Globe size={18} className="text-text-muted group-hover:text-accent transition-colors" />
                      <span className="text-sm font-bold">Continuer avec Google</span>
                    </button>
                    <button
                      onClick={() => handleSocialAuth("apple")}
                      disabled={isLoading}
                      className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl border border-border bg-surface hover:bg-surface-brighter hover:border-accent/30 transition-all group disabled:opacity-50"
                    >
                      <span className="text-lg font-bold text-text-muted group-hover:text-accent transition-colors"></span>
                      <span className="text-sm font-bold">Continuer avec Apple</span>
                    </button>
                  </div>

                  <div className="flex gap-2 text-xs text-text-muted font-medium">
                    <span>{mode === "login" ? "Pas encore de compte ?" : "Déjà un compte ?"}</span>
                    <button
                      onClick={() => { setMode(mode === "login" ? "register" : "login"); }}
                      className="text-accent hover:underline font-bold"
                    >
                      {mode === "login" ? "S'inscrire" : "Se connecter"}
                    </button>
                  </div>
                </>
              )}

              {step === "email" && (
                <>
                  <button
                    onClick={() => setStep("choose")}
                    className="absolute top-8 left-8 text-text-muted hover:text-text-primary transition-colors"
                  >
                    <ArrowLeft size={20} />
                  </button>

                  <div className="w-16 h-16 bg-accent/5 rounded-[2rem] flex items-center justify-center mb-6 border border-accent/10">
                    <Mail className="text-accent" size={28} />
                  </div>

                  {emailStep === "form" && (
                    <>
                      <h2 className="font-display text-3xl font-bold mb-2 tracking-tighter">
                        {mode === "login" ? "Connexion Email" : "Inscription Email"}
                      </h2>
                      <p className="text-text-muted text-sm mb-10 font-medium">
                        {mode === "login" ? "Entrez vos identifiants" : "Créez vos identifiants"}
                      </p>

                      <div className="w-full space-y-4 mb-8">
                        {mode === "register" && (
                          <div className="group w-full text-left">
                            <label className="text-[10px] font-black uppercase tracking-widest text-text-muted mb-2 block px-1 transition-colors group-focus-within:text-accent">Nom</label>
                            <input
                              type="text"
                              placeholder="Votre nom"
                              className="w-full bg-[#161616] border border-white/5 p-4 rounded-xl outline-none focus:border-accent/30 transition-all text-sm font-medium"
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                            />
                          </div>
                        )}
                        <div className="group w-full text-left">
                          <label className="text-[10px] font-black uppercase tracking-widest text-text-muted mb-2 block px-1 transition-colors group-focus-within:text-accent">Email</label>
                          <input
                            type="email"
                            placeholder="vous@exemple.com"
                            className="w-full bg-[#161616] border border-white/5 p-4 rounded-xl outline-none focus:border-accent/30 transition-all text-sm font-medium"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                          />
                        </div>
                        <div className="group w-full text-left">
                          <label className="text-[10px] font-black uppercase tracking-widest text-text-muted mb-2 block px-1 transition-colors group-focus-within:text-accent">Mot de passe</label>
                          <div className="relative">
                            <input
                              type={showPassword ? "text" : "password"}
                              placeholder="••••••••"
                              className="w-full bg-[#161616] border border-white/5 p-4 rounded-xl outline-none focus:border-accent/30 transition-all text-sm font-medium pr-12"
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                            />
                            <button
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary transition-colors"
                            >
                              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={handleEmailAuth}
                        disabled={!email || !password || isLoading}
                        className="w-full py-4 bg-accent text-background rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-30 shadow-[0_0_20px_rgba(59,130,246,0.2)] flex items-center justify-center gap-2"
                      >
                        {isLoading ? <Loader2 size={16} className="animate-spin" /> : null}
                        {mode === "login" ? "Se connecter" : "Créer mon compte"}
                      </button>
                    </>
                  )}

                  {emailStep === "sent" && (
                    <>
                      <div className="w-16 h-16 bg-accent/5 rounded-[2rem] flex items-center justify-center mb-6 border border-accent/10">
                        <Mail className="text-accent" size={28} />
                      </div>
                      <h2 className="font-display text-3xl font-bold mb-2 tracking-tighter">Vérifiez votre email</h2>
                      <p className="text-text-muted text-sm mb-8 font-medium max-w-[280px]">
                        Nous avons envoyé un lien de confirmation à <strong className="text-text-primary">{email}</strong>
                      </p>
                      <div className="w-full glass p-6 rounded-[2rem] border-white/5 mb-8">
                        <p className="text-[10px] text-text-muted font-black uppercase tracking-[0.2em] mb-2">Email de vérification</p>
                        <p className="text-xs font-medium leading-relaxed">
                          Cliquez sur le lien dans l'email pour activer votre compte. Si vous ne le voyez pas, vérifiez vos spams.
                        </p>
                      </div>
                      <button
                        onClick={() => { login({ uid: "user_1", email, name: name || email.split("@")[0], avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`, authProvider: "email" }); setEmailStep("success"); }}
                        className="w-full py-4 bg-accent text-background rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_0_20px_rgba(59,130,246,0.2)]"
                      >
                        J'ai vérifié mon email
                      </button>
                    </>
                  )}

                  {emailStep === "success" && (
                    <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="flex flex-col items-center py-4">
                      <div className="w-20 h-20 bg-accent/5 rounded-[2.5rem] flex items-center justify-center mb-6 border border-accent/20 relative">
                        <Check className="text-accent" size={36} />
                        <motion.div
                          animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                          className="absolute inset-0 rounded-[2.5rem] border border-accent"
                        />
                      </div>
                      <h2 className="font-display text-3xl font-bold mb-2 tracking-tighter">Connecté !</h2>
                      <p className="text-text-muted text-sm font-medium">Bienvenue sur TravelMate</p>
                    </motion.div>
                  )}
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}