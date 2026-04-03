// src/constants/doctor.ts
import { DoctorInfo } from "@/types";

export const doctorInfo: DoctorInfo = {
  name: "Dr. Sarah Ahmed",
  title: "MD, FACC",
  specialty: "Board Certified Cardiologist",
  tagline: "Your Health, Our Commitment",
  bio1: `With over 15 years of dedicated practice in cardiology, Dr. Ahmed combines cutting-edge medical technology with a deeply personal approach to patient care. She believes every patient deserves not just treatment, but true understanding and ongoing support.`,
  bio2: `She has been recognized by the American College of Cardiology, received the Excellence in Patient Care award three consecutive years, and has published over 50 peer-reviewed research papers in leading cardiac journals worldwide.`,
  education: [
    { degree: "MBBS", institution: "Aga Khan University Hospital", year: "2005" },
    { degree: "MD Cardiology Residency", institution: "Johns Hopkins Hospital", year: "2010" },
    { degree: "Cardiology Fellowship", institution: "Cleveland Clinic", year: "2012" },
    { degree: "Private Practice", institution: "Cardiac Care Center, Karachi", year: "2013 – Present" },
  ],
  affiliations: ["FACC", "AHA Member", "ISO Certified", "Board Certified"],
};
