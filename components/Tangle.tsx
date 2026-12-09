"use client";
// Every doodle on the site renders at about 2.4px, so lines share one pen.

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

// Drawn around its grip: the index curls into a loop at (0, 4) and the thread ends inside it.
const HAND =
  "M-10 112 L-10 84 C-22 76 -27 58 -22 42 C-19 32 -14 25 -9 20 C-15 13 -14 -4 -4 -7 C6 -10 13 -2 12 6 C11 14 3 17 -3 14 M8 15 C6 -2 11 -21 19 -23 C27 -24 30 -8 24 20 M23 22 C25 5 31 -10 37 -10 C44 -10 44 6 34 30 M33 33 C38 19 45 11 50 13 C56 16 52 30 41 44 C37 56 31 66 25 76 L25 112";

export function Tangle({ delay = 0.9 }: { delay?: number }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const a = useTransform(scrollY, [0, 420], [1, reduce ? 1 : 0], { clamp: true });
  const d = useTransform(a, tanglePath);
  const handX = useTransform(a, (v) => 990 + (1 - v) * 46);
  const handR = useTransform(a, [1, 0], [0, 7]);

  return (
    <svg className="tangle" viewBox="0 0 1000 84" aria-hidden="true">
      <motion.path
        d={d}
        fill="none"
        stroke="var(--ink)"
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2.2, ease: [0.45, 0, 0.2, 1], delay }}
      />
      <motion.g style={{ x: handX, y: 37, rotate: handR, scale: 1.15, originX: "0px", originY: "0px" }}>
        <motion.path
          className="tangle-hand"
          d={HAND}
          fill="none"
          strokeWidth={1.9}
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
