// src/sections/TestimonialsSection.tsx
"use client";

import { motion } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import SectionHeading from "@/components/ui/SectionHeading";
import { testimonials } from "@/constants/testimonials";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-navy section-padding">
      <div className="container-max">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <SectionLabel dark>Testimonials</SectionLabel>
          <SectionHeading dark>
            What Our Patients Say
          </SectionHeading>
          <p className="text-white/50 text-sm leading-7">
            Hear from real patients about their experience with Dr. Sarah Ahmed
            and our cardiac care team.
          </p>
        </div>

        {/* Swiper */}
        <div className="relative">
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            slidesPerView={1}
            spaceBetween={20}
            autoplay={{ delay: 4000, pauseOnMouseEnter: true }}
            loop={true}
            pagination={{ clickable: true }}
            navigation={{
              prevEl: ".swiper-prev",
              nextEl: ".swiper-next",
            }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-14"
          >
            {testimonials.map((t) => (
              <SwiperSlide key={t.id}>
                <div className="bg-white/[0.04] rounded-2xl p-6 border border-white/[0.09] h-full relative">
                  {/* Quote mark */}
                  <span className="absolute top-4 right-4 text-5xl text-teal/15 font-display leading-none">
                    &ldquo;
                  </span>

                  {/* Stars */}
                  <div className="text-gold text-sm">
                    {"★".repeat(t.rating)}
                  </div>

                  {/* Quote */}
                  <p className="italic text-white/65 text-sm leading-7 mt-3">
                    &ldquo;{t.quote}&rdquo;
                  </p>

                  {/* Patient row */}
                  <div className="flex items-center gap-3 mt-5 pt-4 border-t border-white/[0.08]">
                    <div className="w-8 h-8 rounded-full bg-teal flex items-center justify-center text-navy text-xs font-medium">
                      {t.initials}
                    </div>
                    <div>
                      <p className="text-white text-xs font-medium">
                        {t.name}
                      </p>
                      <p className="text-white/40 text-xs">{t.treatment}</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom navigation */}
          <div className="flex justify-center gap-3 mt-6">
            <button
              className="swiper-prev w-10 h-10 rounded-full border border-teal/30 text-teal flex items-center justify-center hover:bg-teal hover:text-navy transition-all"
              aria-label="Previous slide"
            >
              <FiChevronLeft size={18} />
            </button>
            <button
              className="swiper-next w-10 h-10 rounded-full border border-teal/30 text-teal flex items-center justify-center hover:bg-teal hover:text-navy transition-all"
              aria-label="Next slide"
            >
              <FiChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
