"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Features } from "@/components/sections/Features";
import { MissionVision } from "@/components/sections/MissionVision";
import { Goals } from "@/components/sections/Goals";
import { CTA } from "@/components/sections/CTA";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen overflow-x-hidden font-sans bg-[var(--background)] text-[var(--foreground)]">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=Syne:wght@700;800&display=swap');
        
        .font-display { font-family: 'Syne', sans-serif; }
        
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: var(--card-bg); }
        ::-webkit-scrollbar-thumb { background: #0C84FD; border-radius: 4px; }
      `}</style>

      <Navbar onMenuClick={() => setMenuOpen(!menuOpen)} />
      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />

      <Hero />
      <About />
      <Features />
      <MissionVision />
      <CTA />
      <Footer />
    </div>
  );
}