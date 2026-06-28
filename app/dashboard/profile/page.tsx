"use client";

import Sidebar from "@/components/dashboard/Sidebar";
import { useProfileStore, useUserStore } from "@/store/useAppStore";
import { motion, type Variants } from "framer-motion";
import { useState } from "react";
import { Camera, Globe, Heart, MapPin, Plus, X, Save, ChevronRight, Languages } from "lucide-react";
import Link from "next/link";

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
const itemAnim: Variants = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } } };

export default function ProfilePage() {
  const { user } = useUserStore();
  const { profile, dna, updateProfile } = useProfileStore();
  const [editing, setEditing] = useState(false);
  const [editData, setEditData] = useState({ ...profile });
  const [newInterest, setNewInterest] = useState("");
  const [newDest, setNewDest] = useState("");
  const [newLang, setNewLang] = useState("");

  const saveProfile = () => {
    updateProfile(editData);
    setEditing(false);
  };

  const addTag = (field: "interests" | "destinations" | "languages", value: string) => {
    if (!value.trim()) return;
    setEditData({ ...editData, [field]: [...editData[field], value.trim()] });
    if (field === "interests") setNewInterest("");
    if (field === "destinations") setNewDest("");
    if (field === "languages") setNewLang("");
  };

  const removeTag = (field: "interests" | "destinations" | "languages", value: string) => {
    setEditData({ ...editData, [field]: editData[field].filter((v: string) => v !== value) });
  };

  const getInitials = (name: string) => name.split(" ").map(n => n[0]).join("").toUpperCase();

  return (
    <div className="flex min-h-screen bg-background text-text-primary">
      <Sidebar />
      <main className="flex-1 ml-[240px] p-10 max-w-5xl relative">
        <div className="fixed top-[-200px] right-[-200px] w-[500px] h-[500px] bg-accent/5 blur-3xl rounded-full pointer-events-none" />
        <div className="fixed bottom-[-200px] left-[-200px] w-[400px] h-[400px] bg-accent/5 blur-3xl rounded-full pointer-events-none" />
        <motion.div initial="hidden" animate="show" variants={container}>
        <header className="flex items-center justify-between mb-12">
          <div>
            <h1 className="font-display text-4xl font-bold tracking-tighter mb-2 gradient-text">Profil voyageur</h1>
            <p className="text-text-muted text-sm font-medium">Votre identité de voyageur, votre style, votre vibe.</p>
          </div>
          <motion.button
            onClick={() => editing ? saveProfile() : setEditing(true)}
            whileHover={{ scale: 1.02, x: 2 }} whileTap={{ scale: 0.97 }}
            className={`rounded-xl text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2 px-6 py-3 ${
              editing ? "btn-shadowset-accent" : "btn-shadowset"
            }`}
          >
            {editing ? <><Save size={14} /> Enregistrer</> : "Modifier le profil"}
          </motion.button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left - Photo & Bio */}
          <div className="lg:col-span-1 space-y-6">
            <motion.div
              variants={itemAnim}
              className="glass-card p-8 rounded-[3rem] border-border/50 text-center"
            >
              <div className="relative w-40 h-40 mx-auto mb-6">
                <div className="w-full h-full rounded-[2.5rem] bg-surface-brighter border-2 border-accent/30 shadow-[0_0_30px_rgba(96,165,250,0.15)] flex items-center justify-center overflow-hidden group">
                  {editData.photoURL ? (
                    <img src={editData.photoURL} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <span className="font-display text-6xl font-bold text-accent/30">{getInitials(user?.name || "Traveler")}</span>
                  )}
                  {editing && (
                    <label className="absolute inset-0 bg-background/60 backdrop-blur-sm flex flex-col items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-all cursor-pointer">
                      <Camera size={24} className="text-accent" />
                      <span className="text-[8px] font-black uppercase tracking-widest text-accent">Changer</span>
                      <input type="file" accept="image/*" className="hidden" />
                    </label>
                  )}
                </div>
              </div>
              <h2 className="font-display text-2xl font-bold tracking-tighter mb-1">{user?.name}</h2>
              <div className="flex items-center justify-center gap-2 text-text-muted mb-6">
                <MapPin size={12} />
                <span className="text-[10px] font-black uppercase tracking-widest">{user?.nationality}</span>
              </div>

              {editing ? (
                <textarea
                  value={editData.bio}
                  onChange={(e) => setEditData({ ...editData, bio: e.target.value })}
                  className="w-full bg-[#161616] border border-white/5 p-4 rounded-2xl outline-none focus:border-accent/30 transition-all text-xs font-medium resize-none h-24"
                  placeholder="Parlez-nous de vous..."
                />
              ) : (
                <p className="text-xs text-text-muted leading-relaxed font-medium">{profile.bio}</p>
              )}
            </motion.div>

            {/* DNA Result */}
            {dna && (
              <motion.div
                variants={itemAnim}
                className="glass-card-hoverable p-6 rounded-[2.5rem] border-border/50"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-accent">Voyage DNA</h3>
                  <Link href="/dna">
                    <span className="text-[9px] text-text-muted hover:text-accent transition-colors font-black uppercase tracking-widest cursor-pointer">Voir détails</span>
                  </Link>
                </div>
                <div className="text-center">
                  <div className="font-display text-lg font-bold mb-1">{dna.archetype}</div>
                  <p className="text-[10px] text-text-muted font-medium leading-relaxed">{dna.archetypeDesc}</p>
                </div>
              </motion.div>
            )}
          </div>

          {/* Right - Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Langues */}
            <motion.section variants={itemAnim}>
              <h3 className="section-label">Langues parlées</h3>
              <div className="glass-card p-6 rounded-[2.5rem] border-border/50">
                <div className="flex flex-wrap gap-2 mb-4">
                  {(editing ? editData.languages : profile.languages).map((lang) => (
                    <span key={lang} className="tag px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                      <Languages size={12} />
                      {lang}
                      {editing && (
                        <button onClick={() => removeTag("languages", lang)} className="hover:text-white transition-colors">
                          <X size={10} />
                        </button>
                      )}
                    </span>
                  ))}
                </div>
                {editing && (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Ajouter une langue"
                      className="flex-1 bg-[#161616] border border-white/5 p-3 rounded-xl outline-none focus:border-accent/30 transition-all text-xs font-medium"
                      value={newLang}
                      onChange={(e) => setNewLang(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && addTag("languages", newLang)}
                    />
                    <motion.button
                      onClick={() => addTag("languages", newLang)}
                      whileHover={{ scale: 1.02, x: 2 }} whileTap={{ scale: 0.97 }}
                      className="btn-shadowset px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest"
                    >
                      <Plus size={14} />
                    </motion.button>
                  </div>
                )}
              </div>
            </motion.section>

            {/* Style de voyage */}
            <motion.section variants={itemAnim}>
              <h3 className="section-label">Style de voyage</h3>
              <div className="glass-card p-6 rounded-[2.5rem] border-border/50">
                {editing ? (
                  <div className="grid grid-cols-2 gap-3">
                    {["Adventure", "Cultural", "Relax", "Party", "Nature", "Foodie", "Luxury", "Budget"].map((style) => (
                      <motion.button
                        key={style}
                        onClick={() => setEditData({ ...editData, travelStyle: style })}
                        whileHover={{ scale: 1.02, x: 2 }} whileTap={{ scale: 0.97 }}
                        className={`p-4 rounded-2xl border text-[10px] font-black uppercase tracking-widest transition-all ${
                          editData.travelStyle === style
                            ? "tag-active bg-accent/10 border-accent text-accent"
                            : "tag bg-[#161616] border-white/5 text-text-muted hover:border-white/20"
                        }`}
                      >
                        {style}
                      </motion.button>
                    ))}
                  </div>
                ) : (
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center">
                      <Globe size={20} className="text-accent" />
                    </div>
                    <span className="font-display text-lg font-bold tracking-tight">{profile.travelStyle}</span>
                  </div>
                )}
              </div>
            </motion.section>

            {/* Centres d'intérêt */}
            <motion.section variants={itemAnim}>
              <h3 className="section-label">Centres d'intérêt</h3>
              <div className="glass-card p-6 rounded-[2.5rem] border-border/50">
                <div className="flex flex-wrap gap-2 mb-4">
                  {(editing ? editData.interests : profile.interests).map((item) => (
                    <span key={item} className="tag px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                      <Heart size={10} className="text-accent" />
                      {item}
                      {editing && (
                        <button onClick={() => removeTag("interests", item)} className="hover:text-white transition-colors">
                          <X size={10} />
                        </button>
                      )}
                    </span>
                  ))}
                </div>
                {editing && (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Ajouter un intérêt"
                      className="flex-1 bg-[#161616] border border-white/5 p-3 rounded-xl outline-none focus:border-accent/30 transition-all text-xs font-medium"
                      value={newInterest}
                      onChange={(e) => setNewInterest(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && addTag("interests", newInterest)}
                    />
                    <motion.button
                      onClick={() => addTag("interests", newInterest)}
                      whileHover={{ scale: 1.02, x: 2 }} whileTap={{ scale: 0.97 }}
                      className="btn-shadowset px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest"
                    >
                      <Plus size={14} />
                    </motion.button>
                  </div>
                )}
              </div>
            </motion.section>

            {/* Destinations */}
            <motion.section variants={itemAnim}>
              <h3 className="section-label">Destinations rêvées</h3>
              <div className="glass-card p-6 rounded-[2.5rem] border-border/50">
                <div className="flex flex-wrap gap-2 mb-4">
                  {(editing ? editData.destinations : profile.destinations).map((dest) => (
                    <span key={dest} className="tag px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                      <MapPin size={10} />
                      {dest}
                      {editing && (
                        <button onClick={() => removeTag("destinations", dest)} className="hover:text-white transition-colors">
                          <X size={10} />
                        </button>
                      )}
                    </span>
                  ))}
                </div>
                {editing && (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Ajouter une destination"
                      className="flex-1 bg-[#161616] border border-white/5 p-3 rounded-xl outline-none focus:border-accent/30 transition-all text-xs font-medium"
                      value={newDest}
                      onChange={(e) => setNewDest(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && addTag("destinations", newDest)}
                    />
                    <motion.button
                      onClick={() => addTag("destinations", newDest)}
                      whileHover={{ scale: 1.02, x: 2 }} whileTap={{ scale: 0.97 }}
                      className="btn-shadowset px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest"
                    >
                      <Plus size={14} />
                    </motion.button>
                  </div>
                )}
              </div>
            </motion.section>
          </div>
        </div>
        </motion.div>
      </main>
    </div>
  );
}