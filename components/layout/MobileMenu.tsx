"use client";

import { motion, AnimatePresence } from "framer-motion";

export function MobileMenu({
    isOpen,
    onClose
}: {
    isOpen: boolean;
    onClose: () => void;
}) {
    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 text-2xl font-bold"
                    style={{ background: "rgba(5,10,20,0.97)" }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                >
                    {["About", "Features", "Mission", "Goals"].map((item) => (
                        <a key={item} href={`#${item.toLowerCase()}`} onClick={onClose} className="text-white">
                            {item}
                        </a>
                    ))}
                </motion.div>
            )}
        </AnimatePresence>
    );
}