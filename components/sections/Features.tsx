"use client";

import { FadeUp } from "../ui/FadeUp";
import { FeatureCard } from "../ui/FeatureCard";

const BRAND_BLUE = "#0C84FD";
const BRAND_YELLOW = "#FED403";

const features = [
  { icon: "🎮", title: "Game-Driven Tasks", desc: "Turn every market research task into an engaging, game-like experience that keeps users coming back." },
  { icon: "🏆", title: "Live Leaderboard", desc: "Compete with other users in real time and climb the ranks to earn exclusive rewards." },
  { icon: "💡", title: "Real Insights", desc: "Businesses get authentic, behavioral consumer data collected through genuine engagement — not forced surveys." },
  { icon: "💰", title: "Real Rewards", desc: "Users earn meaningful incentives for every completed task, making participation genuinely worthwhile." },
  { icon: "📊", title: "Actionable Analytics", desc: "Brands receive clean, real-time dashboards with insights they can act on immediately." },
  { icon: "🌍", title: "Global Scale", desc: "Built to expand across markets, cultures, and industries with community trust at its core." },
];

export function Features() {
  return (
    <section className="py-24 px-6 md:px-16" id="features">
      <div className="mx-auto">
        <FadeUp className="text-center mb-16">
          <span className="text-xs font-bold tracking-[0.2em] uppercase" style={{ color: BRAND_BLUE }}>Platform Features</span>
          <h2 className="font-display text-4xl md:text-5xl font-black mt-4">
            Built to <span style={{ color: BRAND_YELLOW }}>Engage.</span><br />
            Built to <span style={{ color: BRAND_BLUE }}>Deliver.</span>
          </h2>
        </FadeUp>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => <FeatureCard key={f.title} {...f} delay={i * 0.08} />)}
        </div>
      </div>
    </section>
  );
}