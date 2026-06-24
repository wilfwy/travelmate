"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-background">
      <div className="mesh-bg" />
      <Navbar />
      <main>
        <Hero />
      </main>
      <Footer />
    </div>
  );
}
