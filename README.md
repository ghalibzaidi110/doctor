# Dr. Sarah Ahmed — Cardiologist Landing Page

## Tech Stack
Next.js 14, TypeScript, Tailwind CSS, Framer Motion

## Getting Started

```bash
git clone <repo-url>
cd doctor-landing
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Install Dependencies

```bash
npm install framer-motion react-countup swiper react-icons clsx
```

## Folder Structure

```
doctor-landing/
├── public/images/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── ui/ (Button, SectionLabel, SectionHeading, Badge, AnimatedCounter)
│   │   └── layout/ (Navbar, Footer)
│   ├── sections/ (Hero, QuickCards, About, Services, WhyChoose, HowItWorks, Testimonials, Awards, Blog, Appointment)
│   ├── constants/ (doctor, stats, services, testimonials, navigation, howItWorks, whyChoose, blog, awards)
│   ├── types/
│   └── hooks/ (useScrollPosition, useActiveSection, useMobileMenu)
├── tailwind.config.ts
├── next.config.mjs
└── tsconfig.json
```

## Customization

- Doctor info: `src/constants/doctor.ts`
- Services: `src/constants/services.ts`
- Colors: `tailwind.config.ts` → `theme.extend.colors`

## Environment Variables (.env.local)

```
NEXT_PUBLIC_WHATSAPP_NUMBER=923001234567
NEXT_PUBLIC_GOOGLE_MAPS_URL=https://maps.google.com
```

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new).
