import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
    return (
        <>
            <Header />
            <main className="flex flex-col flex-1 bg-black">
                <section className="relative flex flex-col items-center justify-center w-full min-h-screen overflow-hidden text-center isolation">
                    {/* Decorative center glow */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-white/5 rounded-full blur-[100px] -z-10" />

                    <div className="container relative z-10 px-6 mx-auto">
                        <h1 className="text-[20vw] md:text-[15vw] leading-none font-serif tracking-tighter text-border select-none mb-8">
                            404
                        </h1>

                        <h2 className="text-3xl font-serif tracking-widest text-white uppercase md:text-5xl mb-6">
                            Page Not Found
                        </h2>

                        <p className="max-w-md mx-auto mb-12 text-lg text-text-secondary">
                            The page you are looking for doesn't exist or has been moved.
                        </p>

                        <Button asChild>
                            <Link href="/">Go Home</Link>
                        </Button>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
