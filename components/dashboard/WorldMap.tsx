"use client";

import { motion, useSpring, useTransform, animate } from "framer-motion";
import { useEffect, useState } from "react";

export default function WorldMap() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const controls = animate(0, 1248, {
      duration: 2,
      onUpdate: (value) => setCount(Math.floor(value)),
    });
    return () => controls.stop();
  }, []);

  const activeLocations = [
    { city: "Bali", count: 142, top: "65%", left: "80%" },
    { city: "Kyoto", count: 89, top: "35%", left: "85%" },
    { city: "Zermatt", count: 64, top: "28%", left: "48%" },
    { city: "Lisbon", count: 112, top: "35%", left: "42%" },
    { city: "Medellín", count: 56, top: "60%", left: "25%" },
    { city: "Cape Town", count: 43, top: "75%", left: "55%" },
  ];

  return (
    <div className="relative aspect-[2/1] overflow-hidden">
      {/* Simplified World SVG */}
      <div className="absolute inset-0 opacity-10 flex items-center justify-center">
        <svg viewBox="0 0 1000 500" className="w-full h-full fill-text-muted">
          <path d="M250,150 Q280,100 350,120 T450,150 M600,200 Q650,150 750,180 T850,220 M150,350 Q200,300 300,320 T400,350 M700,400 Q750,350 850,380 T950,420" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
          {/* Mock continents */}
          <path d="M150,150 L200,100 L300,120 L350,200 L250,250 Z" opacity="0.2" />
          <path d="M500,100 L650,80 L750,150 L700,300 L550,250 Z" opacity="0.2" />
          <path d="M200,300 L350,280 L400,450 L250,420 Z" opacity="0.2" />
          <path d="M600,350 L750,320 L800,450 L650,420 Z" opacity="0.2" />
        </svg>
      </div>

      <div className="relative h-full w-full">
        {activeLocations.map((loc, i) => (
          <motion.div
            key={loc.city}
            className="absolute group"
            style={{ top: loc.top, left: loc.left }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: i * 0.1 }}
          >
            {/* Pulsing Dot */}
            <div className="relative">
              <div className="absolute inset-0 bg-accent rounded-full animate-ping opacity-75" />
              <div className="relative w-3 h-3 bg-accent rounded-full shadow-[0_0_15px_rgba(59,130,246,0.6)]" />
            </div>

            {/* Tooltip */}
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0 pointer-events-none">
              <div className="glass px-4 py-2 rounded-2xl whitespace-nowrap border-white/5 shadow-2xl">
                <div className="text-[10px] font-black uppercase tracking-widest text-accent mb-0.5">{loc.city}</div>
                <div className="text-xs font-bold text-text-primary">{loc.count} Active Matches</div>
              </div>
            </div>
          </motion.div>
        ))}

        {/* Counter */}
        <div className="absolute bottom-0 left-0">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col"
          >
            <span className="text-4xl font-display font-bold text-text-primary tracking-tighter">
              {count.toLocaleString()}
            </span>
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-accent">Active Worldwide</span>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
