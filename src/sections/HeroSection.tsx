// src/sections/HeroSection.tsx
"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { heroStats } from "@/constants/stats";
import { doctorInfo } from "@/constants/doctor";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen bg-navy overflow-hidden flex items-center"
    >
      {/* Background visual layers */}
      {/* Diagonal right panel */}
      <div
        className="absolute right-0 top-0 w-[45%] h-full bg-navy-mid hidden lg:block"
        style={{ clipPath: "polygon(15% 0, 100% 0, 100% 100%, 0% 100%)" }}
      />

      {/* Glowing circles */}
      <div className="absolute top-20 right-32 w-[300px] h-[300px] rounded-full bg-teal/5 blur-3xl" />
      <div className="absolute bottom-20 left-1/3 w-[180px] h-[180px] rounded-full bg-teal/5 blur-2xl" />

      {/* Dot grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #4FC4CF 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      />

      {/* Floating particles */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full bg-teal/20 animate-float"
          style={{
            top: `${15 + i * 15}%`,
            left: `${10 + i * 16}%`,
            animationDelay: `${i * 0.8}s`,
          }}
        />
      ))}

      <div className="container-max w-full px-5 lg:px-16 relative z-10">
        <div className="flex flex-col lg:flex-row items-center lg:items-stretch min-h-screen py-24 lg:py-0">
          {/* Left content */}
          <div className="flex flex-col justify-center lg:w-[55%] text-center lg:text-left">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 border border-teal/30 text-teal text-xs px-4 py-2 rounded-full">
                <span className="w-2 h-2 rounded-full bg-teal animate-pulse-slow" />
                Accepting New Patients
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="font-display text-4xl lg:text-6xl mt-6 text-white"
            >
              Your Health,
            </motion.h1>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="font-display text-4xl lg:text-6xl text-teal italic"
            >
              Our Commitment
            </motion.h1>

            {/* Doctor details */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="text-white/70 text-sm mt-4 font-medium"
            >
              {doctorInfo.name} — {doctorInfo.specialty}
            </motion.p>

            {/* Subparagraph */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="text-white/50 text-sm mt-3 max-w-md mx-auto lg:mx-0 leading-7"
            >
              {doctorInfo.bio1}
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              className="flex flex-col sm:flex-row items-center gap-4 mt-8"
            >
              <Button variant="teal" size="lg" href="#appointment">
                Book Appointment
              </Button>
              <Button variant="outline" size="lg" href="#about">
                ▶ Watch My Story
              </Button>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.6 }}
              className="flex items-center justify-center lg:justify-start gap-6 mt-10"
            >
              {heroStats.map((stat, index) => (
                <div key={stat.label} className="flex items-center gap-6">
                  <div className="text-center lg:text-left">
                    <AnimatedCounter
                      value={stat.value}
                      suffix={stat.suffix}
                    />
                    <p className="text-white/45 text-xs mt-1">{stat.label}</p>
                  </div>
                  {index < heroStats.length - 1 && (
                    <div className="w-px h-10 bg-white/15" />
                  )}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right content — Doctor image panel */}
          <div className="hidden lg:flex lg:w-[45%] items-end justify-center relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 1 }}
              className="relative w-[380px]"
            >
              {/* Image container */}
              <div className="bg-navy-mid rounded-t-[200px] overflow-hidden h-[480px] flex items-end justify-center">
                <div className="w-full h-full bg-gradient-to-b from-teal/10 to-navy-mid flex items-center justify-center">
                  <span className="text-[120px] opacity-20">🩺</span>
                </div>
              </div>

              {/* Rating badge */}
              <div className="absolute top-4 right-4 bg-teal text-navy text-xs font-medium px-3 py-1.5 rounded-full">
                ★ 4.9 Rating
              </div>

              {/* Floating card */}
              <div className="absolute bottom-4 left-4 right-4 bg-navy/85 border border-teal/25 rounded-xl p-4 backdrop-blur-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-teal flex items-center justify-center text-navy text-sm font-bold">
                    SA
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium">
                      {doctorInfo.name}
                    </p>
                    <p className="text-white/50 text-xs">
                      {doctorInfo.specialty}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
