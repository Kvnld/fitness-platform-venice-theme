import Link from "next/link";
import { Instagram, Send, Youtube } from "lucide-react";

export function Footer() {
    return (
        <footer className="w-full text-white bg-black border-t border-white/20 font-mono uppercase tracking-widest text-xs">
            <div className="container max-w-7xl px-6 py-16 mx-auto">
                <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">

                    <div className="flex flex-col items-start gap-4">
                        <span className="text-3xl font-bold font-serif tracking-tight leading-none">Fitness</span>
                        <p className="max-w-xs text-white/50 leading-relaxed">
                            Personalized fitness and nutrition coaching designed for real, sustainable results.
                        </p>
                    </div>

                    <div className="flex flex-col items-start gap-4 md:items-center">
                        <h3 className="text-white/50">Navigation</h3>
                        <nav className="flex flex-col items-start gap-3">
                            <Link href="/" className="transition-none text-white/70 hover:text-black hover:bg-white px-1 -ml-1 py-0.5">Home</Link>
                            <Link href="/programs" className="transition-none text-white/70 hover:text-black hover:bg-white px-1 -ml-1 py-0.5">Programs</Link>
                            <Link href="/contact" className="transition-none text-white/70 hover:text-black hover:bg-white px-1 -ml-1 py-0.5">Contact</Link>
                        </nav>
                    </div>

                    <div className="flex flex-col items-start gap-4 md:items-end">
                        <h3 className="text-white/50">Socials</h3>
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

                </div>

                <div className="flex flex-col md:flex-row items-center justify-between pt-8 mt-16 border-t border-white/20 text-white/40 gap-4">
                    <p>© 2026 Fitness Platform. All rights reserved.</p>
                    <div className="flex gap-6">
                        <Link href="/" className="transition-none hover:text-white">Privacy Policy</Link>
                        <Link href="/" className="transition-none hover:text-white">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
