// src/components/ui/Button.tsx
"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";

interface ButtonProps {
  variant?: "primary" | "outline" | "ghost" | "teal";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
  href?: string;
}

const variantStyles = {
  primary:
    "bg-navy text-white hover:bg-teal hover:text-navy",
  outline:
    "border border-white/30 text-white hover:bg-white/10",
  ghost: "text-teal underline hover:no-underline",
  teal: "bg-teal text-navy hover:bg-white font-medium",
};

const sizeStyles = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

export default function Button({
  variant = "primary",
  size = "md",
  children,
  onClick,
  type = "button",
  className,
  href,
}: ButtonProps) {
  const classes = clsx(
    "rounded-full transition-all duration-300 inline-flex items-center justify-center gap-2 font-sans",
    variantStyles[variant],
    sizeStyles[size],
    className
  );

  if (href) {
    return (
      <motion.a
        href={href}
        className={classes}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={classes}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
    >
      {children}
    </motion.button>
  );
}
