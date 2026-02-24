import Link from "next/link";
import { SectionHeading } from "../ui/SectionHeading";
import { Button } from "../ui/Button";
import { ScrollReveal } from "../animation/ScrollReveal";

export function CTABanner() {
    return (
        <section className="relative flex flex-col items-center justify-center py-20 md:py-32 overflow-hidden bg-black text-center border-t border-white/20">

            <div className="container max-w-4xl px-6 mx-auto flex flex-col items-center">
                <SectionHeading
                    title="Ready to Start?"
                    subtitle="Take the first step towards your transformation"
                    className="items-center mb-10"
                />

                <ScrollReveal delay={0.2} className="w-full sm:w-auto">
                    <Button asChild size="lg" className="w-full sm:w-auto mb-10 border border-white">
                        <Link href="/contact">Apply Now</Link>
                    </Button>
                </ScrollReveal>

                <ScrollReveal delay={0.3} className="flex flex-col sm:flex-row items-center justify-center gap-8 text-sm tracking-widest uppercase font-mono opacity-80">
                    <a href="https://wa.me/" className="flex items-center gap-2 hover:bg-white hover:text-black hover:opacity-100 transition-none px-2 py-1">
                        Message on WhatsApp
                    </a>
                    <span className="opacity-30 hidden sm:block">/</span>
                    <a href="mailto:contact@example.com" className="flex items-center gap-2 hover:bg-white hover:text-black hover:opacity-100 transition-none px-2 py-1">
                        Send an email
                    </a>
                </ScrollReveal>

            </div>
        </section>
    );
}
