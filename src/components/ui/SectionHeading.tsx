// src/components/ui/SectionHeading.tsx
"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";

interface SectionHeadingProps {
  children: ReactNode;
  dark?: boolean;
  className?: string;
}

export default function SectionHeading({
  children,
  dark,
  className,
}: SectionHeadingProps) {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={clsx(
        "font-display text-[28px] lg:text-[36px] leading-tight mb-6",
        dark ? "text-white" : "text-navy",
        className
      )}
    >
      {children}
    </motion.h2>
  );
}
