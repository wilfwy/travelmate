"use client";

import Sidebar from "@/components/dashboard/Sidebar";
import { useReferralStore } from "@/store/useAppStore";
import { motion, type Variants } from "framer-motion";
import { useState } from "react";
import { Gift, Copy, Check, Share2, Users, Star, ChevronRight, RefreshCw, ExternalLink, Mail, MessageCircle, Send } from "lucide-react";

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
const itemAnim: Variants = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } } };

export default function ReferralPage() {
  const { code, totalInvites, earnedPoints, referrals, generateCode } = useReferralStore();
  const [copied, setCopied] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [showInvite, setShowInvite] = useState(false);

  const referralLink = `https://travelmate.app/join/${code}`;

  const copyCode = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const nextReward = 200;
  const progress = (earnedPoints / nextReward) * 100;

  const rewards = [
    { points: 50, label: "1 mois Premium", unlocked: earnedPoints >= 50 },
    { points: 100, label: "3 mois Premium", unlocked: earnedPoints >= 100 },
    { points: 200, label: "1 an Premium", unlocked: earnedPoints >= 200 },
  ];

  return (
    <div className="flex min-h-screen bg-background text-text-primary">
      <Sidebar />
      <main className="flex-1 ml-[240px] p-10 max-w-5xl relative">
        <div className="fixed top-[-200px] right-[-200px] w-[500px] h-[500px] bg-accent/5 blur-3xl rounded-full pointer-events-none" />
        <div className="fixed bottom-[-200px] left-[-200px] w-[400px] h-[400px] bg-accent/5 blur-3xl rounded-full pointer-events-none" />
        <motion.div initial="hidden" animate="show" variants={container}>
        <header className="flex items-center justify-between mb-12">
          <div>
            <h1 className="font-display text-4xl font-bold tracking-tighter mb-2 gradient-text">Parrainage</h1>
            <p className="text-text-muted text-sm font-medium">Invitez des amis et débloquez des récompenses Premium.</p>
          </div>
          <motion.button
            onClick={() => setShowInvite(true)}
            whileHover={{ scale: 1.02, x: 2 }} whileTap={{ scale: 0.97 }}
            className="btn-shadowset-accent px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2"
          >
            <Mail size={14} /> Inviter
          </motion.button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left Stats */}
          <div className="lg:col-span-1 space-y-6">
            <motion.div
              variants={itemAnim}
              className="glass-card p-8 rounded-[3rem] border-border/50 text-center"
            >
              <div className="w-16 h-16 bg-accent/5 rounded-[2rem] flex items-center justify-center mx-auto mb-6 border border-accent/10">
                <Gift className="text-accent" size={28} />
              </div>
              <div className="font-display text-5xl font-bold mb-2 tracking-tighter">{earnedPoints}</div>
              <p className="text-[10px] text-text-muted font-black uppercase tracking-widest mb-4">Points gagnés</p>
              <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(progress, 100)}%` }}
                  className="h-full bg-accent rounded-full"
                />
              </div>
              <p className="text-[9px] text-text-muted mt-2 font-medium">{earnedPoints} / {nextReward} pts pour la prochaine récompense</p>
            </motion.div>

            <motion.div
              variants={itemAnim}
              className="glass-card p-8 rounded-[3rem] border-border/50"
            >
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-accent mb-6">Récompenses</h3>
              <div className="space-y-4">
                {rewards.map((reward, i) => (
                  <div key={i} className={`flex items-center gap-4 p-4 rounded-2xl border transition-all ${reward.unlocked ? "bg-accent/5 border-accent/10" : "bg-[#161616] border-white/5 opacity-50"}`}>
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${reward.unlocked ? "bg-match-green/10 text-match-green" : "bg-white/5 text-text-muted"}`}>
                      {reward.unlocked ? <Check size={14} /> : <Star size={14} />}
                    </div>
                    <div>
                      <div className="text-xs font-bold">{reward.label}</div>
                      <div className="text-[9px] text-text-muted font-medium">{reward.points} points</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              variants={itemAnim}
              className="glass-card p-8 rounded-[3rem] border-border/50 text-center"
            >
              <div className="flex items-center justify-center gap-3 mb-4">
                <Users size={18} className="text-accent" />
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-text-muted">Total</span>
              </div>
              <div className="font-display text-4xl font-bold mb-1 tracking-tighter">{totalInvites}</div>
              <p className="text-[10px] text-text-muted font-black uppercase tracking-widest">Personnes invitées</p>
            </motion.div>
          </div>

          {/* Right Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Referral Link */}
            <motion.div
              variants={itemAnim}
              className="glass-card p-8 rounded-[3rem] border-accent/20 bg-accent/5"
            >
              <div className="flex items-center gap-3 mb-6">
                <Share2 size={18} className="text-accent" />
                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-accent">Votre lien de parrainage</h3>
              </div>

              <div className="flex gap-3 mb-6">
                <div className="flex-1 bg-background border border-white/5 p-4 rounded-2xl flex items-center justify-between">
                  <span className="text-sm font-bold tracking-tight text-accent">{code}</span>
                  <button
                    onClick={generateCode}
                    className="text-text-muted hover:text-accent transition-colors"
                    title="Générer un nouveau code"
                  >
                    <RefreshCw size={14} />
                  </button>
                </div>
                <motion.button
                  onClick={copyCode}
                  whileHover={{ scale: 1.02, x: 2 }} whileTap={{ scale: 0.97 }}
                  className="btn-shadowset-accent px-6 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2"
                >
                  {copied ? <><Check size={14} /> Copié</> : <><Copy size={14} /> Copier</>}
                </motion.button>
              </div>

              <div className="glass p-4 rounded-2xl border-white/5 bg-background/50">
                <p className="text-[10px] text-text-muted font-medium break-all">{referralLink}</p>
              </div>

              <div className="flex gap-3 mt-6">
                <motion.button
                  whileHover={{ scale: 1.02, x: 2 }} whileTap={{ scale: 0.97 }}
                  className="btn-shadowset flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2">
                  <MessageCircle size={12} /> WhatsApp
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02, x: 2 }} whileTap={{ scale: 0.97 }}
                  className="btn-shadowset flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2">
                  <ExternalLink size={12} /> Messenger
                </motion.button>
              </div>
            </motion.div>

            {/* Referral History */}
            <motion.div variants={itemAnim}>
              <h3 className="section-label">Historique des invitations</h3>
              <div className="space-y-3">
                {referrals.map((ref, i) => (
                  <motion.div
                    key={i}
                    variants={itemAnim}
                    whileHover={{ scale: 1.02, x: 2 }} whileTap={{ scale: 0.97 }}
                    className="glass-card-hoverable p-6 rounded-[2.5rem] border-border/50 flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-surface-brighter border border-border flex items-center justify-center">
                        <span className="font-display text-lg font-bold text-accent/40">{ref.name[0]}</span>
                      </div>
                      <div>
                        <div className="text-sm font-bold">{ref.name}</div>
                        <div className="flex items-center gap-3 text-[9px] text-text-muted">
                          <span className="font-medium">{ref.date}</span>
                          <span className="w-1 h-1 bg-border rounded-full" />
                          <span className={`badge text-[8px] ${ref.status === "joined" ? "badge-success" : "badge-warning"}`}>
                            {ref.status === "joined" ? "A rejoint" : "En attente"}
                          </span>
                        </div>
                      </div>
                    </div>
                    {ref.status === "joined" && (
                      <div className="flex items-center gap-2">
                        <div className="badge badge-accent text-[9px]">
                          +{ref.points} pts
                        </div>
                        <ChevronRight size={14} className="text-text-muted opacity-30" />
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        </motion.div>
        {/* Invite Modal */}
        {showInvite && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={() => setShowInvite(false)}
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative w-full max-w-md glass p-8 rounded-[3.5rem] border-white/10"
            >
              <div className="flex items-center gap-3 mb-8">
                <Mail size={20} className="text-accent" />
                <h3 className="font-display text-2xl font-bold tracking-tighter">Inviter par email</h3>
              </div>
              <div className="space-y-4 mb-8">
                <div className="group">
                  <label className="text-[9px] font-black uppercase tracking-widest text-text-muted mb-2 block">Email du destinataire</label>
                  <input
                    type="email"
                    placeholder="ami@exemple.com"
                    className="w-full bg-[#161616] border border-white/5 p-4 rounded-xl outline-none focus:border-accent/30 transition-all text-sm font-medium"
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                  />
                </div>
                <div className="glass p-4 rounded-2xl border-white/5 bg-accent/5">
                  <p className="text-[10px] text-text-muted font-medium leading-relaxed">
                    Rejoins-moi sur TravelMate avec mon code <strong className="text-accent">{code}</strong> et gagne 50 points de bonus ! 
                  </p>
                </div>
              </div>
              <motion.button
                onClick={() => { setInviteEmail(""); setShowInvite(false); }}
                disabled={!inviteEmail.trim()}
                whileHover={{ scale: 1.02, x: 2 }} whileTap={{ scale: 0.97 }}
                className="btn-shadowset-accent w-full py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] disabled:opacity-30 flex items-center justify-center gap-2"
              >
                <Send size={14} /> Envoyer l'invitation
              </motion.button>
            </motion.div>
          </div>
        )}
      </main>
    </div>
  );
}

