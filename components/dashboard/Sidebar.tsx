"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useUserStore } from "@/store/useAppStore";
import { 
  LayoutDashboard, Users, MessageSquare, Calendar, Settings, LogOut,
  ChevronUp, Search, Sparkles, User, Shield, MapPin, Plane,
  Heart, Gift, Compass, DollarSign, Globe, BookOpen, Trophy,
  AlertTriangle, MessageCircle, Star
} from "lucide-react";
import { motion } from "framer-motion";

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Overview', icon: LayoutDashboard, href: '/dashboard', section: 'Platform' },
  { id: 'matches', label: 'Discovery', icon: Users, href: '/dashboard/matches', section: 'Platform' },
  { id: 'messages', label: 'Inbox', icon: MessageSquare, href: '/dashboard/messages', section: 'Platform' },
  { id: 'itinerary', label: 'Itinerary', icon: Calendar, href: '/dashboard/itinerary', section: 'Platform' },
  { id: 'profile', label: 'Profile', icon: User, href: '/dashboard/profile', section: 'Social' },
  { id: 'nearby', label: 'Qui est là', icon: MapPin, href: '/dashboard/nearby', section: 'Social' },
  { id: 'flights', label: 'Flight Buddy', icon: Plane, href: '/dashboard/flights', section: 'Social' },
  { id: 'trust', label: 'Trust Circle', icon: Shield, href: '/dashboard/trust', section: 'Social' },
  { id: 'referral', label: 'Referral', icon: Gift, href: '/dashboard/referral', section: 'Social' },
  { id: 'trips', label: 'Voyages', icon: Compass, href: '/dashboard/trips', section: 'Travel' },
  { id: 'wallet', label: 'Wallet', icon: DollarSign, href: '/dashboard/wallet', section: 'Travel' },
  { id: 'spots', label: 'Découverte', icon: Globe, href: '/dashboard/spots', section: 'Travel' },
  { id: 'airports', label: 'Aéroports', icon: Plane, href: '/dashboard/airports', section: 'Travel' },
  { id: 'locals', label: 'Locals First', icon: Heart, href: '/dashboard/locals', section: 'Travel' },
  { id: 'journal', label: 'Journal', icon: BookOpen, href: '/dashboard/journal', section: 'Community' },
  { id: 'forum', label: 'Forum', icon: MessageCircle, href: '/dashboard/forum', section: 'Community' },
  { id: 'tips', label: 'Tips', icon: Sparkles, href: '/dashboard/tips', section: 'Community' },
  { id: 'challenges', label: 'Défis', icon: Trophy, href: '/dashboard/challenges', section: 'Community' },
  { id: 'sos', label: 'Sécurité', icon: AlertTriangle, href: '/dashboard/sos', section: 'Security' },
  { id: 'settings', label: 'Settings', icon: Settings, href: '/dashboard/settings', section: 'Platform' },
];

function NavItem({ item, isActive }: { item: typeof NAV_ITEMS[number]; isActive: boolean }) {
  return (
    <Link href={item.href}>
      <motion.div
        whileHover={{ x: 2 }}
        whileTap={{ scale: 0.98 }}
        className={`flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all group relative cursor-pointer ${
          isActive ? 'text-accent' : 'text-text-muted hover:text-text-primary'
        }`}
      >
        {isActive && (
          <motion.div
            layoutId="nav-active"
            className="absolute inset-0 bg-gradient-to-r from-accent/8 to-transparent rounded-xl border-l-[2.5px] border-accent"
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
          />
        )}
        <item.icon size={16} className={`relative z-10 ${isActive ? 'text-accent' : 'opacity-50 group-hover:opacity-100 transition-opacity'}`} />
        <span className="text-[10px] font-black uppercase tracking-widest relative z-10">{item.label}</span>
        {isActive && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="ml-auto w-1.5 h-1.5 rounded-full bg-accent relative z-10"
          />
        )}
      </motion.div>
    </Link>
  );
}

export default function Sidebar() {
  const pathname = usePathname();
  const { user, plan } = useUserStore();
  const sections = [...new Set(NAV_ITEMS.map(i => i.section))];

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-[240px] bg-background/90 backdrop-blur-2xl border-r border-border/20 flex flex-col z-50 p-4">
      <div className="px-4 py-6 mb-2">
        <Link href="/" className="flex items-center gap-3 group">
          <motion.div
            whileHover={{ rotate: -15, scale: 1.1 }}
            className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent to-accent-dim flex items-center justify-center shadow-[0_0_25px_rgba(96,165,250,0.3)] group-hover:shadow-[0_0_35px_rgba(96,165,250,0.5)] transition-shadow"
          >
            <Sparkles size={18} className="text-background" />
          </motion.div>
          <span className="font-display text-xl font-bold tracking-tight">
            <span className="gradient-text">TravelMate</span>
          </span>
        </Link>
      </div>

      <div className="px-2 mb-4">
        <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl bg-surface/50 border border-border text-text-muted hover:bg-surface-brighter hover:border-accent/20 transition-all group">
          <Search size={14} className="group-hover:text-accent transition-colors" />
          <span className="text-[10px] font-black uppercase tracking-widest">Search...</span>
          <span className="ml-auto text-[8px] font-black bg-white/5 px-1.5 py-0.5 rounded border border-white/10">Ctrl+K</span>
        </button>
      </div>

      <nav className="flex-1 space-y-0.5 px-2 overflow-y-auto scrollbar-hide">
        {sections.map(section => (
          <div key={section}>
            <div className="text-[9px] font-black text-text-muted/50 uppercase tracking-[0.3em] px-4 mb-2 mt-5 first:mt-1">
              {section}
            </div>
            {NAV_ITEMS.filter(i => i.section === section).map((item) => (
              <NavItem key={item.id} item={item} isActive={pathname === item.href} />
            ))}
          </div>
        ))}
      </nav>

      {plan === 'Free' && (
        <div className="m-2 p-5 rounded-2xl bg-gradient-to-br from-accent/8 to-accent-dim/5 border border-accent/15 relative overflow-hidden group cursor-pointer">
          <motion.div
            className="absolute -top-6 -right-6 w-20 h-20 bg-accent/10 blur-3xl rounded-full"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-3">
              <Star size={12} className="text-accent" />
              <p className="text-[10px] font-black text-accent uppercase tracking-[0.2em]">Pro Access</p>
            </div>
            <p className="text-[10px] text-text-muted mb-4 font-medium leading-relaxed">
              Débloque les voyages illimités & l&apos;IA.
            </p>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="w-full py-2.5 bg-gradient-to-r from-accent to-accent-dim text-background rounded-xl text-[9px] font-black uppercase tracking-widest shadow-[0_0_20px_rgba(96,165,250,0.3)]"
            >
              Upgrade Now
            </motion.button>
          </div>
        </div>
      )}

      <div className="mt-auto px-2 pt-4 border-t border-border/20">
        <Link href="/dashboard/profile">
          <motion.button
            whileHover={{ x: 2 }}
            whileTap={{ scale: 0.98 }}
            className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-white/[0.03] transition-all group"
          >
            <div className="w-9 h-9 rounded-full border-2 border-accent/20 p-0.5">
              <div className="w-full h-full rounded-full bg-gradient-to-br from-accent/20 to-accent-dim/10 flex items-center justify-center">
                <User size={14} className="text-accent" />
              </div>
            </div>
            <div className="flex-1 text-left min-w-0">
              <div className="text-[10px] font-black text-text-primary truncate uppercase tracking-tight">{user?.name || 'Voyageur'}</div>
              <div className="text-[8px] font-bold text-accent/60 uppercase tracking-widest">{plan}</div>
            </div>
            <ChevronUp size={14} className="text-text-muted/50 group-hover:text-text-primary transition-colors" />
          </motion.button>
        </Link>
      </div>
    </aside>
  );
}
