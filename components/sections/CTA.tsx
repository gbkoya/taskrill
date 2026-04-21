"use client";

import { motion } from "framer-motion";
import { MagneticButton } from "../ui/MagneticButton";
import { FadeUp } from "../ui/FadeUp";

const BRAND_BLUE = "#0C84FD";
const BRAND_YELLOW = "#FED403";

export function CTA() {
    return (
        <section className="py-32 px-6 md:px-16 relative overflow-hidden">
            <motion.div
                className="absolute inset-0"
                style={{ background: `radial-gradient(ellipse at center, rgba(12,132,253,0.15) 0%, transparent 70%)` }}
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 8, repeat: Infinity }}
            />
            <div className="relative max-w-3xl mx-auto text-center">
                <FadeUp>
                    <h2 className="font-display text-5xl md:text-6xl font-black mb-6 glow-text">
                        Ready to Play<br />
                        <span style={{ color: BRAND_YELLOW }}>& Earn?</span>
                    </h2>
                    <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto">
                        Join thousands of users already completing tasks, earning rewards, and helping brands get the insights they need.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <MagneticButton
                            className="px-10 py-4 rounded-full text-base font-bold text-black yellow-glow"
                            style={{ background: BRAND_YELLOW }}
                        >
                            Download the App 📲
                        </MagneticButton>
                        <MagneticButton
                            className="px-10 py-4 rounded-full text-base font-semibold border"
                            style={{ borderColor: BRAND_BLUE, color: BRAND_BLUE }}
                        >
                            Partner with Us
                        </MagneticButton>
                    </div>
                </FadeUp>
            </div>
        </section>
    );
}