"use client";

import { motion } from "framer-motion";
import { Shield, Lock, Star } from "lucide-react";

export default function Trust() {
  const items = [
    {
      icon: Shield,
      title: "Biometric ID",
      desc: "Every profile is verified via government-grade biometric scanning.",
    },
    {
      icon: Lock,
      title: "Encrypted Chat",
      desc: "Your conversations are private, secure, and end-to-end encrypted.",
    },
    {
      icon: Star,
      title: "Community Rating",
      desc: "Peer-reviewed network ensures quality and safety for all members.",
    },
  ];

  return (
    <section id="trust" className="py-32 bg-surface/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="font-display font-bold text-text-primary tracking-tighter mb-4">
            Verified Network
          </h2>
          <p className="text-text-muted">Safety is not a feature, it's our foundation.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center text-center"
            >
              <div className="w-12 h-12 rounded-2xl bg-accent/5 flex items-center justify-center text-accent mb-8">
                <item.icon size={24} />
              </div>
              <h3 className="font-display text-2xl text-text-primary mb-4">{item.title}</h3>
              <p className="text-sm text-text-muted max-w-[250px] leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
