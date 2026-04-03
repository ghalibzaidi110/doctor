// src/constants/services.ts
import { Service } from "@/types";

export const services: Service[] = [
  {
    id: "cardiac-checkup",
    icon: "\u2764\uFE0F",
    name: "Cardiac Checkup",
    description:
      "Full cardiovascular evaluation including ECG, blood pressure monitoring, and comprehensive lab work.",
    category: "diagnostic",
    accentColor: "#4FC4CF",
  },
  {
    id: "echocardiography",
    icon: "\uD83D\uDD2C",
    name: "Echocardiography",
    description:
      "Advanced ultrasound imaging to assess heart structure, chambers, valves, and blood flow patterns.",
    category: "diagnostic",
    accentColor: "#378ADD",
  },
  {
    id: "stress-testing",
    icon: "\uD83C\uDFC3",
    name: "Stress Testing",
    description:
      "Exercise or pharmacological stress tests to evaluate heart performance under controlled conditions.",
    category: "diagnostic",
    accentColor: "#EF9F27",
  },
  {
    id: "hypertension",
    icon: "\uD83D\uDC8A",
    name: "Hypertension Management",
    description:
      "Personalized blood pressure management combining medication, lifestyle, and dietary guidance.",
    category: "treatment",
    accentColor: "#D85A30",
  },
  {
    id: "preventive",
    icon: "\uD83E\uDDEC",
    name: "Preventive Cardiology",
    description:
      "Risk factor assessment and early intervention strategies to protect your long-term heart health.",
    category: "preventive",
    accentColor: "#639922",
  },
  {
    id: "virtual",
    icon: "\uD83D\uDCBB",
    name: "Virtual Consultation",
    description:
      "Secure, HIPAA-compliant video consultations from the comfort and convenience of your own home.",
    category: "virtual",
    accentColor: "#7F77DD",
  },
];

export const serviceCategories = [
  "All",
  "Diagnostic",
  "Treatment",
  "Preventive",
  "Virtual",
];
