"use client";

import { motion } from "framer-motion";
import { FadeUp } from "../ui/FadeUp";

const BRAND_BLUE = "#0C84FD";
const BRAND_YELLOW = "#FED403";

export function About() {
  return (
    <>
      <div className="px-6 md:px-16 mx-auto">
        <motion.div className="h-px w-full" style={{ background: `linear-gradient(90deg, transparent, ${BRAND_BLUE}40, transparent)` }} />
      </div>

      <section className="py-24 px-6 md:px-16">
        <div className="mx-auto grid md:grid-cols-2 gap-16 items-center">
          <FadeUp>
            <span className="text-xs font-bold tracking-[0.2em] uppercase" style={{ color: BRAND_BLUE }}>About Taskrill</span>
            <h2 className="font-display text-4xl md:text-5xl font-black mt-4 mb-6 leading-tight">
              Where Gaming Meets<br />
              <span style={{ color: BRAND_YELLOW }}>Real Intelligence</span>
            </h2>
            <p className="text-slate-400 leading-relaxed mb-6">
              Taskrill is a mobile platform that transforms traditional market research into an engaging, game-driven experience. It connects businesses seeking real consumer insights with users who complete interactive tasks, earn rewards, and compete on a dynamic leaderboard.
            </p>
            <p className="text-slate-400 leading-relaxed">
              By combining elements of gaming, behavioral data, and real-world engagement, Taskrill delivers both value and entertainment in a single ecosystem.
            </p>
          </FadeUp>

          <FadeUp delay={0.2}>
            <div className="relative rounded-3xl p-8 overflow-hidden" style={{ background: "rgba(12,132,253,0.06)", border: "1px solid rgba(12,132,253,0.2)" }}>
              <motion.div
                className="absolute top-0 right-0 w-48 h-48 rounded-full"
                style={{ background: `radial-gradient(circle, rgba(254,212,3,0.15) 0%, transparent 70%)`, filter: "blur(30px)" }}
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 5, repeat: Infinity }}
              />
              {[
                { label: "Businesses", icon: "🏢", color: BRAND_BLUE },
                { label: "Task Engine", icon: "⚙️", color: "#555" },
                { label: "Users", icon: "👥", color: BRAND_YELLOW },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  className="flex items-center gap-4 mb-5 last:mb-0"
                  initial={{ x: -30, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.15, duration: 0.6 }}
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0" style={{ background: `${item.color}22`, border: `1px solid ${item.color}44` }}>
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-white font-semibold">{item.label}</div>
                    <div className="text-slate-500 text-sm">Connected through Taskrill</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}