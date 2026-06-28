"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useAuthStore, useUserStore } from "@/store/useAppStore";
import { Gift, LayoutDashboard, User, Sparkles } from "lucide-react";

export default function Navbar() {
  const { isAuthenticated } = useAuthStore();
  const { user } = useUserStore();

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-[100] border-b border-border/20 bg-background/70 backdrop-blur-2xl"
    >
      <div className="max-w-6xl mx-auto px-8 h-20 flex items-center justify-between">
        <Link href="/">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="font-display text-2xl font-bold flex items-center gap-2"
          >
            <span className="gradient-text">TravelMate</span>
            <Sparkles size={14} className="text-accent animate-float" />
          </motion.div>
        </Link>

        <div className="flex items-center gap-4">
          {isAuthenticated ? (
            <>
              <Link href="/dashboard/referral">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="btn-shadowset flex items-center gap-2"
                >
                  <Gift size={12} /> Parrainer
                </motion.button>
              </Link>
              <Link href="/dashboard">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="btn-shadowset-accent flex items-center gap-2"
                >
                  <LayoutDashboard size={12} /> Dashboard
                </motion.button>
              </Link>
              <Link href="/dashboard/profile">
                <motion.div
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.93 }}
                  className="w-10 h-10 rounded-full border-2 border-accent/30 flex items-center justify-center cursor-pointer hover:border-accent transition-all shadow-[0_0_15px_rgba(59,130,246,0.1)]"
                >
                  {user?.avatar ? (
                    <img src={user.avatar} alt="" className="w-full h-full rounded-full object-cover" />
                  ) : (
                    <User size={18} className="text-accent" />
                  )}
                </motion.div>
              </Link>
            </>
          ) : (
            <Link href="/auth">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="btn-accent px-6 py-2.5 text-sm"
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
