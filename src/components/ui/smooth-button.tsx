import * as React from "react";
import { cn } from "@/lib/utils";

export interface SmoothButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  shape?: "pill" | "rounded" | "square";
  variant?: "outline" | "default" | "ghost" | "secondary";
  size?: "sm" | "default" | "lg";
}

const SmoothButton = React.forwardRef<HTMLButtonElement, SmoothButtonProps>(
  (
    {
      className,
      shape = "pill",
      variant = "outline",
      size = "sm",
      disabled,
      children,
      ...props
    },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled}
        className={cn(
          "inline-flex items-center justify-center font-medium transition-all duration-200 select-none outline-none cursor-pointer active:scale-95 disabled:pointer-events-none disabled:opacity-40",
          // Shape
          shape === "pill" && "rounded-full",
          shape === "rounded" && "rounded-xl",
          shape === "square" && "rounded-none",
          // Size
          size === "sm" && "h-9 px-4 text-xs font-semibold tracking-wider",
          size === "default" && "h-10 px-5 text-sm font-semibold",
          size === "lg" && "h-12 px-7 text-base font-semibold",
          // Variant
          variant === "outline" &&
            "border border-[#241F20]/25 bg-white/90 text-[#241F20] shadow-sm backdrop-blur-sm hover:border-[#770000] hover:bg-[#770000] hover:text-white",
          variant === "default" &&
            "bg-[#770000] text-white shadow-md hover:bg-[#5e0000]",
          variant === "ghost" &&
            "text-[#241F20] hover:bg-black/5 hover:text-[#770000]",
          variant === "secondary" &&
            "bg-[#241F20]/10 text-[#241F20] hover:bg-[#241F20]/20",
          className,
        )}
        {...props}
      >
        {children}
      </button>
    );
  },
);

SmoothButton.displayName = "SmoothButton";

export default SmoothButton;
