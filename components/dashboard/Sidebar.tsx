"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useUserStore } from "@/store/useAppStore";
import { 
  LayoutDashboard, 
  Users, 
  MessageSquare, 
  Calendar, 
  Settings, 
  LogOut,
  ChevronUp,
  Search,
  Sparkles,
  User,
  Shield,
  MapPin,
  Plane,
  Heart,
  Gift,
  Compass,
  DollarSign,
  Globe,
  BookOpen,
  Trophy,
  AlertTriangle,
  MessageCircle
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

export default function Sidebar() {
  const pathname = usePathname();
  const { user, plan } = useUserStore();
  const sections = [...new Set(NAV_ITEMS.map(i => i.section))];

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-[240px] bg-background border-r border-white/5 flex flex-col z-50 p-4">
      <div className="px-4 py-8 mb-4">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 rounded-xl bg-accent flex items-center justify-center shadow-[0_0_20px_rgba(201,185,154,0.3)] group-hover:scale-110 transition-transform">
            <Sparkles size={16} className="text-background" />
          </div>
          <span className="font-display text-xl font-bold tracking-tighter text-text-primary">TravelMate</span>
        </Link>
      </div>

      <div className="px-2 mb-4">
        <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/5 text-text-muted hover:bg-white/[0.05] transition-all group">
          <Search size={14} className="group-hover:text-accent transition-colors" />
          <span className="text-[10px] font-black uppercase tracking-widest">Search...</span>
          <span className="ml-auto text-[8px] font-black bg-white/5 px-1.5 py-0.5 rounded border border-white/5">Ctrl+K</span>
        </button>
      </div>

      <nav className="flex-1 space-y-0.5 px-2 overflow-y-auto scrollbar-hide">
        {sections.map(section => (
          <div key={section}>
            <div className="text-[9px] font-black text-text-muted uppercase tracking-[0.3em] px-4 mb-3 mt-4 first:mt-2">{section}</div>
            {NAV_ITEMS.filter(i => i.section === section).map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link key={item.id} href={item.href}
                  className={`flex items-center gap-3 px-4 py-2 rounded-xl transition-all group relative ${isActive ? 'text-accent' : 'text-text-muted hover:text-text-primary hover:bg-white/[0.02]'}`}>
                  {isActive && <motion.div layoutId={`nav-${item.id}`} className="absolute inset-0 bg-accent/5 rounded-xl border-l-2 border-accent" />}
                  <item.icon size={16} className={`relative z-10 ${isActive ? 'text-accent' : 'opacity-50 group-hover:opacity-100'}`} />
                  <span className="text-[10px] font-black uppercase tracking-widest relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      {plan === 'Free' && (
        <div className="m-2 p-5 rounded-2xl bg-accent/5 border border-accent/10 relative overflow-hidden group">
          <div className="relative z-10">
            <p className="text-[10px] font-black text-accent uppercase tracking-[0.2em] mb-2">Pro Access</p>
            <p className="text-[10px] text-text-muted mb-4 font-medium leading-relaxed">Unlock unlimited matches & AI tools.</p>
            <button className="w-full py-2.5 bg-accent text-background rounded-xl text-[9px] font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all">Upgrade Now</button>
          </div>
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-16 h-16 bg-accent/10 blur-2xl rounded-full group-hover:scale-150 transition-transform" />
        </div>
      )}

      <div className="mt-auto px-2 pt-4 border-t border-white/5">
        <Link href="/dashboard/profile">
          <button className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-white/[0.03] transition-all group">
            <div className="w-8 h-8 rounded-full border border-white/10 p-0.5">
              <img src={user?.avatar} alt={user?.name} className="w-full h-full rounded-full bg-surface-brighter" />
            </div>
            <div className="flex-1 text-left min-w-0">
              <div className="text-[11px] font-black text-text-primary truncate uppercase tracking-tighter">{user?.name}</div>
              <div className="text-[9px] font-black text-accent/60 uppercase tracking-widest">{plan}</div>
            </div>
            <ChevronUp size={14} className="text-text-muted group-hover:text-text-primary transition-colors" />
          </button>
        </Link>
      </div>
    </aside>
  );
}