import { Card } from "../ui/Card";
import { ScrollReveal } from "../animation/ScrollReveal";
import { Button } from "../ui/Button";
import Link from "next/link";
import { Check } from "lucide-react";

export function ProgramTiers() {
    const tiers = [
        {
            title: "Nutrition Plan",
            description: "A fully personalized meal plan based on your body composition, goals, and dietary preferences.",
            price: "€80",
            duration: "4 weeks",
            features: [
                "Personalized macro calculations",
                "Weekly meal plans with recipes",
                "Dietary accommodations (vegan, allergies)",
                "Grocery shopping lists",
                "Progress check-ins",
            ],
            cta: "Get Nutrition Plan",
            featured: false,
        },
        {
            title: "Training Program",
            description: "A structured training program designed around your schedule, equipment access, and fitness level.",
            price: "€120",
            duration: "8 weeks",
            features: [
                "Custom workout splits",
                "Video exercise demonstrations",
                "Progressive overload tracking",
                "Home or gym variations",
                "Weekly program adjustments",
            ],
            cta: "Get Training Program",
            featured: false,
        },
        {
            title: "Complete Transformation",
            description: "The ultimate package combining personalized nutrition, training, and direct coaching support.",
            price: "€220",
            duration: "12 weeks",
            features: [
                "Everything in Nutrition Plan",
                "Everything in Training Program",
                "Direct coach messaging",
                "Weekly video check-ins",
                "Lifestyle & habit coaching",
                "Priority support",
            ],
            cta: "Get Complete Transformation",
            featured: true,
        },
    ];

    return (
        <section className="py-24 bg-black">
            <div className="container max-w-7xl px-6 mx-auto">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                    {tiers.map((tier, i) => (
                        <ScrollReveal key={tier.title} delay={i * 0.1}>
                            <Card
                                className={`flex flex-col h-full bg-black border border-white/20 p-8 ${tier.featured ? "border-white" : ""
                                    }`}
                                hoverEffect={false}
                            >
                                {tier.featured && (
                                    <div className="absolute top-0 right-0 px-3 py-1 text-[10px] font-bold tracking-widest text-black bg-white uppercase font-mono">
                                        Popular
                                    </div>
                                )}

                                <h3 className="mb-4 text-3xl font-serif tracking-tight text-white uppercase leading-none">
                                    {tier.title}
                                </h3>
                                <p className="mb-8 text-white/70 font-mono text-sm tracking-widest uppercase min-h-[80px]">
                                    {tier.description}
                                </p>

                                <div className="flex items-end gap-2 pb-8 mb-8 border-b border-white/20">
                                    <span className="text-4xl font-serif text-white leading-none">{tier.price}</span>
                                    <span className="text-white/50 font-mono text-xs uppercase tracking-widest mb-1">/ {tier.duration}</span>
                                </div>

                                <ul className="flex flex-col gap-4 mb-12 flex-grow">
                                    {tier.features.map((feature, j) => (
                                        <li key={j} className="flex items-start gap-4 text-xs font-mono uppercase tracking-widest text-white/80">
                                            <Check className="w-4 h-4 text-white shrink-0" />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                <Button
                                    asChild
                                    variant={tier.featured ? "primary" : "outline"}
                                    className="w-full mt-auto"
                                >
                                    <Link href="/contact">{tier.cta}</Link>
                                </Button>
                            </Card>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
