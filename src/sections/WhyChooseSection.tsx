// src/sections/WhyChooseSection.tsx
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import SectionHeading from "@/components/ui/SectionHeading";
import { whyChooseTabs } from "@/constants/whyChoose";
import clsx from "clsx";

export default function WhyChooseSection() {
  const [activeTab, setActiveTab] = useState("leading");

  const currentTab = whyChooseTabs.find((t) => t.id === activeTab) ?? whyChooseTabs[0];

  return (
    <section className="bg-navy section-padding">
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left — Tabs + Content */}
          <div>
            <SectionLabel dark>Why Choose Us</SectionLabel>
            <SectionHeading dark>
              Why Patients Trust
              <br />
              Dr. Sarah Ahmed
            </SectionHeading>

            {/* Tab buttons */}
            <div className="flex flex-wrap gap-1 mb-8 border-b border-white/10">
              {whyChooseTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={clsx(
                    "px-4 py-3 text-sm transition-all duration-300 relative",
                    activeTab === tab.id
                      ? "text-white"
                      : "text-white/40 hover:text-white/60"
                  )}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <motion.div
                      layoutId="whyTab"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-teal"
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Tab content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTab.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.25 }}
              >
                <h3 className="font-display text-xl text-white mb-3">
                  {currentTab.heading}
                </h3>
                <p className="text-white/55 text-sm leading-7 mb-5">
                  {currentTab.description}
                </p>
                <ul className="space-y-3">
                  {currentTab.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2 text-white/65 text-sm"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-teal mt-1.5 flex-shrink-0" />
                      {bullet}
                    </li>
                  ))}
                </ul>
                <a
                  href="#appointment"
                  className="inline-block text-teal text-sm font-medium mt-6 hover:underline"
                >
                  Find a Location →
                </a>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right — Visual panel */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="bg-navy-mid rounded-2xl p-8 relative overflow-hidden"
          >
            {/* SVG Map illustration */}
            <div className="relative h-[300px]">
              <svg
                viewBox="0 0 400 280"
                className="w-full h-full"
                fill="none"
              >
                {/* Grid lines */}
                {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                  <line
                    key={`h${i}`}
                    x1="0"
                    y1={i * 40 + 20}
                    x2="400"
                    y2={i * 40 + 20}
                    stroke="rgba(255,255,255,0.05)"
                    strokeWidth="1"
                  />
                ))}
                {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                  <line
                    key={`v${i}`}
                    x1={i * 50}
                    y1="0"
                    x2={i * 50}
                    y2="280"
                    stroke="rgba(255,255,255,0.05)"
                    strokeWidth="1"
                  />
                ))}

                {/* Location dots */}
                {[
                  { cx: 120, cy: 80 },
                  { cx: 200, cy: 60 },
                  { cx: 280, cy: 100 },
                  { cx: 150, cy: 160 },
                  { cx: 250, cy: 140 },
                  { cx: 100, cy: 200 },
                  { cx: 300, cy: 200 },
                  { cx: 200, cy: 220 },
                ].map((dot, i) => (
                  <g key={i}>
                    <circle
                      cx={dot.cx}
                      cy={dot.cy}
                      r="4"
                      fill="#4FC4CF"
                      className="animate-pulse-slow"
                      style={{ animationDelay: `${i * 0.3}s` }}
                    />
                    <circle
                      cx={dot.cx}
                      cy={dot.cy}
                      r="8"
                      fill="none"
                      stroke="#4FC4CF"
                      strokeWidth="1"
                      opacity="0.3"
                    />
                  </g>
                ))}
              </svg>
            </div>

            {/* Trust badge */}
            <div className="bg-teal/10 border border-teal/20 rounded-xl p-4 mt-4 flex items-center gap-3">
              <span className="text-teal text-xl">🛡️</span>
              <p className="text-white/70 text-sm">
                #1 Rated Cardiologist — US Health Report 2024
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
