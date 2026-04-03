// src/sections/HowItWorksSection.tsx
"use client";

import { motion } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import SectionHeading from "@/components/ui/SectionHeading";
import { steps } from "@/constants/howItWorks";

export default function HowItWorksSection() {
  return (
    <section className="bg-white section-padding">
      <div className="container-max">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <SectionLabel>How It Works</SectionLabel>
          <SectionHeading>
            Book Your Appointment in 4 Simple Steps
          </SectionHeading>
          <p className="text-gray-500 text-sm leading-7">
            We&apos;ve made the process as simple and seamless as possible so you
            can focus on what matters — your health.
          </p>
        </div>

        {/* Steps layout */}
        <div className="relative">
          {/* Connecting dashed line (desktop only) */}
          <div className="hidden lg:block absolute top-[26px] left-[12%] right-[12%] h-[2px] border-t-2 border-dashed border-teal/30" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.2 * index }}
                className="flex flex-col items-center text-center relative"
              >
                {/* Number circle */}
                <div className="w-[52px] h-[52px] rounded-full border-2 border-teal text-teal font-display text-lg flex items-center justify-center bg-white relative z-10">
                  {step.number}
                </div>

                {/* Icon box */}
                <div className="bg-teal/10 rounded-xl p-3 mt-4 text-2xl">
                  {step.icon}
                </div>

                {/* Title */}
                <h3 className="font-medium text-navy text-sm mt-3">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-xs text-gray-500 mt-1 leading-6 max-w-[200px]">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
