"use client";

import Sidebar from "@/components/dashboard/Sidebar";
import { useItineraryStore, useUserStore } from "@/store/useAppStore";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Plus, MapPin, Clock, Users, Globe, X } from "lucide-react";

import PlanGate from "@/components/PlanGate";

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
const itemAnim: Variants = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } } };

export default function ItineraryPage() {
  const { events, addEvent, toggleShared } = useItineraryStore();
  const { user } = useUserStore();
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [isAddingEvent, setIsAddingEvent] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    location: "",
    time: "09:00",
    day: 1
  });

  const daysInMonth = 30;
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const getEventsForDay = (day: number) => {
    return events.filter(e => new Date(e.date).getDate() === day);
  };

  const handleCreateEvent = () => {
    if (!formData.title || !formData.location) return;
    
    const event = {
      id: Math.random().toString(36).substr(2, 9),
      title: formData.title,
      location: formData.location,
      date: `2024-06-${String(formData.day).padStart(2, '0')}`,
      time: formData.time,
      type: "Custom",
      isShared: false,
      companions: []
    };
    
    addEvent(event);
    setIsAddingEvent(false);
    setFormData({ title: "", location: "", time: "09:00", day: selectedDay || 1 });
    if (selectedDay) {
      setSelectedDay(selectedDay);
    }
  };

  return (
    <div className="flex min-h-screen bg-background text-text-primary">
      <Sidebar />
      
      <main className="flex-1 ml-[240px] p-10 flex flex-col h-screen overflow-hidden relative">
        {/* Decorative blur blobs */}
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-accent/5 blur-3xl rounded-full pointer-events-none animate-pulse-glow" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/5 blur-3xl rounded-full pointer-events-none" />

        <PlanGate feature="Collaborative Itinerary">
          <motion.div initial="hidden" animate="show" variants={container} className="flex flex-col flex-1">
            <motion.header variants={itemAnim} className="mb-12 flex items-center justify-between relative z-10">
              <div>
                <h1 className="font-display text-4xl font-bold tracking-tighter mb-2">
                  <span className="gradient-text">Itinerary</span>
                </h1>
                <p className="text-text-muted text-sm font-medium">Coordinate your 30-day shared travel view.</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="glass-card px-6 py-3 rounded-full flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-accent" />
                    <span className="badge badge-accent text-[9px]">Solo</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-match-green" />
                    <span className="badge badge-success text-[9px]">Shared</span>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setFormData({ ...formData, day: 1 });
                    setIsAddingEvent(true);
                  }}
                  className="btn-shadowset-accent w-12 h-12 rounded-xl flex items-center justify-center"
                >
                  <Plus size={24} />
                </motion.button>
              </div>
            </motion.header>

            {/* Calendar Grid */}
            <motion.div variants={itemAnim} className="flex-1 overflow-y-auto pr-4 scrollbar-hide relative z-10">
              <div className="grid grid-cols-7 gap-4 auto-rows-[120px]">
                {days.map((day) => {
                  const dayEvents = getEventsForDay(day);
                  const hasShared = dayEvents.some(e => e.isShared);
                  const hasSolo = dayEvents.some(e => !e.isShared);

                  return (
                    <motion.button
                      key={day}
                      whileHover={{ y: -4, scale: 1.01 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setSelectedDay(day)}
                      className={`glass-card glass-card-hoverable p-5 rounded-[2rem] text-left flex flex-col justify-between group transition-all relative overflow-hidden ${
                        selectedDay === day ? "border-accent/50 bg-accent/5" : ""
                      }`}
                    >
                      <div className="flex items-center justify-between relative z-10">
                        <span className={`text-xs font-bold ${selectedDay === day ? "text-accent" : "text-text-muted group-hover:text-text-primary"}`}>
                          {day}
                        </span>
                        <div className="flex gap-1">
                          {hasSolo && <div className="w-1.5 h-1.5 rounded-full bg-accent" />}
                          {hasShared && <div className="w-1.5 h-1.5 rounded-full bg-match-green" />}
                        </div>
                      </div>
                      {dayEvents.length > 0 && (
                        <div className="relative z-10">
                          <div className="text-[8px] font-black uppercase tracking-widest text-accent/80 truncate mb-1">
                            {dayEvents[0].title}
                          </div>
                          {dayEvents.length > 1 && (
                            <div className="text-[8px] font-bold text-text-muted">
                              +{dayEvents.length - 1} more
                            </div>
                          )}
                        </div>
                      )}
                      {selectedDay === day && (
                        <motion.div layoutId="activeDay" className="absolute inset-0 border border-accent rounded-[2rem]" />
                      )}
                      <div className="absolute bottom-0 right-0 w-20 h-20 bg-accent/5 blur-3xl rounded-full translate-x-1/3 translate-y-1/3 group-hover:bg-accent/10 transition-colors" />
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        </PlanGate>


        {/* Side Panel for Selected Day */}
        <AnimatePresence>
          {selectedDay !== null && (
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-[450px] bg-surface border-l border-border z-[60] p-10 flex flex-col"
            >
              <header className="flex items-center justify-between mb-12">
                <div>
                  <h2 className="font-display text-3xl font-bold tracking-tighter mb-1">
                    <span className="gradient-text">June {selectedDay}</span>
                  </h2>
                  <p className="text-text-muted text-xs font-bold uppercase tracking-widest">Planned Activities</p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSelectedDay(null)}
                  className="w-10 h-10 rounded-full hover:bg-white/5 flex items-center justify-center transition-colors"
                >
                  <X size={20} />
                </motion.button>
              </header>

              <div className="flex-1 overflow-y-auto space-y-6">
                {getEventsForDay(selectedDay).length > 0 ? (
                  getEventsForDay(selectedDay).map((event) => (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="glass-card p-8 rounded-[2.5rem] space-y-6"
                    >
                      <div className="flex items-start justify-between">
                        <span className={`badge ${event.isShared ? 'badge-success' : 'badge-accent'}`}>
                          {event.isShared ? "Shared Plan" : "Personal Plan"}
                        </span>
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.97 }}
                          onClick={() => toggleShared(event.id)}
                          className="text-[10px] font-bold text-text-muted hover:text-accent underline transition-colors"
                        >
                          {event.isShared ? "Make Private" : "Share with Match"}
                        </motion.button>
                      </div>

                      <h3 className="font-display text-2xl font-bold text-text-primary">{event.title}</h3>

                      <div className="space-y-3">
                        <div className="flex items-center gap-3 text-text-muted text-sm">
                          <MapPin size={16} className="text-accent/60" />
                          <span className="font-medium">{event.location}</span>
                        </div>
                        <div className="flex items-center gap-3 text-text-muted text-sm">
                          <Clock size={16} className="text-accent/60" />
                          <span className="font-medium">{event.time}</span>
                        </div>
                      </div>

                      {event.isShared && event.companions.length > 0 && (
                        <div className="pt-6 border-t border-border">
                          <p className="section-label mb-4">With Companion</p>
                          <div className="flex items-center gap-3">
                            <img src={event.companions[0].avatar} className="w-8 h-8 rounded-full" />
                            <span className="text-sm font-bold">{event.companions[0].name}</span>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center h-full text-center opacity-40">
                    <Globe size={48} className="mb-4 text-accent" />
                    <p className="text-sm font-medium">No plans for this day yet.</p>
                  </div>
                )}
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  setFormData({ ...formData, day: selectedDay || 1 });
                  setIsAddingEvent(true);
                }}
                className="btn-shadowset-accent w-full py-5 text-sm mt-10"
              >
                Add Activity
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Add Event Modal Simulation */}
        <AnimatePresence>
          {isAddingEvent && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsAddingEvent(false)}
                className="absolute inset-0 bg-background/80 backdrop-blur-xl"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative w-full max-w-lg glass-card p-12 rounded-[3.5rem] shadow-2xl"
              >
                <h2 className="font-display text-3xl font-bold mb-8 tracking-tighter">
                  <span className="gradient-text">New Activity</span>
                </h2>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="section-label mb-2 px-4">Activity Name</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Hiking Batur Volcano" 
                      className="input w-full" 
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="section-label mb-2 px-4">Location</label>
                      <input 
                      type="text" 
                      placeholder="Bali, ID" 
                      className="input w-full" 
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    />
                    </div>
                    <div className="space-y-2">
                      <label className="section-label mb-2 px-4">Time</label>
                      <input 
                        type="time" 
                        className="input w-full" 
                        value={formData.time}
                        onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="section-label mb-2 px-4">Day (June {formData.day})</label>
                    <input 
                      type="number" 
                      min={1} 
                      max={30} 
                      value={formData.day}
                      onChange={(e) => setFormData({ ...formData, day: parseInt(e.target.value) || 1 })}
                      className="input w-full" 
                    />
                  </div>
                </div>
                <div className="flex gap-4 mt-12">
                  <button onClick={() => setIsAddingEvent(false)} className="flex-1 py-5 text-sm font-bold text-text-muted hover:text-text-primary transition-all">Cancel</button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleCreateEvent}
                    className="btn-shadowset-accent flex-1 py-5 text-sm font-black uppercase tracking-widest"
                  >
                    Create Event
                  </motion.button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
