// components/sections/About.tsx
"use client";

import { motion } from "framer-motion";
import { FadeUp } from "../ui/FadeUp";
import { HiBuildingOffice2, HiCog8Tooth, HiUserGroup } from "react-icons/hi2";

const BRAND_BLUE = "#0C84FD";
const BRAND_YELLOW = "#FED403";

const ECOSYSTEM = [
  {
    label: "Businesses",
    description: "Post tasks and collect real consumer insights",
    icon: HiBuildingOffice2,
    color: BRAND_BLUE,
  },
  {
    label: "Task Engine",
    description: "Matches tasks to the right users intelligently",
    icon: HiCog8Tooth,
    color: "#8B5CF6",
  },
  {
    label: "Users",
    description: "Complete tasks, earn rewards, climb leaderboards",
    icon: HiUserGroup,
    color: BRAND_YELLOW,
  },
];

const STATS = [
  { value: "50k", label: "Waitlist signups" },
  { value: "48hrs", label: "Avg. insight delivery" },
  { value: "94%", label: "Task completion rate" },
];

export function About() {
  return (
    <section id="about">
      {/* Divider */}
      <div className="px-6 md:px-16 mx-auto">
        <motion.div
          className="h-px w-full"
          style={{ background: `linear-gradient(90deg, transparent, ${BRAND_BLUE}40, transparent)` }}
        />
      </div>

      <section className="py-24 px-6 md:px-16 bg-white dark:bg-[#050A14] transition-colors duration-300">
        <div className="mx-auto">

          {/* ── Top: Two columns (text + ecosystem card) ── */}
          <div className="grid md:grid-cols-2 gap-16 items-center">

            {/* Left: text */}
            <FadeUp>
              <span
                className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase mb-5"
              >

                About Taskrill
              </span>

              <h2 className="font-display text-4xl md:text-5xl font-black mt-2 mb-6 leading-tight text-gray-950 dark:text-white transition-colors duration-300">
                Where<br />
                <span
                  style={{
                    background: "linear-gradient(135deg, #052647 0%, #9136E9 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    color: "transparent"
                  }}
                >
                  Gaming
                </span>
                {' '}Meets Real<br />
                Intelligence
              </h2>

              <p className="text-gray-500 dark:text-slate-400 leading-relaxed mb-5 transition-colors duration-300">
                Taskrill is a mobile platform that transforms traditional market research into an engaging, game-driven experience. It connects businesses seeking real consumer insights with users who complete interactive tasks, earn rewards, and compete on a dynamic leaderboard.
              </p>
              <p className="text-gray-500 dark:text-slate-400 leading-relaxed mb-8 transition-colors duration-300">
                By combining elements of gaming, behavioral data, and real-world engagement, Taskrill delivers both value and entertainment in a single ecosystem.
              </p>

              {/* Learn how it works button */}
              <motion.button
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold text-white transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                style={{ background: BRAND_BLUE }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.5 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Learn how it works
                <span className="text-lg">🚀</span>
              </motion.button>
            </FadeUp>

            {/* Right: ecosystem card */}
            <FadeUp delay={0.2}>
              <div className="relative rounded-3xl p-8 overflow-hidden bg-gray-50 dark:bg-white/[0.03] border border-gray-100 dark:border-white/8 transition-colors duration-300">

                {/* Yellow glow */}
                <motion.div
                  className="absolute top-0 right-0 w-56 h-56 rounded-full pointer-events-none"
                  style={{
                    background: `radial-gradient(circle, rgba(254,212,3,0.12) 0%, transparent 70%)`,
                    filter: "blur(35px)",
                  }}
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 5, repeat: Infinity }}
                />
                {/* Blue glow */}
                <motion.div
                  className="absolute bottom-0 left-0 w-48 h-48 rounded-full pointer-events-none"
                  style={{
                    background: `radial-gradient(circle, rgba(12,132,253,0.1) 0%, transparent 70%)`,
                    filter: "blur(35px)",
                  }}
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 7, repeat: Infinity, delay: 1 }}
                />

                {/* Header */}
                <p className="text-xs font-bold tracking-[0.15em] uppercase text-gray-400 dark:text-slate-500 mb-6 transition-colors duration-300">
                  The Ecosystem
                </p>

                {/* Items */}
                <div className="relative space-y-3">
                  {ECOSYSTEM.map((item, i) => {
                    const Icon = item.icon;
                    return (
                      <motion.div
                        key={item.label}
                        className="relative flex items-center gap-4 rounded-2xl p-4 bg-white dark:bg-white/5 border border-gray-100 dark:border-white/8 transition-colors duration-300 group"
                        initial={{ x: -30, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + i * 0.15, duration: 0.6 }}
                        whileHover={{ x: 4 }}
                      >
                        {/* Icon badge */}
                        <div
                          className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
                          style={{
                            background: `${item.color}18`,
                            border: `1px solid ${item.color}30`,
                          }}
                        >
                          <Icon
                            className="w-5 h-5"
                            style={{ color: item.color }}
                          />
                        </div>

                        {/* Text */}
                        <div className="flex-1 min-w-0">
                          <div className="text-gray-900 dark:text-white font-semibold text-sm transition-colors duration-300">
                            {item.label}
                          </div>
                          <div className="text-gray-400 dark:text-slate-500 text-xs mt-0.5 transition-colors duration-300">
                            {item.description}
                          </div>
                        </div>

                        {/* Right dot */}
                        <div
                          className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                          style={{ background: item.color }}
                        />

                        {/* Connector line between cards */}
                        {i < ECOSYSTEM.length - 1 && (
                          <div
                            className="absolute -bottom-3 left-[1.875rem] w-px h-3"
                            style={{ background: `linear-gradient(to bottom, ${item.color}40, transparent)` }}
                          />
                        )}
                      </motion.div>
                    );
                  })}
                </div>

                {/* Bottom tag */}
                <div className="mt-6 flex items-center justify-center gap-2">
                  <div className="h-px flex-1 bg-gray-100 dark:bg-white/8 transition-colors duration-300" />
                  <span className="text-xs text-gray-400 dark:text-slate-600 font-medium px-2 transition-colors duration-300">
                    All connected through Taskrill
                  </span>
                  <div className="h-px flex-1 bg-gray-100 dark:bg-white/8 transition-colors duration-300" />
                </div>
              </div>
            </FadeUp>
          </div>

          {/* ── Bottom: Stats row - separate section centered under both columns ── */}
          <motion.div
            className="mt-20 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <div className="grid grid-cols-3 gap-8 border-t border-gray-100 dark:border-white/8 pt-10 transition-colors duration-300">
              {STATS.map((s, i) => (
                <motion.div
                  key={s.label}
                  className="text-center"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
                >
                  <div
                    className="text-3xl md:text-4xl font-black font-display"
                    style={{ color: BRAND_BLUE }}
                  >
                    {s.value}
                  </div>
                  <div className="text-sm text-gray-400 dark:text-slate-500 mt-1 transition-colors duration-300">
                    {s.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </section>
    </section>
  );
}