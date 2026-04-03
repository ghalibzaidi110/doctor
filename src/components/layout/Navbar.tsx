// src/components/layout/Navbar.tsx
"use client";

import { useScrollPosition } from "@/hooks/useScrollPosition";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useMobileMenu } from "@/hooks/useMobileMenu";
import { navLinks } from "@/constants/navigation";
import Button from "@/components/ui/Button";
import { FiMenu, FiX, FiPhone } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";

export default function Navbar() {
  const scrollY = useScrollPosition();
  const activeSection = useActiveSection();
  const { isOpen, close, toggle } = useMobileMenu();
  const isScrolled = scrollY > 80;

  return (
    <>
      <nav
        className={clsx(
          "fixed top-0 left-0 right-0 z-40 transition-all duration-500",
          isScrolled
            ? "bg-navy/95 backdrop-blur-md shadow-lg"
            : "bg-transparent"
        )}
      >
        <div className="container-max flex items-center justify-between py-4 px-5 lg:px-16">
          {/* Logo */}
          <a href="#hero" className="font-display text-xl text-white">
            Dr.<span className="text-teal">Care</span>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={clsx(
                  "text-sm transition-colors duration-300",
                  activeSection === link.href.replace("#", "")
                    ? "text-teal"
                    : "text-white/70 hover:text-white"
                )}
              >
                {link.label}
                {activeSection === link.href.replace("#", "") && (
                  <motion.div
                    layoutId="activeNav"
                    className="h-[2px] bg-teal mt-1 rounded-full"
                  />
                )}
              </a>
            ))}
          </div>

          {/* Desktop Right */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+923001234567"
              className="flex items-center gap-2 text-white/70 text-sm hover:text-white transition-colors"
            >
              <FiPhone className="text-teal" />
              +92 300 123 4567
            </a>
            <Button variant="teal" size="sm" href="#appointment">
              Book Appointment
            </Button>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={toggle}
            className="lg:hidden text-white text-2xl z-50"
            aria-label="Toggle menu"
          >
            {isOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-0 bg-navy/[0.98] z-50 flex flex-col items-center justify-center gap-8"
          >
            <button
              onClick={close}
              className="absolute top-6 right-6 text-white text-2xl"
              aria-label="Close menu"
            >
              <FiX />
            </button>
            {navLinks.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={close}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i }}
                className={clsx(
                  "text-2xl font-display transition-colors",
                  activeSection === link.href.replace("#", "")
                    ? "text-teal"
                    : "text-white/70"
                )}
              >
                {link.label}
              </motion.a>
            ))}
            <Button variant="teal" size="lg" href="#appointment" onClick={close}>
              Book Appointment
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
