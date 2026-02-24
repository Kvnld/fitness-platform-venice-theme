import { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/sections/PageHero";
import { ProgramTiers } from "@/components/sections/ProgramTiers";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = {
    title: "Programs — Fitness & Nutrition Platform",
    description: "Find the perfect nutrition and training program for your goals.",
};

export default function ProgramsPage() {
    return (
        <>
            <Header />
            <main className="flex flex-col flex-1 bg-black">
                <PageHero
                    title="Programs"
                    subtitle="Find the perfect program for your goals"
                />
                <ProgramTiers />
                <HowItWorks />
                <FAQAccordion />
                <CTABanner />
            </main>
            <Footer />
        </>
    );
}
