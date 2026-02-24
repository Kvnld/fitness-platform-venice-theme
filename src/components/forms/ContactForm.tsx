"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Send } from "lucide-react";
import { Button } from "../ui/Button";
import { cn } from "@/lib/utils";

const formSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Please enter a valid email address"),
    phone: z.string().optional(),
    interest: z.string().refine((val) => {
        return ["Nutrition Plan", "Training Program", "Complete Transformation", "Not sure yet"].includes(val);
    }, {
        message: "Please select an area of interest",
    }),
    message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormValues = z.infer<typeof formSchema>;

export function ContactForm() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<FormValues>({
        resolver: zodResolver(formSchema),
    });

    const onSubmit = async (data: FormValues) => {
        setIsSubmitting(true);
        setSubmitStatus("idle");

        // Simulate API call for the placeholder website
        try {
            await new Promise((resolve) => setTimeout(resolve, 1500));
            console.log("Form submitted:", data);
            setSubmitStatus("success");
            reset();
        } catch (_error) {
            setSubmitStatus("error");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="w-full">
            {submitStatus === "success" && (
                <div className="p-6 mb-8 text-[10px] font-mono tracking-widest text-black uppercase bg-white">
                    Message sent! We&apos;ll get back to you within 24 hours.
                </div>
            )}

            {submitStatus === "error" && (
                <div className="p-6 mb-8 text-[10px] font-mono tracking-widest text-white uppercase bg-white/10 border border-white">
                    Something went wrong. Please try again or contact us directly.
                </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Name */}
                <div className="space-y-2">
                    <label htmlFor="name" className="text-xs font-mono tracking-widest text-white/50 uppercase">
                        Full Name *
                    </label>
                    <input
                        {...register("name")}
                        id="name"
                        type="text"
                        className={cn(
                            "w-full px-4 py-4 text-white transition-none bg-black border-b focus:border-white focus:outline-none text-sm font-mono uppercase tracking-widest placeholder:text-white/20",
                            errors.name ? "border-white" : "border-white/20"
                        )}
                        placeholder="JD"
                    />
                    {errors.name && (
                        <p className="text-[10px] font-mono uppercase tracking-widest text-white mt-1">{errors.name.message}</p>
                    )}
                </div>

                {/* Contact info row */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                        <label htmlFor="email" className="text-xs font-mono tracking-widest text-white/50 uppercase">
                            Email Address *
                        </label>
                        <input
                            {...register("email")}
                            id="email"
                            type="email"
                            inputMode="email"
                            className={cn(
                                "w-full px-4 py-4 text-white transition-none bg-black border-b focus:border-white focus:outline-none text-sm font-mono tracking-widest placeholder:text-white/20",
                                errors.email ? "border-white" : "border-white/20"
                            )}
                            placeholder="user@example.com"
                        />
                        {errors.email && (
                            <p className="text-[10px] font-mono uppercase tracking-widest text-white mt-1">{errors.email.message}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="phone" className="text-xs font-mono tracking-widest text-white/50 uppercase">
                            Phone Number
                        </label>
                        <input
                            {...register("phone")}
                            id="phone"
                            type="tel"
                            inputMode="tel"
                            className="w-full px-4 py-4 text-white transition-none bg-black border-b border-white/20 focus:border-white focus:outline-none text-sm font-mono tracking-widest placeholder:text-white/20"
                            placeholder="+1 000 000 00"
                        />
                    </div>
                </div>

                {/* Interest Dropdown */}
                <div className="space-y-2">
                    <label htmlFor="interest" className="text-xs font-mono tracking-widest text-white/50 uppercase">
                        Program Interest *
                    </label>
                    <select
                        {...register("interest")}
                        id="interest"
                        className={cn(
                            "w-full px-4 py-4 text-white transition-none bg-black border-b appearance-none focus:border-white focus:outline-none text-sm font-mono uppercase tracking-widest cursor-pointer",
                            errors.interest ? "border-white" : "border-white/20"
                        )}
                        defaultValue=""
                    >
                        <option value="" disabled className="text-white/20">Select an option...</option>
                        <option value="Nutrition Plan">Nutrition Plan</option>
                        <option value="Training Program">Training Program</option>
                        <option value="Complete Transformation">Complete Transformation</option>
                        <option value="Not sure yet">Not sure yet</option>
                    </select>
                    {errors.interest && (
                        <p className="text-[10px] font-mono uppercase tracking-widest text-white mt-1">{errors.interest.message}</p>
                    )}
                </div>

                {/* Message */}
                <div className="space-y-2">
                    <label htmlFor="message" className="text-xs font-mono tracking-widest text-white/50 uppercase">
                        Message *
                    </label>
                    <textarea
                        {...register("message")}
                        id="message"
                        rows={4}
                        className={cn(
                            "w-full px-4 py-4 text-white transition-none bg-black border-b resize-none focus:border-white focus:outline-none text-sm font-mono tracking-widest placeholder:text-white/20",
                            errors.message ? "border-white" : "border-white/20"
                        )}
                        placeholder="Tell us about..."
                    />
                    {errors.message && (
                        <p className="text-[10px] font-mono uppercase tracking-widest text-white mt-1">{errors.message.message}</p>
                    )}
                </div>

                <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full mt-4"
                >
                    {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
            </form>
        </div>
    );
}
