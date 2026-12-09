"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";

// A pen line that starts as a tangle and ends in a hand. As you scroll, the hand pulls and the loops come undone.
function tanglePath(a: number) {
  const pts: string[] = [];
  const loops = 5;
  const steps = 120;
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * loops * Math.PI * 2;
    const k = (1 - i / steps) * a; // loops relax as they go, and as the hand pulls
    const x = 10 + i * 3.4 - 26 * k * Math.sin(t);
    const y = 42 - 28 * k * Math.cos(t) + Math.sin(i * 0.7) * 2 * k;
    pts.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  const endX = 10 + steps * 3.4;
  const pull = (1 - a) * 46;
  return `M${pts.join(" L")} C ${endX + 120} 44, ${endX + 360} 38, ${(990 + pull).toFixed(1)} 41`;
}

// Drawn around its grip: the thread ends inside the curled finger at (0, 0).
const HAND =
  "M-13 96 L-13 72 C-24 64 -30 46 -24 30 C-20 20 -14 14 -9 10 C-14 2 -10 -9 0 -9 C10 -9 13 2 8 9 C4 15 -4 15 -7 10 " +
  "M7 13 C8 2 11 -8 17 -7 C23 -6 22 6 18 22 " +
  "M20 20 C23 8 27 2 32 4 C37 6 34 18 28 32 " +
  "M30 33 C34 26 39 24 42 27 C45 31 40 42 32 52 C27 60 22 66 15 71 L15 96";

export function Tangle({ delay = 0.9 }: { delay?: number }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const a = useTransform(scrollY, [0, 420], [1, reduce ? 1 : 0], { clamp: true });
  const d = useTransform(a, tanglePath);
  const handX = useTransform(a, (v) => 990 + (1 - v) * 46);
  const handR = useTransform(a, [1, 0], [0, 7]);

  return (
    <svg className="tangle" viewBox="0 0 1000 84" aria-hidden="true">
      <defs>
        <linearGradient id="tangle-ink" x1="0" x2="1000" y1="0" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fd8804" />
          <stop offset="0.3" stopColor="#e13e07" />
          <stop offset="0.62" stopColor="#ec97ae" />
          <stop offset="1" stopColor="#454b95" />
        </linearGradient>
      </defs>
      <motion.path
        d={d}
        fill="none"
        stroke="url(#tangle-ink)"
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2.2, ease: [0.45, 0, 0.2, 1], delay }}
      />
      <motion.g style={{ x: handX, y: 41, rotate: handR, scale: 1.15, originX: "0px", originY: "0px" }}>
        <motion.path
          className="tangle-hand"
          d={HAND}
          fill="none"
          strokeWidth={2.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.1, ease: "easeOut", delay: delay + 1.9 }}
        />
      </motion.g>
    </svg>
  );
}
