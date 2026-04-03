// src/components/layout/Footer.tsx
"use client";

import { navLinks } from "@/constants/navigation";
import { services } from "@/constants/services";
import { useScrollPosition } from "@/hooks/useScrollPosition";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaYoutube,
} from "react-icons/fa";
import { FiArrowUp, FiPhone, FiMail, FiMapPin, FiClock } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

const socialLinks = [
  { icon: FaFacebook, href: "#", label: "Facebook" },
  { icon: FaInstagram, href: "#", label: "Instagram" },
  { icon: FaLinkedin, href: "#", label: "LinkedIn" },
  { icon: FaYoutube, href: "#", label: "YouTube" },
];

export default function Footer() {
  const scrollY = useScrollPosition();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <footer className="bg-navy-deep text-white/60">
        <div className="container-max section-padding">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            {/* Col 1 — Brand */}
            <div>
              <a href="#hero" className="font-display text-xl text-white">
                Dr.<span className="text-teal">Care</span>
              </a>
              <p className="text-sm mt-4 leading-6">
                Expert cardiac care with a personal touch. Your heart health is
                our priority.
              </p>
              <div className="flex gap-3 mt-6">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/50 hover:bg-teal hover:text-navy hover:border-teal transition-all duration-300"
                  >
                    <social.icon size={14} />
                  </a>
                ))}
              </div>
            </div>

            {/* Col 2 — Quick Links */}
            <div>
              <h4 className="text-white font-medium text-sm mb-5">
                Quick Links
              </h4>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm hover:text-teal transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3 — Services */}
            <div>
              <h4 className="text-white font-medium text-sm mb-5">
                Services
              </h4>
              <ul className="space-y-3">
                {services.map((service) => (
                  <li key={service.id}>
                    <a
                      href="#services"
                      className="text-sm hover:text-teal transition-colors duration-300"
                    >
                      {service.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 4 — Contact */}
            <div>
              <h4 className="text-white font-medium text-sm mb-5">Contact</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <FiPhone className="text-teal mt-0.5 flex-shrink-0" size={14} />
                  <span className="text-sm">+92 300 123 4567</span>
                </li>
                <li className="flex items-start gap-3">
                  <FiMail className="text-teal mt-0.5 flex-shrink-0" size={14} />
                  <span className="text-sm">dr.ahmed@cardiaccare.com</span>
                </li>
                <li className="flex items-start gap-3">
                  <FiMapPin className="text-teal mt-0.5 flex-shrink-0" size={14} />
                  <span className="text-sm">
                    Cardiac Care Center, Clifton, Karachi
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <FiClock className="text-teal mt-0.5 flex-shrink-0" size={14} />
                  <span className="text-sm">Mon – Sat, 9:00 AM – 6:00 PM</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-white/[0.08] mt-12 pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
              <p>&copy; 2025 Dr. Sarah Ahmed. All rights reserved.</p>
              <div className="flex gap-6">
                <a href="#" className="hover:text-teal transition-colors">
                  Privacy Policy
                </a>
                <a href="#" className="hover:text-teal transition-colors">
                  Terms of Service
                </a>
              </div>
              <p className="text-white/40">
                Made with ❤ for better health
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Back to Top */}
      <AnimatePresence>
        {scrollY > 300 && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-50 w-11 h-11 rounded-full bg-teal text-navy flex items-center justify-center shadow-lg hover:bg-white transition-colors duration-300"
            aria-label="Back to top"
          >
            <FiArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
