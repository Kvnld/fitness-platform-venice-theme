"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Button } from "../ui/Button";

export function HeroSection() {
    const stagger = {
        animate: {
            transition: {
                staggerChildren: 0.15,
            },
        },
    };

    const fadeInUp = {
        initial: { opacity: 0, y: 30 },
        animate: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 1,
                ease: [0.165, 0.84, 0.44, 1] as const,
            },
        },
    };

    return (
        <section className="relative flex flex-col items-center justify-center w-full min-h-screen pt-20 overflow-hidden bg-black isolation">
            <div className="absolute inset-0 z-0">
                <video
                    src="/video/hero.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    poster="/video/hero-poster.jpg"
                    className="object-cover w-full h-full"
                />
                <div className="absolute inset-0 bg-black/40" />
            </div>

            {/* Scroll indicator overlay at bottom */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 z-10"
            >
                <ChevronDown className="w-8 h-8 text-white/50 animate-bounce-subtle" />
                <ChevronDown className="w-8 h-8 text-white/50 animate-bounce-subtle" style={{ animationDelay: '0.2s', marginTop: '-1rem' }} />
            </motion.div>
        </section>
    );
}
