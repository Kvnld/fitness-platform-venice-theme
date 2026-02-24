"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { ScrollReveal } from "../animation/ScrollReveal";
import { cn } from "@/lib/utils";

const faqs = [
    {
        question: "How soon will I see results?",
        answer: "Most clients notice visible changes within 3-4 weeks. Significant transformations typically happen over 8-12 weeks of consistent effort.",
    },
    {
        question: "Do I need a gym membership?",
        answer: "Not necessarily. The Training Program and Complete Transformation include home workout variations. However, gym access allows for more exercise variety.",
    },
    {
        question: "Can I follow the nutrition plan if I have dietary restrictions?",
        answer: "Absolutely. All nutrition plans are customized to accommodate allergies, intolerances, and dietary preferences including vegan and vegetarian options.",
    },
    {
        question: "How do check-ins work?",
        answer: "You submit progress photos and measurements weekly. Your coach reviews them and adjusts your program as needed to keep you on track.",
    },
    {
        question: "What if I need to pause my program?",
        answer: "Life happens. You can pause your program and resume where you left off. Just reach out to your coach.",
    },
];

export function FAQAccordion() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="py-16 md:py-24 bg-black">
            <div className="container max-w-4xl px-6 mx-auto">
                <SectionHeading title="Frequently Asked Questions" className="mb-20" />

                <div className="flex flex-col border-t border-white/20">
                    {faqs.map((faq, i) => (
                        <ScrollReveal key={i} delay={i * 0.1}>
                            <div className="py-6 border-b border-white/20">
                                <button
                                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                                    className="flex items-center justify-between w-full text-left group"
                                >
                                    <h3 className={cn(
                                        "text-lg md:text-xl font-serif tracking-wide uppercase transition-none",
                                        openIndex === i ? "text-white opacity-100" : "text-white opacity-60 group-hover:opacity-100"
                                    )}>
                                        {faq.question}
                                    </h3>
                                    <div className="flex items-center justify-center w-10 h-10 shrink-0 text-white/50 group-hover:text-white transition-none">
                                        {openIndex === i ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                                    </div>
                                </button>

                                <AnimatePresence>
                                    {openIndex === i && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3, ease: [0.165, 0.84, 0.44, 1] }}
                                            className="overflow-hidden"
                                        >
                                            <p className="pt-4 pb-2 text-text-secondary leading-relaxed pr-12">
                                                {faq.answer}
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
