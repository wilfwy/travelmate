"use client";

import Sidebar from "@/components/dashboard/Sidebar";
import { useTrustStore } from "@/store/useAppStore";
import { motion, type Variants } from "framer-motion";
import { useState } from "react";
import { Shield, Users, Phone, MapPin, Calendar, Plus, X, Check, ChevronRight, AlertTriangle, Heart, Share2, Mail, UserPlus } from "lucide-react";

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
const itemAnim: Variants = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } } };

export default function TrustCirclePage() {
  const { circle, addContact, removeContact, toggleShareLocation, toggleShareItinerary, setEmergencyContact } = useTrustStore();
  const [showAddModal, setShowAddModal] = useState(false);
  const [newContact, setNewContact] = useState({ name: "", email: "", phone: "", relation: "" });

  const handleAddContact = () => {
    if (!newContact.name.trim()) return;
    addContact({
      id: Date.now().toString(),
      name: newContact.name,
      email: newContact.email || `${newContact.name.toLowerCase()}@email.com`,
      phone: newContact.phone || "+33600000000",
      relation: newContact.relation || "Ami",
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${newContact.name}`,
      verified: false,
      since: new Date().toISOString().slice(0, 10),
      active: true,
    });
    setNewContact({ name: "", email: "", phone: "", relation: "" });
    setShowAddModal(false);
  };

  const emergency = circle.contacts.find(c => c.id === circle.emergencyContact);

  return (
    <div className="flex min-h-screen bg-background text-text-primary">
      <Sidebar />
      <main className="flex-1 ml-[240px] p-10 max-w-5xl relative">
        <div className="fixed top-[-200px] right-[-200px] w-[500px] h-[500px] bg-accent/5 blur-3xl rounded-full pointer-events-none" />
        <div className="fixed bottom-[-200px] left-[-200px] w-[400px] h-[400px] bg-accent/5 blur-3xl rounded-full pointer-events-none" />
        <motion.div initial="hidden" animate="show" variants={container}>
        <header className="flex items-center justify-between mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <h1 className="font-display text-4xl font-bold tracking-tighter gradient-text">Cercle de confiance</h1>
              <div className="px-3 py-1 bg-accent/5 border border-accent/10 rounded-full text-[9px] font-black uppercase tracking-widest text-accent">
                {circle.contacts.length} contacts
              </div>
            </div>
            <p className="text-text-muted text-sm font-medium">Votre réseau de confiance pour voyager en sécurité.</p>
          </div>
          <motion.button
            onClick={() => setShowAddModal(true)}
            whileHover={{ scale: 1.02, x: 2 }} whileTap={{ scale: 0.97 }}
            className="btn-shadowset-accent px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2"
          >
            <UserPlus size={14} /> Ajouter un contact
          </motion.button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left - Privacy Settings */}
          <div className="lg:col-span-1 space-y-6">
            <motion.div
              variants={itemAnim}
              className="glass-card p-8 rounded-[3rem] border-border/50"
            >
              <h3 className="section-label mb-6">Partage</h3>

              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-accent/5 border border-accent/10 flex items-center justify-center">
                      <MapPin size={18} className="text-accent" />
                    </div>
                    <div>
                      <div className="text-xs font-bold">Localisation</div>
                      <div className="text-[9px] text-text-muted font-medium">Partager ma position</div>
                    </div>
                  </div>
                  <button
                    onClick={toggleShareLocation}
                    className={`w-12 h-6 rounded-full transition-all relative ${circle.shareLocation ? "bg-accent" : "bg-white/10"}`}
                  >
                    <motion.div
                      animate={{ x: circle.shareLocation ? 24 : 2 }}
                      className="w-5 h-5 bg-background rounded-full absolute top-0.5"
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-accent/5 border border-accent/10 flex items-center justify-center">
                      <Calendar size={18} className="text-accent" />
                    </div>
                    <div>
                      <div className="text-xs font-bold">Itinéraire</div>
                      <div className="text-[9px] text-text-muted font-medium">Partager mon planning</div>
                    </div>
                  </div>
                  <button
                    onClick={toggleShareItinerary}
                    className={`w-12 h-6 rounded-full transition-all relative ${circle.shareItinerary ? "bg-accent" : "bg-white/10"}`}
                  >
                    <motion.div
                      animate={{ x: circle.shareItinerary ? 24 : 2 }}
                      className="w-5 h-5 bg-background rounded-full absolute top-0.5"
                    />
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Emergency Contact */}
            <motion.div
              variants={itemAnim}
              className={`glass-card p-8 rounded-[3rem] border-border/50 ${emergency ? "glass-card-danger" : ""}`}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                  <AlertTriangle size={18} className="text-red-400" />
                </div>
                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-red-400">Contact d'urgence</h3>
              </div>

              {emergency ? (
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-surface flex items-center justify-center border border-accent/10">
                    <span className="font-display text-lg font-bold text-accent/60">{emergency.name[0]}</span>
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-bold">{emergency.name}</div>
                    <div className="text-[9px] text-text-muted font-black uppercase tracking-widest">{emergency.relation}</div>
                  </div>
                  <Phone size={16} className="text-accent" />
                </div>
              ) : (
                <p className="text-[10px] text-text-muted font-medium">Aucun contact d'urgence défini.</p>
              )}
            </motion.div>

            {/* Trust Score */}
            <motion.div
              variants={itemAnim}
              className="glass-card p-8 rounded-[3rem] border-border/50 text-center"
            >
              <Shield size={32} className="text-accent mx-auto mb-4" />
              <div className="font-display text-3xl font-bold mb-1 tracking-tighter">{circle.contacts.length * 25}%</div>
              <p className="text-[10px] text-text-muted font-black uppercase tracking-widest">
                Trust Score
              </p>
              <div className="w-full h-1.5 bg-white/5 rounded-full mt-4 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${circle.contacts.length * 25}%` }}
                  className="h-full bg-accent rounded-full"
                />
              </div>
            </motion.div>
          </div>

          {/* Right - Contacts List */}
          <div className="lg:col-span-2">
            <h3 className="section-label mb-6">Vos contacts de confiance</h3>
            <div className="space-y-4">
              {circle.contacts.map((contact, i) => (
                <motion.div
                  key={contact.id}
                  variants={itemAnim}
                  whileHover={{ scale: 1.02, x: 2 }} whileTap={{ scale: 0.97 }}
                  className="glass-card-hoverable p-6 rounded-[2.5rem] border-border/50 group"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-5">
                      <div className="relative">
                        <div className="w-14 h-14 rounded-full bg-surface-brighter border border-border flex items-center justify-center">
                          <span className="font-display text-xl font-bold text-accent/40">{contact.name[0]}</span>
                        </div>
                        <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-background ${contact.active ? "bg-match-green" : "bg-text-muted"}`} />
                      </div>
                      <div>
                        <div className="flex items-center gap-3">
                          <h4 className="font-display text-lg font-bold tracking-tight">{contact.name}</h4>
                          {contact.verified && (
                            <div className="badge badge-success text-[7px]">
                              <Check size={8} /> Vérifié
                            </div>
                          )}
                        </div>
                        <div className="flex items-center gap-4 mt-1">
                          <span className="text-[10px] text-text-muted font-black uppercase tracking-widest">{contact.relation}</span>
                          <span className="w-1 h-1 bg-border rounded-full" />
                          <span className="text-[10px] text-text-muted font-medium">{contact.phone}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <motion.button
                        onClick={() => setEmergencyContact(contact.id)}
                        whileHover={{ scale: 1.02, x: 2 }} whileTap={{ scale: 0.97 }}
                        className={`btn-shadowset p-3 rounded-xl border transition-all ${
                          circle.emergencyContact === contact.id
                            ? "bg-red-500/10 border-red-500/20 text-red-400"
                            : "border-white/5 text-text-muted hover:border-accent/20 hover:text-accent"
                        }`}
                        title="Définir comme contact d'urgence"
                      >
                        <Heart size={14} />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.02, x: 2 }} whileTap={{ scale: 0.97 }}
                        className="btn-shadowset p-3 rounded-xl border border-white/5 text-text-muted hover:border-accent/20 hover:text-accent transition-all"
                        title="Partager la localisation"
                      >
                        <Share2 size={14} />
                      </motion.button>
                      <motion.button
                        onClick={() => removeContact(contact.id)}
                        whileHover={{ scale: 1.02, x: 2 }} whileTap={{ scale: 0.97 }}
                        className="btn-shadowset p-3 rounded-xl border border-white/5 text-text-muted hover:border-red-400/20 hover:text-red-400 transition-all"
                        title="Retirer"
                      >
                        <X size={14} />
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}

              {circle.contacts.length === 0 && (
                <div className="glass p-12 rounded-[3rem] border-border/50 text-center">
                  <Users size={40} className="text-text-muted mx-auto mb-4 opacity-30" />
                  <h3 className="font-display text-xl font-bold mb-2">Aucun contact</h3>
                  <p className="text-[10px] text-text-muted font-medium">Ajoutez des personnes de confiance à votre cercle.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        </motion.div>
        {/* Add Contact Modal */}
        {showAddModal && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={() => setShowAddModal(false)}
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative w-full max-w-md glass p-8 rounded-[3.5rem] border-white/10"
            >
              <button onClick={() => setShowAddModal(false)} className="absolute top-6 right-6 text-text-muted hover:text-text-primary">
                <X size={18} />
              </button>
              <h3 className="font-display text-2xl font-bold mb-6 tracking-tighter">Nouveau contact</h3>
              <div className="space-y-4 mb-8">
                <div className="group">
                  <label className="text-[9px] font-black uppercase tracking-widest text-text-muted mb-2 block">Nom</label>
                  <input
                    type="text"
                    placeholder="Prénom et nom"
                    className="w-full bg-[#161616] border border-white/5 p-4 rounded-xl outline-none focus:border-accent/30 transition-all text-sm font-medium"
                    value={newContact.name}
                    onChange={(e) => setNewContact({ ...newContact, name: e.target.value })}
                  />
                </div>
                <div className="group">
                  <label className="text-[9px] font-black uppercase tracking-widest text-text-muted mb-2 block">Email</label>
                  <input
                    type="email"
                    placeholder="email@exemple.com"
                    className="w-full bg-[#161616] border border-white/5 p-4 rounded-xl outline-none focus:border-accent/30 transition-all text-sm font-medium"
                    value={newContact.email}
                    onChange={(e) => setNewContact({ ...newContact, email: e.target.value })}
                  />
                </div>
                <div className="group">
                  <label className="text-[9px] font-black uppercase tracking-widest text-text-muted mb-2 block">Téléphone</label>
                  <input
                    type="tel"
                    placeholder="+33612345678"
                    className="w-full bg-[#161616] border border-white/5 p-4 rounded-xl outline-none focus:border-accent/30 transition-all text-sm font-medium"
                    value={newContact.phone}
                    onChange={(e) => setNewContact({ ...newContact, phone: e.target.value })}
                  />
                </div>
                <div className="group">
                  <label className="text-[9px] font-black uppercase tracking-widest text-text-muted mb-2 block">Relation</label>
                  <input
                    type="text"
                    placeholder="Famille, Ami, Conjoint(e)..."
                    className="w-full bg-[#161616] border border-white/5 p-4 rounded-xl outline-none focus:border-accent/30 transition-all text-sm font-medium"
                    value={newContact.relation}
                    onChange={(e) => setNewContact({ ...newContact, relation: e.target.value })}
                  />
                </div>
              </div>
              <motion.button
                onClick={handleAddContact}
                disabled={!newContact.name.trim()}
                whileHover={{ scale: 1.02, x: 2 }} whileTap={{ scale: 0.97 }}
                className="btn-shadowset-accent w-full py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] disabled:opacity-30 flex items-center justify-center gap-2"
              >
                <UserPlus size={14} /> Ajouter au cercle
              </motion.button>
            </motion.div>
          </div>
        )}
      </main>
    </div>
  );
}