"use client";

import { useEffect, useState } from "react";

// The hero's moving word. Server render is the real text, and screen readers
// always get the real title.

/** One word that keeps changing, like someone retyping it: backspace, then type the next one. */
function CyclingWord({ words, className = "", hold = 2800, typeMs = 85, eraseMs = 45 }: { words: string[]; className?: string; hold?: number; typeMs?: number; eraseMs?: number }) {
  const [live, setLive] = useState(words[0]);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || words.length < 2) return;
    let i = 0;
    let text = words[0];
    let id = 0;
    const wait = (ms: number, fn: () => void) => { id = window.setTimeout(fn, ms); };
    const erase = () => {
      setTyping(true);
      if (text.length > 0) {
        text = text.slice(0, -1);
        setLive(text);
        wait(eraseMs, erase);
      } else {
        i = (i + 1) % words.length;
        wait(220, type);
      }
    };
    const type = () => {
      const next = words[i];
      if (text.length < next.length) {
        text = next.slice(0, text.length + 1);
        setLive(text);
        wait(typeMs + Math.random() * 50, type);
      } else {
        setTyping(false);
        wait(hold, () => (document.hidden ? wait(hold, erase) : erase()));
      }
    };
    wait(hold, erase);
    return () => window.clearTimeout(id);
  }, [words, hold, typeMs, eraseMs]);

  return (
    <span className={`typed ${className}`}>
      {live || "\u200b"}
      <span className={`caret${typing ? " is-typing" : ""}`} aria-hidden="true" />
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
