"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useNavigationMenu } from "@/components/layout/NavigationMenuContext";

export function HeroVinylDisc() {
  const { menuOpen } = useNavigationMenu();
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      className="hero-vinyl"
      initial={false}
      animate={menuOpen ? { opacity: 0, scale: 0.55, x: -24 } : { opacity: 1, scale: 1, x: 0 }}
      transition={shouldReduceMotion ? { duration: 0 } : { type: "spring", stiffness: 190, damping: 22 }}
    >
      <div className="hero-vinyl-rotor">
        <div className="hero-vinyl-grooves" />
        <div className="hero-vinyl-label"><span>HJ</span><i /></div>
      </div>
    </motion.div>
  );
}
