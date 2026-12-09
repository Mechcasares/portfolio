"use client";

import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { site } from "@/content/site";

/** A small desk collage beside the title. Each scrap drifts at its own speed on scroll. */
export function HeroCollage() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const k = reduce ? 0 : 1;
  const card = { y: useTransform(scrollYProgress, [0, 1], [0, -60 * k]) };
  const shot = {
    y: useTransform(scrollYProgress, [0, 1], [0, -130 * k]),
    rotate: useTransform(scrollYProgress, [0, 1], [0, -3 * k]),
  };
  const photo = {
    y: useTransform(scrollYProgress, [0, 1], [0, -200 * k]),
    rotate: useTransform(scrollYProgress, [0, 1], [0, 4 * k]),
  };
  const note = {
    y: useTransform(scrollYProgress, [0, 1], [0, -290 * k]),
    rotate: useTransform(scrollYProgress, [0, 1], [0, 6 * k]),
  };

  const pop = (delay: number) => ({
    initial: { opacity: 0, y: 24, scale: 0.96 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: { delay, type: "spring" as const, stiffness: 160, damping: 18 },
  });

  return (
    <div ref={ref} className="collage" aria-hidden="true">
      <motion.div className="collage-layer collage-card" style={card}>
        <motion.div className="index-card" {...pop(0.5)}>
          <p className="ic-head">Untangling, case by case</p>
          <p className="ic-label">Designer</p>
          <p className="ic-hand">{site.name}</p>
          <p className="ic-label">Currently</p>
          <p className="ic-type">{site.current.role}, {site.current.short}</p>
          <div className="ic-cols">
            <div>
              <p className="ic-label">Based in</p>
              <p className="ic-type">{site.location}</p>
            </div>
            <div>
              <p className="ic-label">Works in</p>
              <p className="ic-type">Figma, code</p>
            </div>
          </div>
        </motion.div>
      </motion.div>

      <motion.div className="collage-layer collage-shot" style={shot}>
        <motion.div className="scrap scrap--shot" {...pop(0.8)}>
          <Image src="/images/ping/cover.png" alt="" width={520} height={390} sizes="240px" />
        </motion.div>
      </motion.div>

      <motion.div className="collage-layer collage-photo" style={photo}>
        <motion.div className="scrap scrap--photo" {...pop(0.65)}>
          <span className="clip" />
          <Image src="/images/about/mercedes.jpg" alt="" width={360} height={450} sizes="200px" priority />
        </motion.div>
      </motion.div>

      <motion.div className="collage-layer collage-note" style={note}>
        <motion.p className="collage-hand" {...pop(1.1)}>
          <svg viewBox="0 0 46 36" className="collage-arrow"><path d="M40 33 C 26 30, 18 20, 20 4 M20 4 L 12 12 M20 4 L 28 10" /></svg>
          hi, that&rsquo;s me
        </motion.p>
      </motion.div>
    </div>
  );
}
