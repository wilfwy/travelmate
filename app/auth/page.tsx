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
      <div className="min-h-screen bg-background text-text-primary flex items-center justify-center p-6 relative overflow-hidden">
        <div className="mesh-bg" />
        <div className="fixed top-[-15%] right-[-10%] w-[40%] h-[40%] bg-accent/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="fixed bottom-[-15%] left-[-10%] w-[40%] h-[40%] bg-accent-dim/8 blur-[120px] rounded-full pointer-events-none" />
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="glass-card p-12 rounded-[3.5rem] max-w-md w-full text-center"
        >
          <div className="w-20 h-20 rounded-full mx-auto mb-6 border-2 border-accent/20 p-1">
            <img
              src={authUser.avatar}
              alt={authUser.name}
              className="w-full h-full rounded-full bg-surface"
            />
          </div>
          <h2 className="font-display text-3xl font-bold mb-2 tracking-tighter gradient-text">
            {authUser.name}
          </h2>
          <p className="text-text-muted text-sm mb-1 font-medium">{authUser.email}</p>
          <div className="flex items-center justify-center gap-2 mb-8">
            <span className="badge badge-accent">
              {authUser.authProvider}
            </span>
          </div>
          <div className="flex flex-col gap-3">
            <Link href="/dashboard">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-accent w-full py-4 text-[10px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2"
              >
                Tableau de bord <ArrowRight size={14} />
              </motion.button>
            </Link>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={logout}
              className="btn-ghost w-full py-4 text-[10px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2"
            >
              <LogOut size={14} /> Déconnexion
            </motion.button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-text-primary flex items-center justify-center p-6 relative overflow-hidden">
      <div className="mesh-bg" />
      <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] bg-accent/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-accent-dim/8 blur-[120px] rounded-full pointer-events-none" />
      <div className="fixed top-[30%] right-[5%] w-[20%] h-[20%] bg-accent/5 blur-[80px] rounded-full pointer-events-none" />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="text-center max-w-lg relative z-10"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
          className="w-20 h-20 bg-accent/5 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 border border-accent/10"
        >
          <User className="text-accent" size={36} />
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="font-display text-5xl font-bold mb-4 tracking-tighter gradient-text"
        >
          Prêt à voyager ?
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-text-muted text-lg mb-12 font-medium"
        >
          Créez votre compte ou connectez-vous pour trouver votre prochain compagnon d'aventure.
        </motion.p>
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowModal(true)}
          className="btn-accent px-12 py-5 text-sm font-black uppercase tracking-[0.2em]"
        >
          Commencer
        </motion.button>
        <AuthModal isOpen={showModal} onClose={() => setShowModal(false)} />
      </motion.div>
    </div>
  );
}
