// src/sections/AppointmentSection.tsx
"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import SectionHeading from "@/components/ui/SectionHeading";
import { services } from "@/constants/services";
import { FiPhone, FiMail, FiMapPin, FiClock } from "react-icons/fi";

const contactItems = [
  { icon: FiPhone, label: "Phone", value: "+92 300 123 4567" },
  { icon: FiMail, label: "Email", value: "dr.ahmed@cardiaccare.com" },
  { icon: FiMapPin, label: "Address", value: "Cardiac Care Center, Clifton, Karachi" },
  { icon: FiClock, label: "Hours", value: "Mon – Sat, 9:00 AM – 6:00 PM" },
];

const inputClass =
  "w-full border border-black/[0.12] rounded-xl px-4 py-3 text-sm font-sans text-navy focus:border-teal focus:ring-2 focus:ring-teal/15 outline-none transition-all bg-white";

export default function AppointmentSection() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    time: "",
    service: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="appointment" className="bg-white section-padding">
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left — Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
          >
            <SectionLabel>Get In Touch</SectionLabel>
            <SectionHeading>
              Book Your Consultation Today
            </SectionHeading>
            <p className="text-gray-500 text-sm leading-7 mb-8">
              Take the first step towards better heart health. Our team is ready
              to assist you with scheduling and any questions you may have.
            </p>

            {/* Contact items */}
            <div className="flex flex-col gap-4 mb-8">
              {contactItems.map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-teal/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <item.icon className="text-teal" size={16} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">{item.label}</p>
                    <p className="text-sm font-medium text-navy">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* WhatsApp button */}
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "923001234567"}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-500 text-white rounded-full px-6 py-3 text-sm font-medium hover:bg-green-600 transition-colors"
            >
              💬 Chat on WhatsApp
            </a>

            {/* Map placeholder */}
            <div className="bg-teal/10 rounded-xl h-44 flex flex-col items-center justify-center text-teal/60 mt-6">
              <span className="text-3xl mb-2">📍</span>
              <a
                href={process.env.NEXT_PUBLIC_GOOGLE_MAPS_URL || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal text-sm font-medium hover:underline"
              >
                View on Google Maps →
              </a>
            </div>
          </motion.div>

          {/* Right — Form card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="bg-gray-50 rounded-2xl p-8 border border-black/[0.08]"
          >
            {submitted ? (
              /* Success state */
              <div className="bg-teal/10 rounded-xl p-8 text-center">
                <span className="text-5xl block mb-4">✅</span>
                <h3 className="font-display text-xl text-navy mb-2">
                  Thank You!
                </h3>
                <p className="text-gray-500 text-sm">
                  Your appointment request has been received.
                  <br />
                  We&apos;ll contact you within 24 hours.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: "",
                      phone: "",
                      email: "",
                      date: "",
                      time: "",
                      service: "",
                      message: "",
                    });
                  }}
                  className="text-teal text-sm font-medium mt-4 hover:underline"
                >
                  Book Another Appointment
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-navy font-medium text-base mb-6">
                  Request an Appointment
                </h3>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="name"
                      placeholder="Full Name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className={inputClass}
                    />
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone Number"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>

                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className={inputClass}
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="date"
                      name="date"
                      required
                      value={formData.date}
                      onChange={handleChange}
                      className={inputClass}
                    />
                    <select
                      name="time"
                      required
                      value={formData.time}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value="">Select Time</option>
                      <option value="9:00 AM">9:00 AM</option>
                      <option value="10:00 AM">10:00 AM</option>
                      <option value="11:00 AM">11:00 AM</option>
                      <option value="12:00 PM">12:00 PM</option>
                      <option value="2:00 PM">2:00 PM</option>
                      <option value="3:00 PM">3:00 PM</option>
                      <option value="4:00 PM">4:00 PM</option>
                      <option value="5:00 PM">5:00 PM</option>
                    </select>
                  </div>

                  <select
                    name="service"
                    required
                    value={formData.service}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="">Select Service</option>
                    {services.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>

                  <textarea
                    name="message"
                    placeholder="Your Message (optional)"
                    rows={3}
                    value={formData.message}
                    onChange={handleChange}
                    className={inputClass + " resize-none"}
                  />

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-navy text-white rounded-xl py-4 text-sm font-medium hover:bg-teal hover:text-navy transition-all duration-300"
                  >
                    Request Appointment
                  </motion.button>

                  <p className="text-center text-xs text-gray-400 mt-3">
                    🔒 Your information is 100% confidential and secure
                  </p>
                </form>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
