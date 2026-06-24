"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="py-16 border-t border-border/30 bg-background">
      <div className="max-w-6xl mx-auto px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-center gap-8"
        >
          <div className="font-display text-2xl font-bold text-text-primary">
            TravelMate
          </div>
          <div className="flex gap-8 text-sm">
            {["Confidentialité", "Conditions", "Contact"].map((link, i) => (
              <motion.a
                key={i}
                href="#"
                whileHover={{ color: "#3B82F6" }}
                className="text-text-muted transition-colors"
              >
                {link}
              </motion.a>
            ))}
          </div>
          <p className="text-sm text-text-muted">
            © 2024 TravelMate Inc. Tous droits réservés.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
