"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";

// Messages that light up word by word while the section is pinned.
// Screen readers get the plain sentences; the animated words are decorative.

type Word = { text: string; key: boolean; line: number; joined?: boolean };

function toWords(messages: string[]): Word[] {
  const out: Word[] = [];
  messages.forEach((m, line) => {
    m.split(/(\*\*[^*]+\*\*)/).forEach((part) => {
      const key = part.startsWith("**");
      part
        .replace(/\*\*/g, "")
        .split(/\s+/)
        .filter(Boolean)
        .forEach((text, k, arr) => {
          const prev = out[out.length - 1];
          // Highlighted words that continue the same phrase keep one unbroken underline
          const joined = key && k < arr.length - 1;
          if (/^[.,!?;:]+$/.test(text) && prev) prev.text += text;
          else out.push({ text, key, line, joined });
        });
    });
  });
  return out;
}

function RevealWord({ word, i, total, progress }: { word: Word; i: number; total: number; progress: MotionValue<number> }) {
  // The reveal runs over the first 85% of the scroll, so the last words get a moment to sit.
  const start = (i / total) * 0.85;
  const end = start + 0.85 / total;
  const opacity = useTransform(progress, [start, end], [0.14, 1]);
  const bar = useTransform(progress, [end, end + 0.06], ["0% 0.16em", "100% 0.16em"]);
  return (
    <motion.span className={`mf-word${word.key ? " mf-key" : ""}${word.joined ? " mf-joined" : ""}`} style={{ opacity, ...(word.key ? { backgroundSize: bar } : {}) }}>
      {word.text}
    </motion.span>
  );
}

export function Manifesto({ messages }: { messages: string[] }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // A plain JS copy of the progress. Motion would otherwise hand opacity to a native scroll timeline, which maps this pinned range wrong.
  const progress = useTransform(scrollYProgress, (v) => v);
  const words = toWords(messages);
  const lines = messages.map((_, l) => words.map((w, i) => ({ w, i })).filter(({ w }) => w.line === l));

  return (
    <section ref={ref} className={`manifesto${reduce ? " is-static" : ""}`} aria-label="About Mercedes">
      <div className="mf-pin container">
        <p className="sr-only">{messages.map((m) => m.replace(/\*\*/g, "")).join(" ")}</p>
        <div className="mf-text" aria-hidden="true">
          {lines.map((ws, l) => (
            <p key={l} className="mf-line">
              {ws.map(({ w, i }) =>
                reduce ? (
                  <span key={i} className={`mf-word${w.key ? " mf-key" : ""}${w.joined ? " mf-joined" : ""}`}>{w.text}</span>
                ) : (
                  <RevealWord key={i} word={w} i={i} total={words.length} progress={progress} />
                ),
              )}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
