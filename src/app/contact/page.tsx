import { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { ScrollReveal } from "@/components/animation/ScrollReveal";
import { Instagram, Send, Youtube } from "lucide-react";

export const metadata: Metadata = {
    title: "Contact — Fitness & Nutrition Platform",
    description: "Get in touch for personalized fitness and nutrition coaching.",
};

export default function ContactPage() {
    return (
        <>
            <Header />
            <main className="flex flex-col flex-1 bg-black">
                <PageHero
                    title="Get in Touch"
                    subtitle="We'd love to hear from you"
                    height="short"
                />

                <section className="py-24">
                    <div className="container max-w-7xl px-6 mx-auto">
                        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-24">

                            {/* Form Column */}
                            <div className="lg:col-span-7">
                                <ScrollReveal>
                                    <ContactForm />
                                </ScrollReveal>
                            </div>

                            {/* Contact Info Column */}
                            <div className="flex flex-col gap-12 lg:col-span-5">
                                <ScrollReveal delay={0.2} className="flex flex-col gap-8 p-10 border bg-black border-white/20">

                                    <div className="flex flex-col gap-4">
                                        <h3 className="text-xs font-mono tracking-widest text-white/50 uppercase">
                                            Direct Contact
                                        </h3>
                                        <a
                                            href="https://wa.me/"
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center justify-center px-8 py-4 text-sm font-mono tracking-widest text-white uppercase transition-none border border-white hover:bg-white hover:text-black w-full"
                                        >
                                            Message on WhatsApp
                                        </a>
                                        <p className="text-xs font-mono uppercase tracking-widest text-center text-white/40 mt-2">Available 9:00 — 22:00</p>
                                    </div>

                                    <div className="w-full h-px bg-white/20" />

                                    <div className="flex flex-col gap-4">
                                        <h3 className="text-xs font-mono tracking-widest text-white/50 uppercase">
                                            Email Us
                                        </h3>
                                        <a href="mailto:contact@example.com" className="text-lg font-serif transition-none hover:text-white/70">
                                            contact@example.com
                                        </a>
                                    </div>

                                    <div className="w-full h-px bg-white/20" />

                                    <div className="flex flex-col gap-4">
                                        <h3 className="text-xs font-mono tracking-widest text-white/50 uppercase">
                                            Follow Us
                                        </h3>
                                        <div className="flex items-center gap-4">
                                            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="flex items-center justify-center w-12 h-12 transition-none border rounded-none border-white/20 hover:bg-white hover:text-black text-white/70">
                                                <Instagram className="w-5 h-5" />
                                                <span className="sr-only">Instagram</span>
                                            </a>
                                            <a href="https://t.me" target="_blank" rel="noreferrer" className="flex items-center justify-center w-12 h-12 transition-none border rounded-none border-white/20 hover:bg-white hover:text-black text-white/70">
                                                <Send className="w-5 h-5" />
                                                <span className="sr-only">Telegram</span>
                                            </a>
                                            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="flex items-center justify-center w-12 h-12 transition-none border rounded-none border-white/20 hover:bg-white hover:text-black text-white/70">
                                                <Youtube className="w-5 h-5" />
                                                <span className="sr-only">YouTube</span>
                                            </a>
                                        </div>
                                    </div>

                                </ScrollReveal>
                            </div>

                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
