"use client";

import { motion } from "motion/react";
import React from "react";
import { cn } from "@/lib/utils";

interface ScrollRevealProps {
    children: React.ReactNode;
    className?: string;
    delay?: number;
    direction?: "up" | "down" | "left" | "right";
    distance?: number;
}

export function ScrollReveal({
    children,
    className,
    delay = 0,
    direction = "up",
    distance = 60,
}: ScrollRevealProps) {
    const getInitialY = () => {
        if (direction === "up") return distance;
        if (direction === "down") return -distance;
        return 0;
    };

    const getInitialX = () => {
        if (direction === "left") return distance;
        if (direction === "right") return -distance;
        return 0;
    };

    return (
        <motion.div
            initial={{
                opacity: 0,
                y: getInitialY(),
                x: getInitialX(),
            }}
            whileInView={{
                opacity: 1,
                y: 0,
                x: 0,
                transition: {
                    duration: 1,
                    ease: [0.165, 0.84, 0.44, 1], // power3.out equivalent
                    delay: delay,
                },
            }}
            viewport={{ once: true, margin: "-10%" }}
            className={cn("w-full", className)}
        >
            {children}
        </motion.div>
    );
}
