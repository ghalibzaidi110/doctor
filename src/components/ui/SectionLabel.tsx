// src/components/ui/SectionLabel.tsx
"use client";

import { motion } from "framer-motion";

interface SectionLabelProps {
  children: string;
  dark?: boolean;
}

export default function SectionLabel({ children, dark }: SectionLabelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="flex items-center gap-3 mb-4"
    >
      <span className="w-8 h-[2px] bg-teal rounded-full" />
      <span
        className={`uppercase text-[11px] tracking-[0.2em] font-medium ${
          dark ? "text-teal" : "text-teal"
        }`}
      >
        {children}
      </span>
    </motion.div>
  );
}
