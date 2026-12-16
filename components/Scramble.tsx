"use client";

import { useEffect, useState } from "react";

// The hero's moving word. Server render is the real text, and screen readers
// always get the real title.

/** One word that changes a few times: it is wiped out and the next one is written in, underlined. It stops on the last word. */
type Phase = "shown" | "erase" | "write";
function CyclingWord({ words, className = "", hold = 1300 }: { words: string[]; className?: string; hold?: number }) {
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState<Phase>("shown");

  useEffect(() => {
    if (words.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setI(words.length - 1);
      return;
    }
    let id = 0;
    let cur = 0;
    const wait = (ms: number, fn: () => void) => { id = window.setTimeout(fn, ms); };
    const cycle = () => {
      if (document.hidden) return wait(hold, cycle);
      setPhase("erase");
      wait(320, () => {
        cur += 1;
        setI(cur);
        setPhase("write");
        wait(700, () => {
          setPhase("shown");
          if (cur < words.length - 1) wait(hold, cycle);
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
  // Screen readers get the sentence the animation lands on.
  const plain = text.replace(/\*[^*]+\*/, words.length ? words[words.length - 1] : "$&").replace(/\*/g, "");
  const parts = text.split(/(\*[^*]+\*)/);
  return (
    <span className="scr-title">
      <span className="sr-only">{plain}</span>
      <span aria-hidden="true">
        {(() => {
          // Every word lights up from faint to ink on load, one after the other, like the intro below.
          let n = 0;
          const lit = (k: number) => ({ animationDelay: `${0.15 + k * 0.09}s` });
          return parts.map((p, i) =>
            p.startsWith("*") ? (
              <span key={i} className="lit lit--block" style={lit(n++)}>
                <CyclingWord words={[p.slice(1, -1), ...words]} className="word--hand" />
              </span>
            ) : (
              p.split(/(\s+)/).map((w, j) =>
                /^\s*$/.test(w) ? w : <span key={`${i}-${j}`} className="lit" style={lit(n++)}>{w}</span>,
              )
            ),
          );
        })()}
      </span>
    </span>
  );
}
