import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "@/components/animation/SmoothScroll";

export const metadata: Metadata = {
  title: "Fitness & Nutrition Platform",
  description: "Personalized fitness and nutrition programs designed for real results",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
