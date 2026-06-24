"use client";

import { motion, type Variants } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.25,
        delayChildren: 0.4,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] },
    },
  };

  const floatVariants: Variants = {
    float: {
      y: [0, -15, 0],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  const floatVariants2: Variants = {
    float: {
      y: [0, 15, 0],
      transition: {
        duration: 7,
        repeat: Infinity,
        ease: "easeInOut",
        delay: 0.5,
      },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-20">
      {/* Floating Decorative Elements */}
      <motion.div
        variants={floatVariants}
        animate="float"
        className="absolute top-20 left-10 w-32 h-32 rounded-full bg-accent/10 blur-xl"
      />
      <motion.div
        variants={floatVariants2}
        animate="float"
        className="absolute bottom-32 right-16 w-40 h-40 rounded-full bg-accent-dim/10 blur-xl"
      />
      <motion.div
        variants={floatVariants}
        animate="float"
        className="absolute top-1/2 right-1/4 w-20 h-20 rounded-full bg-accent/5 blur-lg"
        style={{ animationDelay: "1s" }}
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-4xl mx-auto px-8 text-center"
      >
        <motion.div
          variants={itemVariants}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 backdrop-blur-sm border border-border mb-8"
        >
          <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <span className="text-sm font-medium text-text-muted">
            Nouvelle façon de voyager
          </span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="font-display font-bold text-text-primary mb-8 leading-tight"
        >
          Trouvez votre <span className="text-accent">compagnon de voyage</span> idéal
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-text-muted text-xl mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          Des rencontres authentiques, des aventures inoubliables et des connexions qui durent.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-16"
        >
          <Link href="/auth">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="btn-ghost btn-accent px-14 py-5 text-base"
            >
              Commencer l'aventure
            </motion.button>
          </Link>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="btn-ghost px-14 py-5 text-base"
          >
            En savoir plus
          </motion.button>
        </motion.div>


      </motion.div>
    </section>
  );
}
