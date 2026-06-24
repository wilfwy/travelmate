"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import AuthModal from "@/components/auth/AuthModal";
import { useAuthStore } from "@/store/useAppStore";
import { LogOut, User, ArrowRight } from "lucide-react";

export default function AuthPage() {
  const { authUser, isAuthenticated, logout, setShowAuthModal } = useAuthStore();
  const [showModal, setShowModal] = useState(false);

  if (isAuthenticated && authUser) {
    return (
      <div className="min-h-screen bg-background text-text-primary flex items-center justify-center p-6">
        <div className="mesh-bg" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-12 rounded-[3.5rem] border-white/10 max-w-md w-full text-center"
        >
          <div className="w-20 h-20 rounded-full mx-auto mb-6 border-2 border-accent/20 p-1">
            <img
              src={authUser.avatar}
              alt={authUser.name}
              className="w-full h-full rounded-full bg-surface"
            />
          </div>
          <h2 className="font-display text-3xl font-bold mb-2 tracking-tighter">
            {authUser.name}
          </h2>
          <p className="text-text-muted text-sm mb-1 font-medium">{authUser.email}</p>
          <div className="flex items-center justify-center gap-2 mb-8">
            <span className="px-3 py-1 bg-accent/5 border border-accent/10 rounded-full text-[9px] font-black uppercase tracking-widest text-accent">
              {authUser.authProvider}
            </span>
          </div>
          <div className="flex flex-col gap-3">
            <Link href="/dashboard">
              <button className="w-full py-4 bg-accent text-background rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2">
                Tableau de bord <ArrowRight size={14} />
              </button>
            </Link>
            <button
              onClick={logout}
              className="w-full py-4 border border-border rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-surface transition-all flex items-center justify-center gap-2 text-text-muted"
            >
              <LogOut size={14} /> Déconnexion
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-text-primary flex items-center justify-center p-6 relative overflow-hidden">
      <div className="mesh-bg" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-lg relative z-10"
      >
        <div className="w-20 h-20 bg-accent/5 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 border border-accent/10">
          <User className="text-accent" size={36} />
        </div>
        <h1 className="font-display text-5xl font-bold mb-4 tracking-tighter">
          Prêt à voyager ?
        </h1>
        <p className="text-text-muted text-lg mb-12 font-medium">
          Créez votre compte ou connectez-vous pour trouver votre prochain compagnon d'aventure.
        </p>
        <button
          onClick={() => setShowModal(true)}
          className="px-12 py-5 bg-accent text-background rounded-full text-sm font-black uppercase tracking-[0.2em] hover:scale-105 active:scale-95 transition-all shadow-[0_0_30px_rgba(59,130,246,0.3)]"
        >
          Commencer
        </button>
        <AuthModal isOpen={showModal} onClose={() => setShowModal(false)} />
      </motion.div>
    </div>
  );
}