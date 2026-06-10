"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const formats = [
  {
    id: "5K LOOP",
    desc: "SINGLE LAP / TURIA RIVERBED / FLAT & FAST",
    pace: "TARGET: SUB-20",
    slots: "50 SLOTS",
  },
  {
    id: "10K DOUBLE",
    desc: "DOUBLE LAP / L'HORTA PERIMETER / MIXED TERRAIN",
    pace: "TARGET: SUB-42",
    slots: "30 SLOTS",
  },
  {
    id: "CREW CLASH",
    desc: "4-PERSON RELAY / 4×2.5K / FASTEST TOTAL TIME WINS",
    pace: "TARGET: GLORY",
    slots: "12 CREWS",
  },
];

export default function Format() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-32 px-4 md:px-12">
      <motion.h2
        initial={{ opacity: 0, x: -60 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="font-display text-5xl md:text-7xl uppercase font-bold tracking-tighter mb-16 text-foreground"
      >
        The Format
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-concrete-light">
        {formats.map((f, i) => (
          <motion.div
            key={f.id}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.2, duration: 0.5 }}
            className="border border-concrete-light p-6 md:p-8 flex flex-col gap-4 group hover:bg-accent/5 transition-colors"
          >
            {/* Receipt-style header */}
            <div className="flex justify-between items-start border-b border-dashed border-concrete-light pb-3">
              <span className="font-mono text-xs text-concrete-light">
                ──────────────────
              </span>
              <span className="font-mono text-xs text-concrete-light">
                #{String(i + 1).padStart(3, "0")}
              </span>
            </div>

            <h3 className="font-display text-3xl md:text-4xl font-bold uppercase tracking-tight text-accent group-hover:text-accent-alt transition-colors">
              {f.id}
            </h3>

            <p className="font-mono text-xs leading-relaxed text-foreground/70 uppercase">
              {f.desc}
            </p>

            <div className="mt-auto pt-4 border-t border-dashed border-concrete-light flex justify-between">
              <span className="font-mono text-[10px] text-accent uppercase">
                {f.pace}
              </span>
              <span className="font-mono text-[10px] text-foreground/40 uppercase">
                {f.slots}
              </span>
            </div>

            <div className="font-mono text-[10px] text-concrete-light text-center">
              ════════════════════
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
