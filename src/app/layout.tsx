// src/app/layout.tsx
import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dr. Sarah Ahmed — Board Certified Cardiologist",
  description:
    "Expert cardiac care in Karachi. Book appointments for checkups, echocardiography, stress testing, and virtual consultations.",
  keywords:
    "cardiologist Karachi, heart doctor, cardiac care, Dr Sarah Ahmed",
  openGraph: {
    title: "Dr. Sarah Ahmed — Board Certified Cardiologist",
    description:
      "Expert cardiac care in Karachi. Book appointments for checkups, echocardiography, stress testing, and virtual consultations.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${dmSans.variable} font-sans bg-white antialiased`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
