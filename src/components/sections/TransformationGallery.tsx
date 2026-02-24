import { SectionHeading } from "../ui/SectionHeading";
import { ScrollReveal } from "../animation/ScrollReveal";
import { Button } from "../ui/Button";

export function TransformationGallery() {
    const transformations = [
        { time: "8 weeks" },
        { time: "12 weeks" },
        { time: "10 weeks" },
        { time: "16 weeks" },
        { time: "8 weeks" },
        { time: "12 weeks" },
    ];

    return (
        <section className="pb-16 md:pb-24 bg-black">
            <div className="container max-w-7xl px-6 mx-auto flex flex-col items-center">
                <SectionHeading
                    title="Results Speak"
                    subtitle="Real transformations from real people"
                    className="items-center text-center pb-12 pt-0 md:pt-4 mb-8"
                />

                <div className="grid grid-cols-1 gap-4 md:gap-6 sm:grid-cols-2 lg:grid-cols-3 w-full">
                    {transformations.map((item, i) => (
                        <ScrollReveal
                            key={i}
                            delay={i * 0.1}
                            className={`w-full aspect-square relative bg-bg-elevated overflow-hidden group ${i >= 4 ? "hidden lg:block" : ""
                                }`}
                        >
                            {/* Placeholder image split */}
                            <div className="absolute inset-0 flex">
                                <div className="w-1/2 h-full bg-[#1a1a1a] flex items-center justify-center border-r border-[#222]">
                                    <span className="text-xl font-serif text-white/20 -rotate-90 uppercase tracking-widest hidden md:block group-hover:text-white/40 transition-colors">Before</span>
                                </div>
                                <div className="w-1/2 h-full bg-[#2a2a2a] flex items-center justify-center">
                                    <span className="text-xl font-serif text-white/20 -rotate-90 md:rotate-0 uppercase tracking-widest hidden md:block group-hover:text-white/40 transition-colors">After</span>
                                </div>
                            </div>

                            {/* Mobile text overlays */}
                            <div className="absolute inset-x-0 bottom-4 px-4 flex justify-between md:hidden uppercase tracking-widest text-[10px] text-white/40 font-bold z-10">
                                <span>Before</span>
                                <span>After</span>
                            </div>

                            {/* Badge overlay */}
                            <div className="absolute top-4 right-4 px-2 py-1 text-[10px] font-bold tracking-widest text-black bg-white uppercase font-mono">
                                {item.time}
                            </div>

                            {/* Hover overlay hint */}
                            <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-none" />
                        </ScrollReveal>
                    ))}
                </div>

                <ScrollReveal delay={0.3} className="mt-20">
                    <Button variant="outline">View All Results</Button>
                </ScrollReveal>
            </div>
        </section>
    );
}
