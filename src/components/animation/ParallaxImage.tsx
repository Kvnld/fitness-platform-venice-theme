"use client";

import { useRef } from "react";
import { useScroll, useTransform, motion } from "motion/react";
import { cn } from "@/lib/utils";

interface ParallaxImageProps {
    src: string;
    alt: string;
    className?: string;
}

export function ParallaxImage({ src, alt, className }: ParallaxImageProps) {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

    return (
        <div
            ref={ref}
            className={cn("relative overflow-hidden bg-bg-card", className)}
        >
            <motion.img
                style={{ y }}
                src={src}
                alt={alt}
                className="absolute inset-x-0 w-full h-[130%] object-cover top-[-15%]"
            />
        </div>
    );
}
