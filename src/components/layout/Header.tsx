"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

export function Header() {
    const [time, setTime] = useState("");
    const [date, setDate] = useState("");
    const [hidden, setHidden] = useState(false);
    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, "change", (latest) => {
        const previous = scrollY.getPrevious() ?? 0;
        if (latest > previous && latest > 150) {
            setHidden(true);
        } else {
            setHidden(false);
        }
    });

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            setTime(now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
            setDate(now.toLocaleDateString("en-GB", { day: "2-digit", month: "2-digit", year: "numeric" }));
        };
        updateTime();
        const interval = setInterval(updateTime, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <motion.header
            variants={{
                visible: { y: 0 },
                hidden: { y: "-100%" },
            }}
            animate={hidden ? "hidden" : "visible"}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="fixed top-0 left-0 right-0 z-50 flex flex-col w-full text-white mix-blend-difference"
        >
            {/* Top Technical Bar */}
            <div className="flex items-center justify-between w-full px-4 py-1.5 text-[10px] md:text-xs font-mono tracking-widest uppercase border-b border-white/20">
                <div className="flex items-center gap-4 md:gap-8">
                    <span className="opacity-70 hidden md:block">{date}</span>
                    <span className="opacity-70">{time}</span>
                    <span className="opacity-70">LOC: ESTONIA</span>
                </div>
            </div>

            {/* Main Title Area */}
            <div className="flex justify-center w-full py-4 md:py-5 border-b border-white/20">
                <Link href="/" className="text-3xl md:text-5xl lg:text-6xl font-serif text-center uppercase tracking-tighter leading-none hover:opacity-80 transition-opacity">
                    FIT.
                </Link>
            </div>

            {/* Main Navigation */}
            <nav className="flex items-center justify-between px-4 py-2 font-mono text-xs md:text-sm tracking-widest uppercase md:px-8 border-b border-white/20 bg-black/10 backdrop-blur-sm">
                <div className="flex items-center gap-4 md:gap-6 lg:gap-12 w-full justify-between md:justify-start">

                    {/* Left links */}
                    <div className="flex items-center gap-4 md:gap-6 lg:gap-12">
                        <Link href="/" className="hover:bg-white hover:text-black px-1 md:px-2 py-1 transition-none hidden md:block">Home</Link>
                        <Link href="/programs" className="hover:bg-white hover:text-black px-1 md:px-2 py-1 transition-none">Programs</Link>
                    </div>

                    {/* Right links */}
                    <div className="flex items-center gap-4 md:gap-6 lg:gap-12 md:ml-auto">
                        <Link href="/contact" className="hover:bg-white hover:text-black px-1 md:px-2 py-1 transition-none hidden md:block">Contact</Link>
                        <Link href="/contact" className="bg-cta text-white hover:bg-white hover:text-black px-3 md:px-4 py-1 transition-none shrink-0">
                            Apply Now
                        </Link>
                    </div>
                </div>
            </nav>
        </motion.header>
    );
}
