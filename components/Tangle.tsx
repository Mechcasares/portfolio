"use client";
// Every doodle on the site renders at about 2.4px, so lines share one pen.

import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";

// A pen line that starts as a scribbled knot and ends in a hand. As you scroll, the hand pulls:
// the end near the hand unravels first, then the knot comes undone into one straight line.
function tanglePath(a: number) {
  const N = 520, loops = 14, cx = 165, cy = 40;
  const pts: string[] = [];
  const clamp = (v: number) => Math.max(0, Math.min(1, v));
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const th = t * loops * Math.PI * 2 + Math.sin(t * 13) * 0.6;
    const r = 36 * (0.62 + 0.38 * Math.sin(t * 17.3 + 1.1)) * (0.85 + 0.15 * Math.sin(t * 41));
    const ox = Math.sin(t * 5.1) * 95 + Math.cos(t * 9.7) * 28;
    const oy = Math.cos(t * 4.3) * 8 + Math.sin(t * 11.2) * 5;
    let kx = cx + ox + r * 1.45 * Math.cos(th);
    let ky = cy + oy + r * Math.sin(th);
    // ease the last part of the knot out to the right, toward the straight line
    const exit = clamp((t - 0.86) / 0.14);
    const e = exit * exit * (3 - 2 * exit);
    kx = kx + (400 + 60 * exit - kx) * e;
    ky = ky + (41 - ky) * e;
    const sx = 10 + t * 410, sy = 41;
    const k = clamp(a * 1.5 - t * 0.5);
    const s = k * k * (3 - 2 * k);
    pts.push(`${(sx + (kx - sx) * s).toFixed(1)} ${(sy + (ky - sy) * s).toFixed(1)}`);
  }
  const pull = (1 - a) * 46;
  return `M${pts.join(" L")} C 560 44, 800 38, ${(990 + pull).toFixed(1)} 41`;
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
