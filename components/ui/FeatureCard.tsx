"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeUp } from "./FadeUp";

const BRAND_BLUE = "#0C84FD";

export function FeatureCard({ 
  icon, 
  title, 
  desc, 
  delay 
}: { 
  icon: string; 
  title: string; 
  desc: string; 
  delay: number;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <FadeUp delay={delay}>
      <motion.div
        className="relative rounded-2xl p-6 cursor-default overflow-hidden"
        style={{ background: "rgba(12,132,253,0.06)", border: "1px solid rgba(12,132,253,0.15)" }}
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        whileHover={{ scale: 1.03, borderColor: BRAND_BLUE }}
        transition={{ duration: 0.3 }}
      >
        <AnimatePresence>
          {hovered && (
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{ background: `radial-gradient(circle at 50% 0%, rgba(12,132,253,0.12) 0%, transparent 70%)` }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
          )}
        </AnimatePresence>
        <div className="text-4xl mb-4">{icon}</div>
        <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
        <p className="text-sm text-slate-400 leading-relaxed">{desc}</p>
      </motion.div>
    </FadeUp>
  );
}