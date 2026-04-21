"use client";

import { motion } from "framer-motion";
import { FadeUp } from "../ui/FadeUp";

export function MissionVision() {
    return (
        <section className="py-24 px-6 md:px-16" id="mission">
            <div className="mx-auto grid md:grid-cols-2 gap-8">
                {/* Mission Card */}
                <FadeUp delay={0.15}>
                    <div className="rounded-3xl p-8 h-full relative overflow-hidden bg-gradient-to-br from-brand-blue/10 to-[#050A14]/50 border border-brand-blue/20">
                        <motion.div
                            className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-brand-blue/10 blur-[20px]"
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 6, repeat: Infinity, delay: 0 }}
                        />
                        <div className="text-5xl mb-4">🚀</div>
                        <span className="text-xs font-bold tracking-[0.15em] uppercase text-brand-blue">Our Mission</span>
                        <h3 className="font-display text-2xl font-black mt-2 mb-4 text-white">Revolutionize Research</h3>
                        <p className="text-slate-400 leading-relaxed">
                            To make market research more engaging, accessible, and rewarding — empowering businesses with authentic insights while creating meaningful earning opportunities for users.
                        </p>
                    </div>
                </FadeUp>

                {/* Vision Card */}
                <FadeUp delay={0.3}>
                    <div className="rounded-3xl p-8 h-full relative overflow-hidden bg-gradient-to-br from-brand-yellow/10 to-[#050A14]/50 border border-brand-yellow/20">
                        <motion.div
                            className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-brand-yellow/10 blur-[20px]"
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 6, repeat: Infinity, delay: 1 }}
                        />
                        <div className="text-5xl mb-4">🌐</div>
                        <span className="text-xs font-bold tracking-[0.15em] uppercase text-brand-yellow">Our Vision</span>
                        <h3 className="font-display text-2xl font-black mt-2 mb-4 text-white">Lead the Intersection</h3>
                        <p className="text-slate-400 leading-relaxed">
                            To become the leading global platform where gaming meets data intelligence, driven by behavioral insights and designed to deliver impactful engagement experiences.
                        </p>
                    </div>
                </FadeUp>
            </div>
        </section>
    );
}