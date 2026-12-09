"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// Text scramble: letters shuffle through random glyphs and settle left to right.
// Plays on mount (optional) and again on hover. Server render is the real text,
// and screen readers always get the real text.

const GLYPHS = "abcdefghijklmnopqrstuvwxyz#%&*+=?/<>";

export function useScramble(text: string, { duration = 900, onMount = false, delay = 0 } = {}) {
  const [out, setOut] = useState(text);
  const raf = useRef(0);
  const reduced = useRef(false);

  const play = useCallback(() => {
    if (reduced.current) return;
    cancelAnimationFrame(raf.current);
    const start = performance.now();
    const n = text.length;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const settled = Math.floor(t * n);
      let s = "";
      for (let i = 0; i < n; i++) {
        const c = text[i];
        s += i < settled || c === " " || c === "." ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0];
      }
      setOut(s);
      if (t < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  }, [text, duration]);

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!onMount) return;
    const id = window.setTimeout(play, delay * 1000);
    return () => {
      window.clearTimeout(id);
      cancelAnimationFrame(raf.current);
    };
  }, [onMount, delay, play]);

  return { out, play };
}

// The real word keeps its width (invisible), the scrambled one sits on top: no reflow.
function Slot({ real, live, className = "" }: { real: string; live: string; className?: string }) {
  return (
    <span className={`scr ${className}`} aria-hidden="true">
      <span className="scr-ghost">{real}</span>
      <span className="scr-live">{live}</span>
    </span>
  );
}

/** A single run of scrambling text, replayed on hover. */
export function Scramble({ text, className, onMount, delay, duration }: { text: string; className?: string; onMount?: boolean; delay?: number; duration?: number }) {
  const { out, play } = useScramble(text, { onMount, delay, duration });
  return (
    <span className={className} onMouseEnter={play}>
      <span className="sr-only">{text}</span>
      <Slot real={text} live={out} />
    </span>
  );
}

/** A title that scrambles in on load and again on hover. *word* is set by hand. */
export function ScrambleTitle({ text, delay = 0.2 }: { text: string; delay?: number }) {
  const plain = text.replace(/\*/g, "");
  const { out, play } = useScramble(plain, { onMount: true, delay, duration: 1100 });
  const words = text.split(" ");
  let offset = 0;
  return (
    <span className="scr-title" onMouseEnter={play}>
      <span className="sr-only">{plain}</span>
      {words.map((w, i) => {
        const hand = /^\*.*\*[.,]?$/.test(w);
        const real = w.replace(/\*/g, "");
        const live = out.slice(offset, offset + real.length);
        offset += real.length + 1;
        return (
          <span key={i}>
            <Slot real={real} live={live} className={hand ? "word--hand" : ""} />
            {i < words.length - 1 ? " " : null}
          </span>
        );
      })}
    </span>
  );
}
