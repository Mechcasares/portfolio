"use client";

import { useRef } from "react";
import { useInView } from "motion/react";
import { doodleBlobs, doodleFills, doodles } from "@/lib/doodles";

// A hand-drawn icon in the site's one pen. It inks in from left to right once it is
// on screen; the wipe is a CSS transition on the svg clip-path.
export function DoodleIcon({ name, className, delay = 0 }: { name: string; className?: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  return (
    <span
      ref={ref}
      className={`fh-icon${inView ? " is-in" : ""} ${className ?? ""}`}
      style={{ transitionDelay: `${delay}s` }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 48 48">
        <path d={doodleBlobs[name]} className="doodle-blob" />
        {doodleFills[name] && <path d={doodleFills[name]} className="doodle-fill" />}
        <path d={doodles[name]} className="doodle-stroke" />
      </svg>
    </span>
  );
}
