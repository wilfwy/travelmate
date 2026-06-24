"use client";

import Sidebar from "@/components/dashboard/Sidebar";
import VerificationFlow from "@/components/VerificationFlow";
import VerificationLevelFlow from "@/components/verification/VerificationLevelFlow";
import { useUserStore, usePlanStore, useVerificationStore } from "@/store/useAppStore";
import { motion } from "framer-motion";
import { useState } from "react";
import { User, Shield, CreditCard, LogOut, ChevronRight, Check, MapPin } from "lucide-react";
import Link from "next/link";

export default function SettingsPage() {
  const { user, plan, isVerified } = useUserStore();
  const { verification } = useVerificationStore();
  const [isVerifying, setIsVerifying] = useState(false);
  const [isLevelVerifying, setIsLevelVerifying] = useState(false);

  interface SectionItem {
    label: string;
    value: string;
    href?: string;
    action?: (() => void);
    actionLabel?: string;
    badge?: string;
  }

  const sections: { title: string; icon: any; items: SectionItem[] }[] = [
    { 
      title: "Account", 
      icon: User, 
      items: [
        { label: "Profile Information", value: user?.name || "—", href: "/dashboard/profile" },
        { label: "Email Address", value: "alex.nomad@example.com" },
      ]
    },
    { 
      title: "Security", 
      icon: Shield, 
      items: [
        { 
          label: "Verification Status", 
          value: verification.level === 0 ? "Unverified" : `Niveau ${verification.level}`,
          action: verification.level < 3 ? () => setIsLevelVerifying(true) : undefined,
          actionLabel: verification.level === 0 ? "Verify Now" : `Upgrade to Level ${verification.level + 1}`,
          badge: verification.level > 0 ? "verified" : undefined,
        },
        { label: "Two-Factor Auth", value: "Disabled" },
        { label: "Trust Circle", value: "Manage contacts", href: "/dashboard/trust" },
      ]
    },
    { 
      title: "Privacy", 
      icon: MapPin, 
      items: [
        { label: "Location Sharing", value: "On" },
        { label: "Profile Visibility", value: "Public" },
        { label: "Nearby Discovery", value: "Enabled" },
      ]
    },
    { 
      title: "Subscription", 
      icon: CreditCard, 
      items: [
        { label: "Current Plan", value: `${plan} Member` },
        { label: "Next Billing", value: "July 1, 2024" },
      ]
    }
  ];

  return (
    <div className="flex min-h-screen bg-background text-text-primary">
      <Sidebar />
      
      <main className="flex-1 ml-[240px] p-10 max-w-4xl">
        <header className="mb-12">
          <h1 className="font-display text-4xl font-bold tracking-tighter mb-2">Settings</h1>
          <p className="text-text-muted text-sm font-medium">Manage your account preferences and membership.</p>
        </header>

        <div className="space-y-10">
          {sections.map((section, i) => (
            <motion.section
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-lg bg-accent/5 flex items-center justify-center text-accent">
                  <section.icon size={16} />
                </div>
                <h2 className="text-xs font-black uppercase tracking-[0.3em] text-accent">{section.title}</h2>
              </div>

              <div className="glass rounded-[2rem] border-white/5 overflow-hidden">
                {section.items.map((item, j) => (
                  <div 
                    key={item.label}
                    className={`flex items-center justify-between p-6 ${j !== section.items.length - 1 ? "border-b border-white/5" : ""}`}
                  >
                    <div className="flex items-center gap-3">
                      <div>
                        <div className="text-[10px] font-black uppercase tracking-widest text-text-muted mb-1">{item.label}</div>
                        <div className="text-sm font-bold">{item.value}</div>
                      </div>
                      {item.badge === "verified" && (
                        <div className="px-2 py-0.5 bg-match-green/10 border border-match-green/20 rounded-full text-[7px] font-black uppercase tracking-widest text-match-green flex items-center gap-1">
                          <Check size={8} /> Verified
                        </div>
                      )}
                    </div>
                    {item.action ? (
                      <button 
                        onClick={item.action}
                        className="px-4 py-2 rounded-lg border border-accent text-accent text-[10px] font-black uppercase tracking-widest hover:bg-accent/5 transition-all"
                      >
                        {item.actionLabel}
                      </button>
                    ) : item.href ? (
                      <Link href={item.href}>
                        <ChevronRight size={16} className="text-text-muted hover:text-accent transition-colors cursor-pointer" />
                      </Link>
                    ) : (
                      <ChevronRight size={16} className="text-text-muted opacity-20" />
                    )}
                  </div>
                ))}
              </div>
            </motion.section>
          ))}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="pt-10 border-t border-white/5"
          >
            <button className="flex items-center gap-3 text-red-500/60 hover:text-red-500 transition-colors text-[10px] font-black uppercase tracking-[0.2em]">
              <LogOut size={16} /> Deactivate Account
            </button>
          </motion.div>
        </div>
      </main>

      <VerificationFlow isOpen={isVerifying} onClose={() => setIsVerifying(false)} />
      <VerificationLevelFlow isOpen={isLevelVerifying} onClose={() => setIsLevelVerifying(false)} />
    </div>
  );
}