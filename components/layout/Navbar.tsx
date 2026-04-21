"use client";

import { motion } from "framer-motion";
import { MagneticButton } from "../ui/MagneticButton";
import Image from "next/image";

const BRAND_BLUE = "#0C84FD";

export function Navbar({ onMenuClick }: { onMenuClick: () => void }) {
    return (
        <motion.nav
            className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-16 py-4"
            initial={{ y: -60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{ background: "rgba(5,10,20,0.85)", backdropFilter: "blur(16px)", borderBottom: "1px solid rgba(12,132,253,0.12)" }}
        >
            <Image
                src="/images/taskrill_logo.png"
                alt="Taskrill"
                width={120}
                height={30}
                className="font-display font-bold tracking-tight"
                priority
            />

            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
                {["About", "Features", "Mission", "Goals"].map((item) => (
                    <motion.a
                        key={item}
                        href={`#${item.toLowerCase()}`}
                        className="hover:text-white transition-colors"
                        whileHover={{ y: -2 }}
                    >
                        {item}
                    </motion.a>
                ))}
            </div>

            <MagneticButton
                className="hidden md:block px-5 py-2 rounded-full text-sm font-semibold text-black blue-glow"
                style={{ background: BRAND_BLUE }}
            >
                Get Early Access
            </MagneticButton>

            <button className="md:hidden text-white" onClick={onMenuClick}>
                <div className="w-6 h-0.5 bg-white mb-1.5" />
                <div className="w-6 h-0.5 bg-white mb-1.5" />
                <div className="w-4 h-0.5 bg-white" />
            </button>
        </motion.nav>
    );
}