"use client";

import Sidebar from "@/components/dashboard/Sidebar";
import { useFlightStore } from "@/store/useAppStore";
import { motion, type Variants } from "framer-motion";
import { useState } from "react";
import { Plane, Search, MapPin, Calendar, Clock, Users, ArrowRight, Check, Loader2 } from "lucide-react";

const MOCK_BUDDIES = [
  { uid: 'f1', name: 'Emma', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma', age: 27, bio: 'Voyage solo vers Bali', compatibility: 96, flight: { flightNumber: 'AF256', airline: 'Air France', departure: 'CDG', arrival: 'DPS', date: '2026-07-15', time: '23:45', from: 'Paris', to: 'Denpasar' } },
  { uid: 'f2', name: 'Jules', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jules', age: 31, bio: 'Photographe en vadrouille', compatibility: 89, flight: { flightNumber: 'EK073', airline: 'Emirates', departure: 'CDG', arrival: 'DXB', date: '2026-07-16', time: '21:30', from: 'Paris', to: 'Dubai' } },
  { uid: 'f3', name: 'Léa', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lea', age: 25, bio: 'Digital nomade depuis 2 ans', compatibility: 92, flight: { flightNumber: 'TK1828', airline: 'Turkish Airlines', departure: 'ORY', arrival: 'IST', date: '2026-07-15', time: '06:15', from: 'Paris', to: 'Istanbul' } },
  { uid: 'f4', name: 'Maxime', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Maxime', age: 29, bio: 'Surfeur en quête de vagues', compatibility: 84, flight: { flightNumber: 'TO4610', airline: 'Transavia', departure: 'CDG', arrival: 'AGP', date: '2026-07-18', time: '14:20', from: 'Paris', to: 'Malaga' } },
];

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
const itemAnim: Variants = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } } };

export default function FlightsPage() {
  const { myFlight, setMyFlight, buddies, setBuddies } = useFlightStore();
  const [showAddFlight, setShowAddFlight] = useState(false);
  const [flightForm, setFlightForm] = useState({ flightNumber: "", date: "", from: "", to: "" });
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  const handleAddFlight = () => {
    setIsSearching(true);
    setTimeout(() => {
      setMyFlight(flightForm);
      setBuddies(MOCK_BUDDIES.filter(b =>
        b.flight.from.toLowerCase().includes(flightForm.from.toLowerCase()) ||
        b.flight.to.toLowerCase().includes(flightForm.to.toLowerCase()) ||
        b.flight.date === flightForm.date
      ));
      setIsSearching(false);
      setShowAddFlight(false);
    }, 1500);
  };

  const displayBuddies = buddies.length > 0 ? buddies : MOCK_BUDDIES;

  return (
    <div className="flex min-h-screen bg-background text-text-primary">
      <Sidebar />
      <main className="flex-1 ml-[240px] p-10 max-w-6xl relative">
        <div className="fixed top-[-200px] right-[-200px] w-[500px] h-[500px] bg-accent/5 blur-3xl rounded-full pointer-events-none" />
        <div className="fixed bottom-[-200px] left-[-200px] w-[400px] h-[400px] bg-accent/5 blur-3xl rounded-full pointer-events-none" />
        <motion.div initial="hidden" animate="show" variants={container}>
        <header className="flex items-center justify-between mb-12">
          <div>
            <h1 className="font-display text-4xl font-bold tracking-tighter mb-2 gradient-text">Compagnon de vol</h1>
            <p className="text-text-muted text-sm font-medium">Trouvez des voyageurs sur le même vol que vous.</p>
          </div>
          <motion.button
            onClick={() => setShowAddFlight(true)}
            whileHover={{ scale: 1.02, x: 2 }} whileTap={{ scale: 0.97 }}
            className="btn-shadowset-accent px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2"
          >
            <Plane size={14} /> Ajouter mon vol
          </motion.button>
        </header>

        {/* My Flight */}
        {myFlight && (
          <motion.div
            variants={itemAnim}
            className="glass-card p-6 rounded-[3rem] border-accent/20 bg-accent/5 mb-8"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center">
                  <Plane size={24} className="text-accent" />
                </div>
                <div>
                  <div className="text-xs font-black uppercase tracking-widest text-accent mb-1">Mon vol</div>
                  <div className="font-display text-2xl font-bold tracking-tight">{myFlight.flightNumber}</div>
                  <div className="flex items-center gap-4 mt-1">
                    <span className="text-[10px] text-text-muted font-medium flex items-center gap-1">
                      <MapPin size={10} /> {myFlight.from}
                    </span>
                    <ArrowRight size={12} className="text-accent" />
                    <span className="text-[10px] text-text-muted font-medium flex items-center gap-1">
                      <MapPin size={10} /> {myFlight.to}
                    </span>
                    <span className="text-[10px] text-text-muted font-medium flex items-center gap-1">
                      <Calendar size={10} /> {myFlight.date}
                    </span>
                  </div>
                </div>
              </div>
              <div className="badge badge-accent">
                {displayBuddies.length} compagnons trouvés
              </div>
            </div>
          </motion.div>
        )}

        {/* Search companions */}
        {!myFlight && (
          <motion.div
            variants={itemAnim}
            className="glass-card p-10 rounded-[3.5rem] border-border/50 text-center mb-10"
          >
            <div className="w-20 h-20 bg-accent/5 rounded-[2.5rem] flex items-center justify-center mx-auto mb-6 border border-accent/10">
              <Plane className="text-accent" size={36} />
            </div>
            <h2 className="font-display text-3xl font-bold mb-4 tracking-tighter">Ajoutez votre vol</h2>
            <p className="text-text-muted text-sm mb-8 max-w-md mx-auto font-medium">
              Recherchez des compagnons de voyage partageant le même vol ou la même destination.
            </p>
            <div className="flex gap-3 max-w-md mx-auto">
              <input
                type="text"
                placeholder="Numéro de vol ou destination..."
                className="flex-1 bg-[#161616] border border-white/5 p-4 rounded-xl outline-none focus:border-accent/30 transition-all text-sm font-medium"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <motion.button
                onClick={() => { setIsSearching(true); setTimeout(() => { setBuddies(MOCK_BUDDIES); setIsSearching(false); }, 1000); }}
                whileHover={{ scale: 1.02, x: 2 }} whileTap={{ scale: 0.97 }}
                className="btn-shadowset-accent px-6 py-4 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2"
              >
                {isSearching ? <Loader2 size={14} className="animate-spin" /> : <Search size={14} />}
                Chercher
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* Buddies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {displayBuddies.map((buddy, i) => (
            <motion.div
              key={buddy.uid}
              variants={itemAnim}
              whileHover={{ scale: 1.02, x: 2 }} whileTap={{ scale: 0.97 }}
              className="glass-card-hoverable p-6 rounded-[2.5rem] border-border/50 group"
            >
              <div className="flex items-start gap-5">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full bg-surface-brighter border border-border flex items-center justify-center">
                    <span className="font-display text-2xl font-bold text-accent/40">{buddy.name[0]}</span>
                  </div>
                  <div className="absolute -bottom-1 -right-1 px-2 py-0.5 bg-accent/10 border border-accent/20 rounded-full text-[7px] font-black text-accent">
                    {buddy.compatibility}%
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="font-display text-lg font-bold tracking-tight">{buddy.name}, {buddy.age}</h3>
                    <div className="badge badge-accent text-[7px]">
                      <Check size={8} /> {buddy.compatibility}% match
                    </div>
                  </div>
                  <p className="text-[10px] text-text-muted font-medium mb-3">{buddy.bio}</p>
                  <div className="glass p-3 rounded-2xl border-white/5 bg-accent/5">
                    <div className="flex items-center gap-3 text-[10px] text-text-muted">
                      <Plane size={12} className="text-accent" />
                      <span className="font-bold text-text-primary">{buddy.flight.flightNumber}</span>
                      <span className="w-1 h-1 bg-border rounded-full" />
                      <span>{buddy.flight.airline}</span>
                      <span className="w-1 h-1 bg-border rounded-full" />
                      <Clock size={12} className="text-accent" />
                      <span>{buddy.flight.time}</span>
                    </div>
                    <div className="flex items-center gap-2 mt-2 text-[9px] text-text-muted">
                      <MapPin size={10} />
                      <span>{buddy.flight.from}</span>
                      <ArrowRight size={10} className="text-accent" />
                      <span>{buddy.flight.to}</span>
                      <span className="w-1 h-1 bg-border rounded-full" />
                      <Calendar size={10} />
                      <span>{buddy.flight.date}</span>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02, x: 2 }} whileTap={{ scale: 0.97 }}
                    className="btn-shadowset mt-4 w-full py-3 rounded-xl text-[10px] font-black uppercase tracking-[0.2em]"
                  >
                    Envoyer un message
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        </motion.div>
        {/* Add Flight Modal */}
        {showAddFlight && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={() => setShowAddFlight(false)}
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative w-full max-w-md glass p-8 rounded-[3.5rem] border-white/10"
            >
              <div className="flex items-center gap-3 mb-8">
                <Plane size={20} className="text-accent" />
                <h3 className="font-display text-2xl font-bold tracking-tighter">Ajouter mon vol</h3>
              </div>
              <div className="space-y-4 mb-8">
                <div className="group">
                  <label className="text-[9px] font-black uppercase tracking-widest text-text-muted mb-2 block">Numéro de vol</label>
                  <input
                    type="text"
                    placeholder="AF256"
                    className="w-full bg-[#161616] border border-white/5 p-4 rounded-xl outline-none focus:border-accent/30 transition-all text-sm font-medium"
                    value={flightForm.flightNumber}
                    onChange={(e) => setFlightForm({ ...flightForm, flightNumber: e.target.value.toUpperCase() })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="group">
                    <label className="text-[9px] font-black uppercase tracking-widest text-text-muted mb-2 block">De</label>
                    <input
                      type="text"
                      placeholder="Paris"
                      className="w-full bg-[#161616] border border-white/5 p-4 rounded-xl outline-none focus:border-accent/30 transition-all text-sm font-medium"
                      value={flightForm.from}
                      onChange={(e) => setFlightForm({ ...flightForm, from: e.target.value })}
                    />
                  </div>
                  <div className="group">
                    <label className="text-[9px] font-black uppercase tracking-widest text-text-muted mb-2 block">À</label>
                    <input
                      type="text"
                      placeholder="Bali"
                      className="w-full bg-[#161616] border border-white/5 p-4 rounded-xl outline-none focus:border-accent/30 transition-all text-sm font-medium"
                      value={flightForm.to}
                      onChange={(e) => setFlightForm({ ...flightForm, to: e.target.value })}
                    />
                  </div>
                </div>
                <div className="group">
                  <label className="text-[9px] font-black uppercase tracking-widest text-text-muted mb-2 block">Date</label>
                  <input
                    type="date"
                    className="w-full bg-[#161616] border border-white/5 p-4 rounded-xl outline-none focus:border-accent/30 transition-all text-sm font-medium"
                    value={flightForm.date}
                    onChange={(e) => setFlightForm({ ...flightForm, date: e.target.value })}
                  />
                </div>
              </div>
              <motion.button
                onClick={handleAddFlight}
                disabled={!flightForm.flightNumber || !flightForm.date || isSearching}
                whileHover={{ scale: 1.02, x: 2 }} whileTap={{ scale: 0.97 }}
                className="btn-shadowset-accent w-full py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] disabled:opacity-30 flex items-center justify-center gap-2"
              >
                {isSearching ? <Loader2 size={14} className="animate-spin" /> : <Search size={14} />}
                {isSearching ? "Recherche de compagnons..." : "Trouver des compagnons"}
              </motion.button>
            </motion.div>
          </div>
        )}
      </main>
    </div>
  );
}