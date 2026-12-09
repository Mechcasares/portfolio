"use client";

import { useEffect, useState } from "react";

// The hero's moving word. Server render is the real text, and screen readers
// always get the real title.

/**
 * One word that keeps changing, like someone editing by hand. A word is either underlined or crossed out,
 * never both: the underline lifts, a line crosses the word out, the crossed word steps aside small,
 * and the next word is written in underlined.
 */
type Phase = "shown" | "unline" | "strike" | "write";
function CyclingWord({ words, className = "", hold = 3000 }: { words: string[]; className?: string; hold?: number }) {
  const [i, setI] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [phase, setPhase] = useState<Phase>("shown");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || words.length < 2) return;
    let id = 0;
    let cur = 0;
    const wait = (ms: number, fn: () => void) => { id = window.setTimeout(fn, ms); };
    const cycle = () => {
      if (document.hidden) return wait(hold, cycle);
      setPhase("unline");
      wait(450, () => {
        setPhase("strike");
        wait(900, () => {
          setPrev(cur);
          cur = (cur + 1) % words.length;
          setI(cur);
          setPhase("write");
          wait(1000, () => {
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
      {prev !== null && <span key={`p${prev}`} className="typed-prev">{words[prev]}</span>}
      <span key={`c${i}`} className="typed-ink">{words[i]}</span>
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
