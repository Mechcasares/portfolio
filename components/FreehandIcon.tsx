"use client";

import { useRef } from "react";
import { useInView } from "motion/react";
import { freehand } from "@/lib/freehand";

// A Streamline Freehand icon that inks in from left to right once it is on screen,
// like a quick pen sketch. The wipe itself is a CSS transition on the svg clip-path.
export function FreehandIcon({ name, className, delay = 0 }: { name: string; className?: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  return (
    <span
      ref={ref}
      className={`fh-icon${inView ? " is-in" : ""} ${className ?? ""}`}
      style={{ transitionDelay: `${delay}s` }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" dangerouslySetInnerHTML={{ __html: freehand[name] }} />
    </span>
  );
}
