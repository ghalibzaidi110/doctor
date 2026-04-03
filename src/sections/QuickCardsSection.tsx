// src/sections/QuickCardsSection.tsx
"use client";

import { motion } from "framer-motion";

const cards = [
  {
    icon: "🏥",
    iconBg: "#4FC4CF",
    title: "Visit the Clinic",
    description:
      "Walk in to our modern Karachi clinic for comprehensive cardiac evaluations.",
    cta: "Get Directions",
  },
  {
    icon: "📞",
    iconBg: "#378ADD",
    title: "Call for Consultation",
    description:
      "Speak directly with our team to discuss symptoms or schedule a visit.",
    cta: "Call Now",
  },
  {
    icon: "💻",
    iconBg: "#7F77DD",
    title: "Virtual Appointment",
    description:
      "Book a secure video consultation from the comfort of your own home.",
    cta: "Book Online",
  },
];

export default function QuickCardsSection() {
  return (
    <section className="bg-off-white section-padding">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">
        {cards.map((card, index) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 * index }}
            whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(0,0,0,0.08)" }}
            className="bg-white rounded-2xl p-7 border border-black/[0.07] cursor-pointer"
          >
            <div
              className="w-[52px] h-[52px] rounded-[14px] flex items-center justify-center text-2xl"
              style={{ backgroundColor: `${card.iconBg}15` }}
            >
              {card.icon}
            </div>
            <h3 className="font-medium text-navy text-base mt-4">
              {card.title}
            </h3>
            <p className="text-sm text-gray-500 mt-2 mb-5 leading-6">
              {card.description}
            </p>
            <button
              className="text-sm font-medium rounded-xl border border-navy/15 px-4 py-2 text-navy hover:border-teal hover:text-teal transition-all duration-300"
            >
              {card.cta} →
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
