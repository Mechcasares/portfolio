"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// Text scramble: letters shuffle through random glyphs and settle left to right.
// Server render is the real text, and screen readers always get the real text.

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

/** One word that keeps changing: it scrambles from one word into the next, settling left to right. */
function CyclingWord({ words, className = "", hold = 2600, duration = 650 }: { words: string[]; className?: string; hold?: number; duration?: number }) {
  const [target, setTarget] = useState(words[0]);
  const [live, setLive] = useState(words[0]);
  const raf = useRef(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || words.length < 2) return;
    let i = 0;
    let from = words[0];
    const morph = (to: string) => {
      const start = performance.now();
      const n = Math.max(from.length, to.length);
      setTarget(to);
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const settled = Math.floor(t * n);
        const len = Math.round(from.length + (to.length - from.length) * t);
        let s = "";
        for (let k = 0; k < len; k++) s += k < settled ? (to[k] ?? "") : GLYPHS[(Math.random() * 26) | 0];
        setLive(t < 1 ? s : to);
        if (t < 1) raf.current = requestAnimationFrame(tick);
        else from = to;
      };
      raf.current = requestAnimationFrame(tick);
    };
    const id = window.setInterval(() => {
      if (document.hidden) return;
      i = (i + 1) % words.length;
      morph(words[i]);
    }, hold + duration);
    return () => {
      window.clearInterval(id);
      cancelAnimationFrame(raf.current);
    };
  }, [words, hold, duration]);

  return <Slot real={target} live={live} className={className} />;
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
