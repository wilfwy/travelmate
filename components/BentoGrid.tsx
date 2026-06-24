"use client";

import { motion } from "framer-motion";
import { ShieldCheck, MessageSquare, Calendar, Target, Globe, Zap } from "lucide-react";

export default function BentoGrid() {
  const cells = [
    {
      title: "AI Match Preview",
      desc: "Deep neural matching based on 50+ compatibility traits.",
      className: "md:col-span-8 md:row-span-2",
      content: (
        <div className="mt-8 flex flex-col items-center justify-center">
          <div className="relative h-40 w-full flex items-center justify-center">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="absolute w-24 h-24 rounded-full border-2 border-accent/20 bg-surface flex items-center justify-center overflow-hidden"
                style={{ left: `${25 + i * 15}%`, zIndex: 10 - i }}
              >
                <div className="w-full h-full bg-gradient-to-br from-accent/10 to-transparent" />
              </div>
            ))}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              className="absolute top-0 right-1/4 bg-match-green text-background text-[10px] font-black px-3 py-1 rounded-full shadow-lg"
            >
              98% COMPATIBLE
            </motion.div>
          </div>
        </div>
      ),
    },
    {
      title: "Active Matches",
      desc: "Live travelers matching your current vibe.",
      className: "md:col-span-4 md:row-span-2",
      content: (
        <div className="mt-6 h-full w-full flex items-center justify-center opacity-40">
          <Globe size={120} strokeWidth={0.5} className="text-accent" />
          <div className="absolute w-2 h-2 bg-accent rounded-full animate-ping" />
        </div>
      ),
    },
    {
      title: "Encrypted Chat",
      desc: "End-to-end security for peace of mind.",
      icon: MessageSquare,
      className: "md:col-span-4 md:row-span-1",
    },
    {
      title: "Shared View",
      desc: "30-day collaborative calendar.",
      icon: Calendar,
      className: "md:col-span-4 md:row-span-1",
    },
    {
      title: "Verified Network",
      desc: "Biometric identity verification.",
      icon: ShieldCheck,
      className: "md:col-span-4 md:row-span-1",
    },
    {
      title: "Trait Radar",
      desc: "Visualizing travel style alignment.",
      icon: Target,
      className: "md:col-span-12 md:row-span-1",
    },
  ];

  return (
    <section id="features" className="py-32 max-w-7xl mx-auto px-6">
      <div className="mb-20">
        <h2 className="font-display font-bold text-text-primary tracking-tighter mb-4">
          Everything you need
        </h2>
        <p className="text-text-muted max-w-md">
          A comprehensive toolkit designed for seamless human connection.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[180px]">
        {cells.map((cell, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className={`glass-card rounded-[2rem] p-8 overflow-hidden flex flex-col relative group ${cell.className}`}
          >
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                {cell.icon && <cell.icon className="text-accent" size={20} />}
                <h3 className="font-display text-xl text-text-primary">{cell.title}</h3>
              </div>
              <p className="text-sm text-text-muted leading-relaxed max-w-[200px]">
                {cell.desc}
              </p>
            </div>
            {cell.content}
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
