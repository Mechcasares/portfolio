"use client";

import { useEffect, useState } from "react";

// The hero's moving word. Server render is the real text, and screen readers
// always get the real title.

/** One word that keeps changing, like someone editing by hand: scribble it out, wipe it, write the next one. */
type Phase = "shown" | "strike" | "erase" | "write";
function CyclingWord({ words, className = "", hold = 3000 }: { words: string[]; className?: string; hold?: number }) {
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState<Phase>("shown");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || words.length < 2) return;
    let id = 0;
    const wait = (ms: number, fn: () => void) => { id = window.setTimeout(fn, ms); };
    const cycle = () => {
      if (document.hidden) return wait(hold, cycle);
      setPhase("strike");
      wait(520, () => {
        setPhase("erase");
        wait(420, () => {
          setI((n) => (n + 1) % words.length);
          setPhase("write");
          wait(900, () => {
            setPhase("shown");
            wait(hold, cycle);
          });
        });
      });
    };
    wait(hold, cycle);
    return () => window.clearTimeout(id);
  }, [words, hold]);

  return (
    <span className={`typed is-${phase} ${className}`}>
      <span className="typed-ink">{words[i]}</span>
      <svg className="typed-strike" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true">
        <path d="M2 12 C14 6 22 15 34 9 S56 14 68 8 S88 13 98 9" pathLength={1} />
      </svg>
    </span>
  );
}

/** The hero title. Only the *word* moves: it cycles through a few ways to say complicated. */
export function ScrambleTitle({ text, words }: { text: string; words: string[] }) {
  const plain = text.replace(/\*/g, "");
  const parts = text.split(/(\*[^*]+\*)/);
  return (
    <span className="scr-title">
      <span className="sr-only">{plain}</span>
      <span aria-hidden="true">
        {parts.map((p, i) =>
          p.startsWith("*") ? <CyclingWord key={i} words={[p.slice(1, -1), ...words]} className="word--hand" /> : <span key={i}>{p}</span>,
        )}
      </span>
    </span>
  );
}
