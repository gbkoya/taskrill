"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { About } from "@/components/sections/About";
import { Features } from "@/components/sections/Features";
import { MissionVision } from "@/components/sections/MissionVision";
import { Goals } from "@/components/sections/Goals";
import { CTA } from "@/components/sections/CTA";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#050A14] text-white overflow-x-hidden font-sans" style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=Syne:wght@700;800&display=swap');
        .font-display { font-family: 'Syne', sans-serif; }
        .glow-text { text-shadow: 0 0 40px rgba(12,132,253,0.5); }
        .yellow-glow { box-shadow: 0 0 30px rgba(254,212,3,0.4); }
        .blue-glow { box-shadow: 0 0 40px rgba(12,132,253,0.35); }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #050A14; }
        ::-webkit-scrollbar-thumb { background: #0C84FD; border-radius: 4px; }
      `}</style>

      <Navbar onMenuClick={() => setMenuOpen(!menuOpen)} />
      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />

      <Hero />
      <Stats />
      <About />
      <Features />
      <MissionVision />
      <Goals />
      <CTA />
      <Footer />
    </div>
  );
}