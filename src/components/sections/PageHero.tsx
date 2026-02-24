import { ScrollReveal } from "../animation/ScrollReveal";

interface PageHeroProps {
    title: string;
    subtitle: string;
    height?: "default" | "short";
}

export function PageHero({ title, subtitle, height = "default" }: PageHeroProps) {
    return (
        <section
            className={`relative flex flex-col items-center pt-48 md:pt-64 justify-center w-full bg-black border-b border-white/20 ${height === "default" ? "min-h-[50vh]" : "min-h-[40vh]"
                }`}
        >
            <div className="container relative z-10 px-6 mx-auto text-center">
                <ScrollReveal>
                    <h1 className="text-6xl md:text-8xl lg:text-9xl leading-[0.8] font-serif tracking-tighter uppercase text-white mb-6">
                        {title}
                    </h1>
                </ScrollReveal>
                <ScrollReveal delay={0.2}>
                    <p className="max-w-2xl mx-auto text-sm md:text-base font-mono uppercase tracking-widest text-white opacity-80 mt-10">
                        {subtitle}
                    </p>
                </ScrollReveal>
            </div>
        </section>
    );
}
