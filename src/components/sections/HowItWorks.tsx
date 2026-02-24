import { SectionHeading } from "../ui/SectionHeading";
import { ScrollReveal } from "../animation/ScrollReveal";

export function HowItWorks() {
    const steps = [
        {
            title: "Apply",
            description: "Fill out the application form so we can understand your goals and current situation.",
        },
        {
            title: "Get Your Plan",
            description: "Within 4 days, receive your fully personalized program based on your diagnostics.",
        },
        {
            title: "Follow the Program",
            description: "Execute your plan with guidance and support. Ask questions anytime.",
        },
        {
            title: "See Results",
            description: "Track your progress and celebrate your transformation.",
        },
    ];

    return (
        <section className="py-16 md:py-24 bg-black border-t border-white/20">
            <div className="container max-w-7xl px-6 mx-auto">
                <SectionHeading title="How It Works" className="text-center items-center mb-24" />

                <div className="relative">
                    {/* Desktop timeline line */}
                    <div className="absolute top-[28px] left-[10%] right-[10%] h-[1px] bg-white/20 hidden md:block" />

                    {/* Mobile timeline line */}
                    <div className="absolute top-0 bottom-0 left-[28px] w-[1px] bg-white/20 md:hidden" />

                    <div className="grid grid-cols-1 gap-12 md:grid-cols-4 md:gap-6">
                        {steps.map((step, i) => (
                            <ScrollReveal key={i} delay={i * 0.1} className="relative z-10">
                                <div className="flex flex-row md:flex-col items-start gap-6 group">
                                    {/* Number indicator */}
                                    <div className="flex items-center justify-center shrink-0 w-14 h-14 text-xl font-mono text-black transition-none bg-white border border-white">
                                        {i + 1}
                                    </div>

                                    {/* Content */}
                                    <div className="flex flex-col gap-3 pt-2 md:pt-0">
                                        <h3 className="text-xl font-serif tracking-wide text-white uppercase transition-none">
                                            {step.title}
                                        </h3>
                                        <p className="text-xs text-white/70 leading-relaxed font-mono uppercase tracking-widest">
                                            {step.description}
                                        </p>
                                    </div>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
