import { ParallaxImage } from "../animation/ParallaxImage";
import { ScrollReveal } from "../animation/ScrollReveal";
import { SectionHeading } from "../ui/SectionHeading";

export function FounderStory() {
    return (
        <section className="py-16 md:py-24 bg-black border-t border-white/20">
            <div className="container max-w-7xl px-6 mx-auto">
                <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">

                    {/* Left Column: Heading */}
                    <div className="w-full lg:w-1/2">
                        <ScrollReveal direction="right" delay={0.2}>
                            <h2 className="text-6xl md:text-8xl font-serif text-white uppercase tracking-tighter leading-[0.8]">
                                The Story
                            </h2>
                        </ScrollReveal>
                    </div>

                    {/* Right Column: Narrative */}
                    <div className="w-full lg:w-1/2 flex flex-col gap-12">
                        <ScrollReveal direction="left" delay={0.3}>
                            <p className="text-3xl md:text-5xl leading-[0.9] font-serif text-white uppercase tracking-tighter">
                                "Every transformation starts with a decision. Mine began years ago when I decided to take control of my health and help others do the same."
                            </p>
                        </ScrollReveal>

                        <ScrollReveal direction="left" delay={0.4}>
                            <div className="flex flex-col gap-6 text-white font-mono uppercase tracking-widest text-sm opacity-80">
                                <p>
                                    At our core, we believe that fitness is not a temporary
                                    fix—it's a lifelong commitment to excellence. The methods we
                                    use aren't industry fads; they are built on years of tested
                                    principles and unwavering dedication.
                                </p>
                                <p>
                                    When you step into this ecosystem, you aren't just buying a
                                    program. You are investing in a system designed to systematically
                                    destroy your limitations.
                                </p>
                            </div>
                        </ScrollReveal>
                    </div>

                </div>
            </div>
        </section>
    );
}
