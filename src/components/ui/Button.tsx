"use client";

import { motion } from "framer-motion";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  children: React.ReactNode;
  className?: string;
  icon?: React.ReactNode;
}

type ButtonProps = ButtonBaseProps &
  (
    | (React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string })
    | (React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined })
  );

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-r from-accent to-accent-green text-white hover:brightness-110",
  secondary:
    "border border-white/20 text-white bg-transparent hover:bg-white/10",
  ghost: "text-accent hover:text-accent-green underline-offset-4 hover:underline",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3",
  lg: "px-8 py-4 text-lg",
};

export default function Button({
  variant = "primary",
  size = "md",
  href,
  children,
  className = "",
  icon,
  ...rest
}: ButtonProps) {
  const baseClasses =
    "rounded-xl font-semibold transition-all duration-200 inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-dark";
  const classes = `${baseClasses} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          className={classes}
          {...(rest as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
        >
          {icon}
          {children}
        </a>
      ) : (
        <button
          className={classes}
          {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}
        >
          {icon}
          {children}
        </button>
      )}
    </motion.div>
  );
}
