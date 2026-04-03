// src/components/ui/AnimatedCounter.tsx
"use client";

import CountUp from "react-countup";

interface AnimatedCounterProps {
  value: number;
  suffix: string;
  duration?: number;
}

export default function AnimatedCounter({
  value,
  suffix,
  duration = 2.5,
}: AnimatedCounterProps) {
  return (
    <span className="font-display text-teal text-3xl lg:text-4xl">
      <CountUp
        end={value}
        suffix={suffix}
        duration={duration}
        enableScrollSpy
        scrollSpyOnce
      />
    </span>
  );
}
