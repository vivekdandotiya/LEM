import React from "react";
import { DripLink } from "@/components/animorio/drip/DripLink";
import { cn } from "@/lib/utils";
import { ArrowUpRight, Loader2 } from "lucide-react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "accent" | "secondary" | "ghost" | "glass";
  size?: "sm" | "md" | "lg";
  href?: string;
  showArrow?: boolean;
  isLoading?: boolean;
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      href,
      showArrow = false,
      isLoading = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center font-medium rounded-full tracking-tight transition-all duration-200 ease-editorial select-none relative overflow-hidden group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF32] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0B] min-h-[44px] min-w-[44px]";

    const sizeStyles = {
      sm: "text-xs px-5 py-2.5 gap-1.5",
      md: "text-sm px-6 py-3 gap-2",
      lg: "text-base px-8 py-4 gap-2.5",
    };

    const variantStyles = {
      primary:
        "bg-[#C8FF32] text-[#050505] font-semibold hover:bg-[#D8FF65] hover:-translate-y-0.5 active:scale-[0.98] shadow-[0_0_24px_rgba(200,255,50,0.08)] hover:shadow-[0_8px_28px_rgba(200,255,50,0.18)]",
      accent:
        "bg-[#C8FF32] text-[#050505] font-semibold hover:bg-[#D8FF65] hover:-translate-y-0.5 active:scale-[0.98] shadow-[0_0_24px_rgba(200,255,50,0.12)]",
      secondary:
        "bg-transparent text-white border border-white/15 hover:border-[#C8FF32] hover:bg-white/[0.04] hover:-translate-y-0.5 active:scale-[0.98]",
      glass:
        "bg-[#171717]/90 text-white border border-white/[0.09] hover:border-[#C8FF32]/50 hover:bg-[#242424] active:scale-[0.98]",
      ghost:
        "bg-transparent text-[#A1A1A1] hover:text-[#C8FF32] hover:bg-white/[0.04] active:scale-[0.98]",
    };

    const content = (
      <>
        {isLoading ? (
          <Loader2 className="w-4 h-4 animate-spin text-current" />
        ) : null}
        <span className="relative z-10">{children}</span>
        {showArrow && !isLoading && (
          <ArrowUpRight className="w-4 h-4 transition-transform duration-200 ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-current" />
        )}
      </>
    );

    if (href) {
      return (
        <DripLink
          href={href}
          className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
        >
          {content}
        </DripLink>
      );
    }

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          baseStyles,
          sizeStyles[size],
          variantStyles[variant],
          (disabled || isLoading) && "opacity-50 cursor-not-allowed active:scale-100",
          className
        )}
        {...props}
      >
        {content}
      </button>
    );
  }
);

Button.displayName = "Button";
