"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

export default function CTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [hovered, setHovered] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section
      ref={ref}
      className="relative py-32 px-4 md:px-12 flex flex-col items-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="max-w-2xl w-full text-center"
      >
        <h2 className="font-display text-5xl md:text-7xl uppercase font-bold tracking-tighter text-foreground leading-tight">
          Secure Your Spot
          <br />
          <span className="text-accent">Or Stay Slow.</span>
        </h2>

        <p className="font-mono text-xs text-foreground/50 uppercase tracking-widest mt-6">
          Registrations drop Sunday 20:00
        </p>

        {!submitted ? (
          <form
            onSubmit={handleSubmit}
            className="mt-12 flex flex-col sm:flex-row gap-3 w-full max-w-md mx-auto"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="YOUR@EMAIL.COM"
              className="flex-1 bg-transparent border-2 border-concrete-light px-4 py-3 font-mono text-sm text-foreground uppercase tracking-wider placeholder:text-concrete-light focus:outline-none focus:border-accent transition-colors"
            />
            <button
              type="submit"
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              className="relative overflow-hidden border-2 border-accent px-6 py-3 font-mono text-sm font-bold uppercase tracking-wider text-background bg-accent hover:skew-x-[-2deg] hover:scale-105 transition-all duration-150"
            >
              {hovered ? (
                <span className="flex whitespace-nowrap">
                  <span className="animate-marquee">
                    JOIN THE CREW&nbsp;&nbsp;/&nbsp;&nbsp;JOIN THE
                    CREW&nbsp;&nbsp;/&nbsp;&nbsp;
                  </span>
                </span>
              ) : (
                "JOIN"
              )}
            </button>
          </form>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-12 border-2 border-accent p-6 inline-block"
          >
            <p className="font-mono text-sm text-accent uppercase">
              ✓ YOU&apos;RE IN THE QUEUE
            </p>
            <p className="font-mono text-[10px] text-foreground/50 uppercase mt-2">
              CHECK YOUR INBOX SUNDAY 20:00
            </p>
          </motion.div>
        )}
      </motion.div>

      {/* Footer */}
      <div className="mt-32 w-full border-t border-concrete-light pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <span className="font-mono text-[10px] text-concrete-light uppercase">
          L&apos;HORTA RUN CREW — VALENCIA, ES
        </span>
        <span className="font-mono text-[10px] text-concrete-light uppercase">
          DROP 001 — 2026
        </span>
      </div>
    </section>
  );
}
