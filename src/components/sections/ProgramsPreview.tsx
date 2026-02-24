import Link from "next/link";
import { SectionHeading } from "../ui/SectionHeading";
import { Card } from "../ui/Card";
import { ScrollReveal } from "../animation/ScrollReveal";
import { Button } from "../ui/Button";

export function ProgramsPreview() {
    const programs = [
        {
            title: "Nutrition Plan",
            description: "Custom meal plans tailored to your body and goals",
            featured: false,
        },
        {
            title: "Training Program",
            description: "Structured workouts designed for maximum results",
            featured: false,
        },
        {
            title: "Complete Transformation",
            description: "The full package — nutrition, training, and ongoing coaching",
            featured: true,
        },
    ];

    return (
        <section className="py-16 md:py-24 bg-bg-secondary">
            <div className="container max-w-7xl px-6 mx-auto">
                <SectionHeading
                    title="Our Programs"
                    subtitle="Choose the program that fits your goals"
                />

                <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                    {programs.map((program, i) => (
                        <ScrollReveal key={program.title} delay={i * 0.1}>
                            <Link href="/programs" className="block h-full group">
                                <Card className="flex flex-col h-full border-b border-r border-white/20 p-8 cursor-pointer">
                                    <h3 className="mb-4 text-3xl font-serif tracking-tight uppercase mt-auto">
                                        {program.title}
                                    </h3>
                                    <p className="mb-8 opacity-70">
                                        {program.description}
                                    </p>

                                    <div className="mt-auto flex items-center gap-2 text-sm tracking-widest uppercase font-mono">
                                        {">>"} EXPLORE
                                    </div>
                                </Card>
                            </Link>
                        </ScrollReveal>
                    ))}
                </div>

                <ScrollReveal delay={0.4} className="flex justify-center mt-16">
                    <Button asChild variant="outline">
                        <Link href="/programs">View All Programs</Link>
                    </Button>
                </ScrollReveal>
            </div>
        </section>
    );
}
