"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useAuthStore, useUserStore } from "@/store/useAppStore";
import { Gift, LayoutDashboard, User } from "lucide-react";

export default function Navbar() {
  const { isAuthenticated } = useAuthStore();
  const { user } = useUserStore();

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-[100] border-b border-border/30 bg-background/60 backdrop-blur-xl"
    >
      <div className="max-w-6xl mx-auto px-8 h-20 flex items-center justify-between">
        <Link href="/">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="font-display text-2xl font-bold text-text-primary cursor-pointer"
          >
            TravelMate
          </motion.div>
        </Link>

        <div className="flex items-center gap-6">
          {isAuthenticated ? (
            <>
              <Link href="/dashboard/referral">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl border border-border text-[10px] font-black uppercase tracking-widest text-text-muted hover:border-accent/30 hover:text-accent transition-all"
                >
                  <Gift size={12} /> Parrainer
                </motion.button>
              </Link>
              <Link href="/dashboard">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-accent text-background text-[10px] font-black uppercase tracking-[0.2em]"
                >
                  <LayoutDashboard size={12} /> Dashboard
                </motion.button>
              </Link>
              <Link href="/dashboard/profile">
                <div className="w-9 h-9 rounded-full border-2 border-accent/30 flex items-center justify-center cursor-pointer hover:border-accent transition-all">
                  {user?.avatar ? (
                    <img src={user.avatar} alt="" className="w-full h-full rounded-full object-cover" />
                  ) : (
                    <User size={16} className="text-accent" />
                  )}
                </div>
              </Link>
            </>
          ) : (
            <Link href="/auth">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="btn-ghost btn-accent text-sm"
              >
                Connexion
              </motion.button>
            </Link>
          )}
        </div>
      </div>
    </motion.nav>
  );
}