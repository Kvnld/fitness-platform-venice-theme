import React from "react";
import { cn } from "@/lib/utils";
import { ScrollReveal } from "../animation/ScrollReveal";

interface SectionHeadingProps {
    title: string;
    subtitle?: string;
    className?: string;
}

export function SectionHeading({
    title,
    subtitle,
    className,
}: SectionHeadingProps) {
    return (
        <div className={cn("flex flex-col gap-4 mb-16", className)}>
            <ScrollReveal>
                <h2 className="text-4xl leading-[0.85] font-serif tracking-tighter uppercase md:text-6xl lg:text-7xl">
                    {title}
                </h2>
            </ScrollReveal>
            {subtitle && (
                <ScrollReveal delay={0.1}>
                    <p className="max-w-xl text-lg text-text-secondary md:text-xl">
                        {subtitle}
                    </p>
                </ScrollReveal>
            )}
        </div>
    );
}
