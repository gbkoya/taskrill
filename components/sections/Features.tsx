// components/sections/Features.tsx
"use client";

import { motion } from "framer-motion";
import { FadeUp } from "../ui/FadeUp";
import {
  HiOutlineCommandLine,
  HiOutlineTrophy,
  HiOutlineLightBulb,
  HiOutlineBanknotes,
  HiOutlineChartBar,
  HiOutlineGlobeAlt,
} from "react-icons/hi2";
import Image from "next/image";

const BRAND_BLUE = "#0C84FD";
const BRAND_YELLOW = "#FED403";

const features = [
  {
    icon: HiOutlineCommandLine,
    title: "Game-Driven Tasks",
    desc: "Turn every market research task into an engaging, game-like experience that keeps users coming back.",
    accent: BRAND_BLUE,
  },
  {
    icon: HiOutlineTrophy,
    title: "Live Leaderboard",
    desc: "Compete with other users in real time and climb the ranks to earn exclusive rewards.",
    accent: BRAND_YELLOW,
  },
  {
    icon: HiOutlineLightBulb,
    title: "Real Insights",
    desc: "Businesses get authentic, behavioral consumer data collected through genuine engagement — not forced surveys.",
    accent: BRAND_BLUE,
  },
  {
    icon: HiOutlineBanknotes,
    title: "Real Rewards",
    desc: "Users earn meaningful incentives for every completed task, making participation genuinely worthwhile.",
    accent: BRAND_YELLOW,
  },
  {
    icon: HiOutlineChartBar,
    title: "Actionable Analytics",
    desc: "Brands receive clean, real-time dashboards with insights they can act on immediately.",
    accent: BRAND_BLUE,
  },
  {
    icon: HiOutlineGlobeAlt,
    title: "Global Scale",
    desc: "Built to expand across markets, cultures, and industries with community trust at its core.",
    accent: BRAND_YELLOW,
  },
];

export function Features() {
  return (
    <section
      className="py-24 px-6 md:px-16 bg-gray-50 dark:bg-[#050A14] transition-colors duration-300"
      id="features"
    >
      <div className="mx-auto">
        <div className="text-center mb-16">
          <FadeUp>
            <span
              className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase mb-4"
              style={{ color: BRAND_BLUE }}
            >
              <span className="w-4 h-px inline-block" style={{ background: BRAND_BLUE }} />
              Platform Features
              <span className="w-4 h-px inline-block" style={{ background: BRAND_BLUE }} />
            </span>
          </FadeUp>

          {/* Heading with responsive image placement */}
          <FadeUp>
            <div className="relative inline-flex items-center">
              <h2 className="font-display text-4xl md:text-5xl font-black mt-2 text-gray-950 dark:text-white transition-colors duration-300">
                <span style={{ color: BRAND_BLUE }}>Built to</span>{" "}
                <span
                  style={{
                    background: "linear-gradient(135deg, #052647 0%, #9136E9 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    color: "transparent"
                  }}
                >
                  Engage.
                </span>
                <br />
                <span style={{ color: BRAND_BLUE }}>Built to</span>{" "}
                <span
                  style={{
                    background: "linear-gradient(135deg, #052647 0%, #9136E9 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    color: "transparent"
                  }}
                >
                  Deliver.
                </span>
              </h2>

              {/* Desktop: image to the right */}
              <motion.div
                className="hidden md:block ml-4 lg:ml-6 pointer-events-none"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.7 }}
                animate={{ y: [0, -10, 0] }}
              >
                <Image
                  src="/images/run.png"
                  alt="Run"
                  width={100}
                  height={100}
                  className="w-24 h-24 lg:w-28 lg:h-28 opacity-80"
                />
              </motion.div>
            </div>

            {/* Mobile: image below the text */}
            <motion.div
              className="md:hidden flex justify-center mt-6 pointer-events-none"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.7 }}
              animate={{ y: [0, -8, 0] }}
            >
              <Image
                src="/images/run.png"
                alt="Run"
                width={80}
                height={80}
                className="w-16 h-16 opacity-80"
              />
            </motion.div>
          </FadeUp>

          <FadeUp>
            <p className="mt-4 text-gray-500 dark:text-slate-400 max-w-xl mx-auto text-base leading-relaxed transition-colors duration-300">
              Everything you need to run smarter research and earn more — wrapped in an experience people actually enjoy.
            </p>
          </FadeUp>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                className="group relative rounded-2xl p-6 bg-white dark:bg-white/[0.03] border border-gray-100 dark:border-white/8 overflow-hidden transition-colors duration-300 hover:border-gray-200 dark:hover:border-white/15 cursor-default"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
              >
                {/* Corner glow on hover */}
                <div
                  className="absolute -top-8 -right-8 w-24 h-24 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: `${f.accent}30` }}
                />

                {/* Icon */}
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 mx-auto transition-transform duration-300 group-hover:scale-110"
                  style={{
                    background: `${f.accent}15`,
                    border: `1px solid ${f.accent}30`,
                  }}
                >
                  <Icon className="w-5 h-5" style={{ color: f.accent }} />
                </div>

                {/* Text */}
                <h3 className="font-display text-center text-lg font-black text-gray-900 dark:text-white mb-2 transition-colors duration-300">
                  {f.title}
                </h3>

                {/* Bottom accent line */}
                <div
                  className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-500 rounded-b-2xl"
                  style={{ background: `linear-gradient(90deg, ${f.accent}, transparent)` }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}