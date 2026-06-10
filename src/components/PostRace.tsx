"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const items = [
  { title: "SMASH BURGERS", sub: "POST-RACE FUEL" },
  { title: "FLASH TATTOOS", sub: "INK YOUR SPLIT" },
  { title: "SPECIALTY MATCHA", sub: "CEREMONIAL GRADE" },
  { title: "DJ SET", sub: "UNTIL MIDNIGHT" },
];

export default function PostRace() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-32 px-4 md:px-12">
      <motion.h2
        initial={{ opacity: 0, x: 60 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="font-display text-5xl md:text-7xl uppercase font-bold tracking-tighter mb-4 text-foreground text-right"
      >
        The Third Half
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.3 }}
        className="font-mono text-xs text-concrete-light uppercase tracking-widest mb-16 text-right"
      >
        Post-race is not optional
      </motion.p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 30, rotate: i % 2 === 0 ? -1 : 1 }}
            animate={
              inView ? { opacity: 1, y: 0, rotate: 0 } : {}
            }
            transition={{ delay: 0.2 + i * 0.15, type: "spring", stiffness: 120 }}
            className="group relative border-2 border-concrete-light p-6 md:p-8 hover:border-accent transition-colors duration-200"
            style={{ borderStyle: "solid", borderImage: "none" }}
          >
            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-accent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-accent opacity-0 group-hover:opacity-100 transition-opacity" />

            <h3 className="font-display text-2xl md:text-3xl font-bold uppercase tracking-tight text-foreground group-hover:text-accent transition-colors">
              {item.title}
            </h3>
            <p className="font-mono text-[10px] text-foreground/40 uppercase mt-2 tracking-wider">
              {item.sub}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
