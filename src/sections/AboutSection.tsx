// src/sections/AboutSection.tsx
"use client";

import { motion } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import Button from "@/components/ui/Button";
import { aboutStats } from "@/constants/stats";
import { doctorInfo } from "@/constants/doctor";

export default function AboutSection() {
  return (
    <section id="about" className="bg-navy section-padding">
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-[40%_60%] gap-16 items-center">
          {/* Left — Image panel */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative aspect-[3/4] bg-navy-mid rounded-[20px] overflow-hidden">
              {/* Placeholder image */}
              <div className="w-full h-full bg-gradient-to-b from-teal/10 to-navy-mid flex items-center justify-center">
                <span className="text-[100px] opacity-20">👩‍⚕️</span>
              </div>

              {/* Decorative left bar */}
              <div className="absolute left-0 top-10 bottom-10 w-1 bg-teal rounded-full" />

              {/* Rating pill */}
              <div className="absolute top-4 right-4 bg-teal text-navy text-xs font-medium px-3 py-1.5 rounded-full">
                ★ 4.9 Rating
              </div>

              {/* Floating badge */}
              <div className="absolute bottom-4 left-4 right-4 bg-navy/85 border border-teal/25 rounded-xl p-3 backdrop-blur-sm">
                <p className="text-white text-xs font-medium">
                  15+ Years of Excellence
                </p>
                <p className="text-white/50 text-[10px] mt-0.5">
                  Trusted by 10,000+ patients
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right — Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <SectionLabel dark>About the Doctor</SectionLabel>
            <SectionHeading dark>
              Compassionate Care,
              <br />
              Expert Precision
            </SectionHeading>

            {/* Bio */}
            <p className="text-white/55 text-sm leading-7 mb-4">
              {doctorInfo.bio1}
            </p>
            <p className="text-white/55 text-sm leading-7 mb-8">
              {doctorInfo.bio2}
            </p>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {aboutStats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-navy-mid rounded-xl p-4 border border-white/[0.08]"
                >
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  <p className="text-white/45 text-xs mt-1">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Education timeline */}
            <div className="space-y-3 mb-6">
              {doctorInfo.education.map((item) => (
                <div key={item.degree} className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-teal mt-1.5 flex-shrink-0" />
                  <div>
                    <p className="text-white/80 text-sm font-medium">
                      {item.degree}
                    </p>
                    <p className="text-white/50 text-xs">
                      {item.institution} — {item.year}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Affiliation badges */}
            <div className="flex flex-wrap gap-2 mb-8">
              {doctorInfo.affiliations.map((aff) => (
                <span
                  key={aff}
                  className="inline-flex border border-teal/40 text-teal text-xs px-3 py-1 rounded-full"
                >
                  {aff}
                </span>
              ))}
            </div>

            <Button variant="outline" href="#">
              Download Full CV
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
