"use client";

import { useEffect, useState } from "react";

// The hero's moving word. Server render is the real text, and screen readers
// always get the real title.

/** One word that keeps changing: it is wiped out and the next one is written in, underlined. */
type Phase = "shown" | "erase" | "write";
function CyclingWord({ words, className = "", hold = 3200 }: { words: string[]; className?: string; hold?: number }) {
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState<Phase>("shown");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || words.length < 2) return;
    let id = 0;
    const wait = (ms: number, fn: () => void) => { id = window.setTimeout(fn, ms); };
    const cycle = () => {
      if (document.hidden) return wait(hold, cycle);
      setPhase("erase");
      wait(450, () => {
        setI((n) => (n + 1) % words.length);
        setPhase("write");
        wait(1000, () => {
          setPhase("shown");
          wait(hold, cycle);
        });
      });
    };
    wait(hold, cycle);
    return () => window.clearTimeout(id);
  }, [words, hold]);

  return (
    <span className={`typed is-${phase} ${className}`}>
      <span key={i} className="typed-ink">{words[i]}</span>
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
