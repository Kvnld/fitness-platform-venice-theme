import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProgramsPreview } from "@/components/sections/ProgramsPreview";
import { TransformationGallery } from "@/components/sections/TransformationGallery";
import { FounderStory } from "@/components/sections/FounderStory";
import { CTABanner } from "@/components/sections/CTABanner";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex flex-col flex-1 bg-black">
        <HeroSection />
        <ProgramsPreview />
        <TransformationGallery />
        <FounderStory />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
