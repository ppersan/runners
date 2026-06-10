"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

function useCountdown(targetDate: Date) {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft(targetDate));

  function getTimeLeft(target: Date) {
    const now = new Date();
    const diff = target.getTime() - now.getTime();
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  }

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(getTimeLeft(targetDate)), 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  return timeLeft;
}

const glitchVariants = {
  hidden: { opacity: 0, y: 80, skewX: -10 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    skewX: 0,
    transition: {
      delay: i * 0.15,
      type: "spring" as const,
      stiffness: 200,
      damping: 12,
    },
  }),
};

export default function Hero() {
  const target = new Date();
  target.setDate(target.getDate() + ((7 - target.getDay()) % 7 || 7));
  target.setHours(20, 0, 0, 0);

  const { days, hours, minutes, seconds } = useCountdown(target);

  const titleWords = ["L'HORTA", "DROP", "001"];

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden">
      {/* Glitch ghost layers */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <h1
          className="font-display text-[12vw] font-bold uppercase tracking-tighter text-accent/20 animate-glitch-1"
          aria-hidden
        >
          L&apos;HORTA DROP 001
        </h1>
      </div>
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <h1
          className="font-display text-[12vw] font-bold uppercase tracking-tighter text-accent-alt/20 animate-glitch-2"
          aria-hidden
        >
          L&apos;HORTA DROP 001
        </h1>
      </div>

      {/* Main title */}
      <div className="relative z-10 flex flex-col items-center gap-6">
        <div className="flex flex-wrap justify-center gap-x-[3vw]">
          {titleWords.map((word, i) => (
            <motion.span
              key={word}
              custom={i}
              initial="hidden"
              animate="visible"
              variants={glitchVariants}
              className="font-display text-[14vw] md:text-[12vw] font-bold uppercase tracking-tighter text-foreground leading-none"
            >
              {word}
            </motion.span>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.5em" }}
          animate={{ opacity: 1, letterSpacing: "0.3em" }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-sm md:text-base uppercase tracking-[0.3em] text-accent font-mono"
        >
          Outrun the City
        </motion.p>

        {/* Countdown */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, type: "spring", stiffness: 100 }}
          className="mt-8 flex gap-4 md:gap-8"
        >
          {[
            { label: "DAYS", value: days },
            { label: "HRS", value: hours },
            { label: "MIN", value: minutes },
            { label: "SEC", value: seconds },
          ].map((unit) => (
            <div key={unit.label} className="flex flex-col items-center">
              <span className="font-mono text-3xl md:text-5xl font-bold text-accent animate-countdown-pulse tabular-nums">
                {String(unit.value).padStart(2, "0")}
              </span>
              <span className="text-[10px] md:text-xs uppercase tracking-widest text-concrete-light mt-1">
                {unit.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-px h-16 bg-gradient-to-b from-accent to-transparent mx-auto" />
        <p className="text-[10px] uppercase tracking-widest text-concrete-light mt-2">
          Scroll
        </p>
      </motion.div>
    </section>
  );
}
