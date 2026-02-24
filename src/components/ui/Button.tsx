import React, { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "outline" | "ghost";
    size?: "default" | "sm" | "lg" | "icon";
    asChild?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "default", children, ...props }, ref) => {
        return (
            <button
                ref={ref}
                className={cn(
                    "relative inline-flex items-center justify-center font-mono text-white uppercase group tracking-wider",
                    {
                        "bg-cta hover:bg-white hover:text-black": variant === "primary",
                        "bg-white text-black hover:bg-black hover:text-white": variant === "secondary",
                        "border border-white/20 bg-transparent hover:bg-white hover:text-black": variant === "outline",
                        "hover:bg-white hover:text-black": variant === "ghost",
                        "px-6 py-3 text-sm": size === "default",
                        "px-3 py-1 text-xs": size === "sm",
                        "px-10 py-4 text-base": size === "lg",
                        "h-14 w-14": size === "icon",
                    },
                    className
                )}
                {...props}
            >
                <span className="relative z-10 flex items-center gap-2">
                    {children}
                </span>
            </button>
        );
    }
);

Button.displayName = "Button";

export { Button };
