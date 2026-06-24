"use client";

import Sidebar from "@/components/dashboard/Sidebar";
import { motion } from "framer-motion";
import { useState } from "react";
import { DollarSign, Plus, Trash2, Users, PieChart, ArrowUpRight, ArrowDownRight, Receipt, X } from "lucide-react";

const MOCK_WALLET = { total: 2500, spent: 875, currency: '€' };
const MOCK_EXPENSES = [
  { id: 'e1', label: 'Vol Paris → Bali', amount: 520, paidBy: 'Moi', split: true, date: '2026-07-10', category: 'transport' as const },
  { id: 'e2', label: 'Villa Ubud 3 nuits', amount: 340, paidBy: 'Elena', split: true, date: '2026-07-15', category: 'hebergement' as const },
  { id: 'e3', label: 'Dîner au coucher du soleil', amount: 45, paidBy: 'Moi', split: false, date: '2026-07-16', category: 'nourriture' as const },
  { id: 'e4', label: 'Location scooter 2 jours', amount: 30, paidBy: 'Moi', split: true, date: '2026-07-17', category: 'transport' as const },
  { id: 'e5', label: 'Massage balinais', amount: 25, paidBy: 'Elena', split: false, date: '2026-07-18', category: 'activite' as const },
  { id: 'e6', label: 'Cours de cuisine', amount: 55, paidBy: 'Moi', split: true, date: '2026-07-19', category: 'activite' as const },
];

const CATEGORIES = [
  { key: 'transport', label: 'Transport', color: 'text-blue-400', bg: 'bg-blue-400/10' },
  { key: 'hebergement', label: 'Hébergement', color: 'text-purple-400', bg: 'bg-purple-400/10' },
  { key: 'nourriture', label: 'Nourriture', color: 'text-orange-400', bg: 'bg-orange-400/10' },
  { key: 'activite', label: 'Activité', color: 'text-green-400', bg: 'bg-green-400/10' },
  { key: 'autre', label: 'Autre', color: 'text-text-muted', bg: 'bg-white/5' },
];

export default function WalletPage() {
  const [showAdd, setShowAdd] = useState(false);
  const [expenses, setExpenses] = useState(MOCK_EXPENSES);
  const wallet = MOCK_WALLET;
  const [form, setForm] = useState({ label: '', amount: '', category: 'transport' as string, paidBy: 'Moi', split: false });

  const progress = (wallet.spent / wallet.total) * 100;
  const remaining = wallet.total - wallet.spent;

  const addExpense = () => {
    if (!form.label || !form.amount) return;
    const newExpense = { id: Date.now().toString(), label: form.label, amount: Number(form.amount), paidBy: form.paidBy, split: form.split, date: new Date().toISOString().slice(0, 10), category: form.category as any };
    setExpenses([newExpense, ...expenses]);
    setShowAdd(false);
    setForm({ label: '', amount: '', category: 'transport', paidBy: 'Moi', split: false });
  };

  const totalsByCategory = CATEGORIES.map(cat => ({
    ...cat,
    total: expenses.filter(e => e.category === cat.key).reduce((sum, e) => sum + e.amount, 0),
  }));

  return (
    <div className="flex min-h-screen bg-background text-text-primary">
      <Sidebar />
      <main className="flex-1 ml-[240px] p-10 max-w-6xl">
        <header className="flex items-center justify-between mb-12">
          <div>
            <h1 className="font-display text-4xl font-bold tracking-tighter mb-2">Travel Wallet</h1>
            <p className="text-text-muted text-sm font-medium">Suivez vos dépenses et splittez avec vos compagnons.</p>
          </div>
          <button onClick={() => setShowAdd(true)} className="px-5 py-3 bg-accent text-background rounded-xl text-[10px] font-black uppercase tracking-[0.2em] hover:scale-105 active:scale-95 transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(59,130,246,0.2)]">
            <Plus size={14} /> Ajouter une dépense
          </button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left — Stats */}
          <div className="lg:col-span-1 space-y-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass p-8 rounded-[3rem] border-border/50">
              <div className="flex items-center gap-3 mb-6">
                <DollarSign size={20} className="text-accent" />
                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-accent">Budget</h3>
              </div>
              <div className="text-center">
                <div className="font-display text-5xl font-bold mb-1 tracking-tighter">{wallet.total}{wallet.currency}</div>
                <p className="text-[10px] text-text-muted font-black uppercase tracking-widest mb-6">Budget total</p>
                <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden mb-4">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${progress}%` }} className="h-full bg-accent rounded-full" />
                </div>
                <div className="flex justify-between text-[10px]">
                  <span className="font-bold text-text-muted">Dépensé: {wallet.spent}{wallet.currency}</span>
                  <span className="font-bold text-accent">Restant: {remaining}{wallet.currency}</span>
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass p-8 rounded-[3rem] border-border/50">
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-accent mb-6">Par catégorie</h3>
              <div className="space-y-4">
                {totalsByCategory.filter(c => c.total > 0).map((cat, i) => (
                  <div key={cat.key} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-xl ${cat.bg} flex items-center justify-center ${cat.color}`}>
                        <PieChart size={14} />
                      </div>
                      <span className="text-xs font-medium">{cat.label}</span>
                    </div>
                    <span className="text-xs font-bold">{cat.total}{wallet.currency}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Bourse aux places */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass p-8 rounded-[3rem] border-border/50">
              <div className="flex items-center gap-3 mb-4">
                <Users size={18} className="text-accent" />
                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-accent">Bourse aux places</h3>
              </div>
              <p className="text-[10px] text-text-muted font-medium mb-4 leading-relaxed">
                Revendez ou réservez des places sur des voyages planifiés.
              </p>
              <div className="space-y-3">
                {[{ dest: 'Bali', spots: 2, price: 400, host: 'Elena' }, { dest: 'Zermatt', spots: 1, price: 600, host: 'Marcus' }].map((offer, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-[#161616] border border-white/5">
                    <div>
                      <div className="text-xs font-bold">{offer.dest}</div>
                      <div className="text-[9px] text-text-muted">{offer.spots} place(s) · {offer.host}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-bold text-accent">{offer.price}{wallet.currency}</div>
                      <button className="text-[8px] font-black uppercase tracking-widest text-accent hover:underline">Réserver</button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right — Expenses */}
          <div className="lg:col-span-2">
            <h3 className="section-label mb-6">Dépenses récentes</h3>
            <div className="space-y-3">
              {expenses.map((exp, i) => {
                const cat = CATEGORIES.find(c => c.key === exp.category) || CATEGORIES[4];
                return (
                  <motion.div key={exp.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                    className="glass p-6 rounded-[2.5rem] border-border/50 hover:border-accent/20 transition-all flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-xl ${cat.bg} flex items-center justify-center ${cat.color}`}>
                        <Receipt size={16} />
                      </div>
                      <div>
                        <div className="text-sm font-bold">{exp.label}</div>
                        <div className="flex items-center gap-3 text-[9px] text-text-muted">
                          <span>{exp.date}</span>
                          <span className={`px-2 py-0.5 rounded-full text-[7px] font-black uppercase tracking-widest ${cat.color} ${cat.bg}`}>{cat.label}</span>
                          {exp.split && <span className="flex items-center gap-1 text-accent"><Users size={10} /> Split</span>}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <div className="text-sm font-bold">{exp.amount}{wallet.currency}</div>
                        <div className="text-[8px] text-text-muted font-black uppercase tracking-widest">{exp.paidBy}</div>
                      </div>
                      <button className="opacity-0 group-hover:opacity-100 transition-all p-2 hover:bg-red-500/10 rounded-lg text-red-400"><Trash2 size={14} /></button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Add Expense Modal */}
        {showAdd && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={() => setShowAdd(false)} className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="relative w-full max-w-md glass p-8 rounded-[3.5rem] border-white/10">
              <div className="flex items-center gap-3 mb-8"><DollarSign size={20} className="text-accent" /><h3 className="font-display text-2xl font-bold tracking-tighter">Nouvelle dépense</h3></div>
              <div className="space-y-4 mb-8">
                <div className="group">
                  <label className="text-[9px] font-black uppercase tracking-widest text-text-muted mb-2 block">Libellé</label>
                  <input type="text" placeholder="Vol, hôtel, repas..." className="w-full bg-[#161616] border border-white/5 p-4 rounded-xl outline-none focus:border-accent/30 transition-all text-sm font-medium"
                    value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="group">
                    <label className="text-[9px] font-black uppercase tracking-widest text-text-muted mb-2 block">Montant</label>
                    <input type="number" placeholder="0" className="w-full bg-[#161616] border border-white/5 p-4 rounded-xl outline-none focus:border-accent/30 transition-all text-sm font-medium"
                      value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} />
                  </div>
                  <div className="group">
                    <label className="text-[9px] font-black uppercase tracking-widest text-text-muted mb-2 block">Payé par</label>
                    <input type="text" placeholder="Moi, Elena..." className="w-full bg-[#161616] border border-white/5 p-4 rounded-xl outline-none focus:border-accent/30 transition-all text-sm font-medium"
                      value={form.paidBy} onChange={(e) => setForm({ ...form, paidBy: e.target.value })} />
                  </div>
                </div>
                <div className="group">
                  <label className="text-[9px] font-black uppercase tracking-widest text-text-muted mb-2 block">Catégorie</label>
                  <div className="flex flex-wrap gap-2">
                    {CATEGORIES.map(cat => (
                      <button key={cat.key} onClick={() => setForm({ ...form, category: cat.key })}
                        className={`px-4 py-2 rounded-xl border text-[8px] font-black uppercase tracking-widest transition-all ${form.category === cat.key ? `${cat.bg} ${cat.color} border-accent/20` : 'bg-[#161616] border-white/5 text-text-muted hover:border-white/20'}`}>
                        {cat.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 rounded-2xl bg-[#161616] border border-white/5">
                  <div className="flex items-center gap-3"><Users size={14} className="text-accent" /><span className="text-xs font-medium">Partager la dépense</span></div>
                  <button onClick={() => setForm({ ...form, split: !form.split })}
                    className={`w-12 h-6 rounded-full transition-all relative ${form.split ? 'bg-accent' : 'bg-white/10'}`}>
                    <motion.div animate={{ x: form.split ? 24 : 2 }} className="w-5 h-5 bg-background rounded-full absolute top-0.5" />
                  </button>
                </div>
              </div>
              <div className="flex gap-4">
                <button onClick={() => setShowAdd(false)} className="flex-1 py-4 text-[10px] font-black uppercase tracking-widest text-text-muted hover:text-text-primary transition-all">Annuler</button>
                <button onClick={addExpense} className="flex-1 py-4 bg-accent text-background rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:scale-[1.02] active:scale-[0.98] transition-all">Ajouter</button>
              </div>
            </motion.div>
          </div>
        )}
      </main>
    </div>
  );
}