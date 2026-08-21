"use client";
import React from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "dark";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  block?: boolean;
}

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-small",
  md: "h-10 px-5 text-small",
  lg: "h-12 px-7 text-body",
};

const variants: Record<ButtonVariant, string> = {
  primary: "bg-secondary text-white hover:bg-secondary-hover shadow-sm",
  secondary: "bg-surface-hover text-text hover:bg-border",
  ghost: "text-text-muted hover:bg-surface-hover hover:text-text",
  danger: "bg-danger text-white hover:brightness-95",
  dark: "bg-primary text-white hover:bg-primary-hover",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant = "primary", size = "md", loading, disabled, leftIcon, rightIcon, block, children, ...props },
  ref
) {
  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-button font-semibold",
        "transition-all ease-nabd active:scale-[0.98] disabled:opacity-50 disabled:active:scale-100 focus-ring",
        block && "w-full",
        sizes[size],
        variants[variant],
        className
      )}
      style={{ transitionDuration: "var(--duration-micro)" }}
      {...props}
    >
      {loading ? (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      ) : (
        leftIcon
      )}
      {children}
      {!loading && rightIcon}
    </button>
  );
});
