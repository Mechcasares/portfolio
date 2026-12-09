"use client";

import { motion, useScroll, useTransform } from "motion/react";

/** Full bleed kraft paper behind the hero. Its color shifts from yellow to pink as you scroll, then fades into the page. */
export function HeroBg() {
  const { scrollY } = useScroll();
  const backgroundColor = useTransform(scrollY, [0, 320, 700], ["#fdd57a", "#f4b6c6", "rgba(252,243,234,0)"]);
  return <motion.div className="hero-bg" style={{ backgroundColor }} aria-hidden="true" />;
}
