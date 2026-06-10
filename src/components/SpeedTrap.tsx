"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function SpeedTrap() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, margin: "-50px" });

  return (
    <section
      ref={ref}
      className="relative py-32 px-4 md:px-12 overflow-hidden"
    >
      {/* Strobe background */}
      {inView && (
        <div className="absolute inset-0 bg-accent animate-strobe pointer-events-none" />
      )}

      <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, rotate: -2, scale: 0.9 }}
          animate={inView ? { opacity: 1, rotate: 0, scale: 1 } : {}}
          transition={{ type: "spring", stiffness: 150, damping: 15 }}
        >
          <h2 className="font-display text-6xl md:text-[10vw] uppercase font-bold tracking-tighter text-accent leading-none">
            SPEED
          </h2>
          <h2 className="font-display text-6xl md:text-[10vw] uppercase font-bold tracking-tighter text-foreground leading-none -mt-2 md:-mt-4 ml-[10vw]">
            TRAP
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-12 md:mt-16 max-w-xl ml-auto"
        >
          <div className="border border-accent p-6 md:p-8 bg-background/80 backdrop-blur-sm">
            <div className="flex items-baseline gap-4 mb-4">
              <span className="font-display text-5xl md:text-7xl font-bold text-accent">
                200M
              </span>
              <span className="font-mono text-xs text-foreground/60 uppercase">
                All-out sprint
              </span>
            </div>

            <div className="font-mono text-xs text-foreground/70 space-y-2 uppercase leading-relaxed">
              <p>▸ TIMED INDIVIDUALLY</p>
              <p>▸ FASTEST TIME = PODIUM BRAGGING RIGHTS</p>
              <p>▸ RADAR GUN ON-SITE</p>
              <p>▸ YOUR MAX SPEED — DISPLAYED LIVE</p>
            </div>

            <div className="mt-6 pt-4 border-t border-concrete-light">
              <p className="font-mono text-[10px] text-accent-alt animate-flicker">
                [ WARNING: LACTIC ACID GUARANTEED ]
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
