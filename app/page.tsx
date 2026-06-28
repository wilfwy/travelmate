"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Pricing from "@/components/Pricing";
import Trust from "@/components/Trust";
import BentoGrid from "@/components/BentoGrid";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-background">
      <div className="mesh-bg" />
      <div className="fixed top-[-20%] left-[-10%] w-[60%] h-[60%] bg-accent/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-accent-dim/8 blur-[120px] rounded-full pointer-events-none" />
      <div className="fixed top-[40%] right-[-5%] w-[30%] h-[30%] bg-accent/5 blur-[100px] rounded-full pointer-events-none" />
      <Navbar />
      <main>
        <Hero />
        <BentoGrid />
        <Trust />
        <Pricing />
      </main>
      <Footer />
    </div>
  );
}
