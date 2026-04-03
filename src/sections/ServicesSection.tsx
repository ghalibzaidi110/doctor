// src/sections/ServicesSection.tsx
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import SectionHeading from "@/components/ui/SectionHeading";
import { services, serviceCategories } from "@/constants/services";
import clsx from "clsx";

export default function ServicesSection() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredServices =
    activeFilter === "All"
      ? services
      : services.filter(
          (s) => s.category.toLowerCase() === activeFilter.toLowerCase()
        );

  return (
    <section id="services" className="bg-off-white section-padding">
      <div className="container-max">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <SectionLabel>Our Services</SectionLabel>
          <SectionHeading>
            Comprehensive Cardiac Care Services
          </SectionHeading>
          <p className="text-gray-500 text-sm leading-7">
            From routine checkups to advanced diagnostics, we offer a full
            spectrum of cardiology services tailored to your needs.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {serviceCategories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={clsx(
                "px-5 py-2 rounded-full text-sm transition-all duration-300",
                activeFilter === cat
                  ? "bg-teal text-navy font-medium"
                  : "border border-navy/20 text-navy/60 hover:border-navy/40"
              )}
              whileTap={{ scale: 0.95 }}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Service grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service) => (
              <motion.div
                key={service.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                whileHover={{
                  y: -6,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.06)",
                }}
                className="bg-white rounded-2xl overflow-hidden border border-black/[0.07]"
              >
                {/* Top accent bar */}
                <div
                  className="h-1 w-full"
                  style={{ backgroundColor: service.accentColor }}
                />
                <div className="p-6">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
                    style={{
                      backgroundColor: `${service.accentColor}15`,
                    }}
                  >
                    {service.icon}
                  </div>
                  <h3 className="font-medium text-navy text-base mt-3">
                    {service.name}
                  </h3>
                  <p className="text-sm text-gray-500 mt-2 leading-6">
                    {service.description}
                  </p>
                  <a
                    href="#appointment"
                    className="inline-block text-sm font-medium mt-4 transition-colors"
                    style={{ color: service.accentColor }}
                  >
                    Learn More →
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
