"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { MagneticButton } from "../ui/MagneticButton";
import { Particle } from "../ui/Particle";
import Image from "next/image";
import { useEffect, useState } from "react";

const BRAND_BLUE = "#0C84FD";
const BRAND_YELLOW = "#FED403";

const HERO_IMAGES = [
    {
        src: "/images/hero1.png",
        alt: "Market research dashboard",
    },
    {
        src: "/images/hpage2.png",
        alt: "User rewards interface",
    },
    {
        src: "/images/hpag3.png",
        alt: "Gamified survey experience",
    },
    {
        src: "/images/hpage2.png",
        alt: "Analytics visualization",
    },
];

// Generate particles once at module level for deterministic rendering
const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    delay: i * 0.4,
    x: `${Math.random() * 100}%`,
    y: `${Math.random() * 100}%`,
    size: 4 + Math.random() * 10,
    duration: 4 + Math.random() * 3,
}));

export function Hero() {
    const { scrollY } = useScroll();
    const heroY = useTransform(scrollY, [0, 600], [0, -150]);
    const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prev) => (prev + 1) % HERO_IMAGES.length);
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
            {/* Background blobs */}
            <div className="absolute inset-0 pointer-events-none">
                <motion.div
                    className="absolute rounded-full"
                    style={{
                        width: 600,
                        height: 600,
                        left: "55%",
                        top: "10%",
                        background: `radial-gradient(circle, rgba(12,132,253,0.18) 0%, transparent 70%)`,
                        filter: "blur(60px)"
                    }}
                    animate={{
                        scale: [1, 1.15, 1],
                        opacity: [0.6, 1, 0.6]
                    }}
                    transition={{
                        duration: 7,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
                <motion.div
                    className="absolute rounded-full"
                    style={{
                        width: 300,
                        height: 300,
                        left: "10%",
                        top: "60%",
                        background: `radial-gradient(circle, rgba(254,212,3,0.12) 0%, transparent 70%)`,
                        filter: "blur(50px)"
                    }}
                    animate={{
                        scale: [1, 1.2, 1]
                    }}
                    transition={{
                        duration: 9,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 2
                    }}
                />
                {PARTICLES.map((p) => (
                    <Particle
                        key={p.id}
                        delay={p.delay}
                        x={p.x}
                        y={p.y}
                        size={p.size}
                        duration={p.duration}
                    />
                ))}
            </div>

            {/* Grid lines */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    backgroundImage: "linear-gradient(rgba(12,132,253,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(12,132,253,0.04) 1px, transparent 1px)",
                    backgroundSize: "60px 60px",
                }}
            />

            <div className="relative z-10 w-full mx-auto px-4 sm:px-6 lg:px-12">
                <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
                    {/* Left Content */}
                    <motion.div
                        className="flex-1 text-center lg:text-left"
                        style={{ y: heroY, opacity: heroOpacity }}
                    >
                        <motion.div
                            className="inline-flex items-center gap-2 mb-6 sm:mb-8 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium mx-auto lg:mx-0"
                            style={{
                                background: "rgba(12,132,253,0.12)",
                                border: "1px solid rgba(12,132,253,0.3)",
                                color: BRAND_BLUE
                            }}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                        >
                            <motion.span
                                className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full"
                                style={{ background: BRAND_YELLOW }}
                                animate={{ scale: [1, 1.5, 1] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                            />
                            <span className="whitespace-nowrap">Now in Beta — Join the Waitlist</span>
                        </motion.div>

                        <motion.h1
                            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-[1.1] mb-4 sm:mb-6 px-2 sm:px-0"
                            initial={{ opacity: 0, y: 60 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <span className="block sm:inline">Market Research</span>
                            <br className="hidden sm:block" />
                            <span className="block sm:hidden mb-2">{" "}</span>
                            <span className="relative inline-block">
                                <span style={{ color: BRAND_BLUE }}>Re</span>imagined
                                <motion.div
                                    className="absolute -bottom-1 sm:-bottom-2 left-0 h-0.5 sm:h-1 rounded-full"
                                    style={{
                                        background: `linear-gradient(90deg, ${BRAND_BLUE}, ${BRAND_YELLOW})`
                                    }}
                                    initial={{ width: 0 }}
                                    animate={{ width: "100%" }}
                                    transition={{ duration: 0.8, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
                                />
                            </span>
                        </motion.h1>

                        <motion.p
                            className="text-base sm:text-lg md:text-xl text-slate-400 max-w-xl mx-auto lg:mx-0 mb-8 sm:mb-10 leading-relaxed px-4 sm:px-0"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
                        >
                            Taskrill transforms consumer insights into a competitive, game-driven experience. Brands get real data. Users earn real rewards. Everyone wins.
                        </motion.p>

                        <motion.div
                            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 px-4 sm:px-0"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.8 }}
                        >
                            <MagneticButton
                                className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 rounded-full text-sm sm:text-base font-bold text-black yellow-glow transition-transform"
                                style={{ background: BRAND_YELLOW }}
                            >
                                Start Earning Rewards 🎮
                            </MagneticButton>
                            <MagneticButton
                                className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 rounded-full text-sm sm:text-base font-semibold text-white border border-white/20 hover:border-white/50 transition-colors"
                            >
                                For Businesses →
                            </MagneticButton>
                        </motion.div>
                    </motion.div>

                    {/* Right Side - Rotating Images (full landscape images) */}
                    <div className="flex-1 hidden lg:flex justify-center items-center">
                        <div className="relative w-full max-w-[600px]">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={currentImageIndex}
                                    className="relative w-full"
                                    initial={{
                                        x: "30%",
                                        rotate: 8,
                                        opacity: 0,
                                        scale: 0.8
                                    }}
                                    animate={{
                                        x: 0,
                                        rotate: 0,
                                        opacity: 1,
                                        scale: 1
                                    }}
                                    exit={{
                                        x: "-30%",
                                        rotate: -8,
                                        opacity: 0,
                                        scale: 0.8
                                    }}
                                    transition={{
                                        type: "spring",
                                        stiffness: 80,
                                        damping: 18,
                                        mass: 0.8,
                                        duration: 0.7
                                    }}
                                >
                                    <Image
                                        src={HERO_IMAGES[currentImageIndex].src}
                                        alt={HERO_IMAGES[currentImageIndex].alt}
                                        width={600}
                                        height={400}
                                        className="w-full h-auto object-contain"
                                        priority={currentImageIndex === 0}
                                    />
                                </motion.div>
                            </AnimatePresence>

                            {/* Image indicators */}
                            <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 z-20 flex gap-2">
                                {HERO_IMAGES.map((_, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setCurrentImageIndex(i)}
                                        className={`h-1.5 rounded-full transition-all duration-300 ${i === currentImageIndex
                                            ? "w-8 bg-[#0C84FD]"
                                            : "w-2 bg-white/30 hover:bg-white/50"
                                            }`}
                                        aria-label={`Go to image ${i + 1}`}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll cue */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
            >
                <motion.div
                    className="w-px h-12 rounded-full"
                    style={{
                        background: `linear-gradient(to bottom, transparent, ${BRAND_BLUE})`
                    }}
                    animate={{ scaleY: [0.5, 1, 0.5] }}
                    transition={{ duration: 1.8, repeat: Infinity }}
                />
                <span className="text-xs text-slate-600 tracking-widest">SCROLL</span>
            </motion.div>
        </section>
    );
}