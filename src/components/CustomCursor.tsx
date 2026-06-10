"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);
    };
    const leave = () => setVisible(false);
    const enter = () => setVisible(true);

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseleave", leave);
    document.addEventListener("mouseenter", enter);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
      document.removeEventListener("mouseenter", enter);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <motion.div
      className="pointer-events-none fixed top-0 left-0 z-[10000] mix-blend-difference"
      animate={{ x: pos.x - 16, y: pos.y - 16 }}
      transition={{ type: "spring", stiffness: 500, damping: 28, mass: 0.5 }}
    >
      {/* Crosshair */}
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="6" stroke="#d4ff00" strokeWidth="1.5" />
        <line x1="16" y1="0" x2="16" y2="10" stroke="#d4ff00" strokeWidth="1" />
        <line x1="16" y1="22" x2="16" y2="32" stroke="#d4ff00" strokeWidth="1" />
        <line x1="0" y1="16" x2="10" y2="16" stroke="#d4ff00" strokeWidth="1" />
        <line x1="22" y1="16" x2="32" y2="16" stroke="#d4ff00" strokeWidth="1" />
        <circle cx="16" cy="16" r="2" fill="#d4ff00" />
      </svg>
    </motion.div>
  );
}
