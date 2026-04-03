// src/sections/AwardsSection.tsx
"use client";

import { motion } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import SectionHeading from "@/components/ui/SectionHeading";
import { awardBadges, marqueeItems } from "@/constants/awards";

export default function AwardsSection() {
  const doubled = [...marqueeItems, ...marqueeItems];

  return (
    <section className="bg-white section-padding">
      <div className="container-max">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <SectionLabel>Recognition</SectionLabel>
          <SectionHeading>Awards & Certifications</SectionHeading>
        </div>

        {/* Badge row */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {awardBadges.map((badge) => (
            <motion.span
              key={badge.label}
              whileHover={{
                borderColor: "#4FC4CF",
                color: "#4FC4CF",
              }}
              className="border border-navy/[0.12] rounded-full px-5 py-2 text-sm text-navy font-medium transition-all duration-300 cursor-default"
            >
              {badge.label}
            </motion.span>
          ))}
        </div>

        {/* Marquee strip */}
        <div className="overflow-hidden mt-12">
          <div className="flex w-[200%] animate-marquee">
            {doubled.map((item, i) => (
              <div key={i} className="flex items-center">
                <span className="text-navy/50 text-sm whitespace-nowrap px-8">
                  {item}
                </span>
                <span className="w-1.5 h-1.5 bg-teal/40 rounded-full flex-shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
