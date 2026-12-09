"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { site } from "@/content/site";
import { roughLine, roughRect, roughEllipse } from "@/lib/rough";

// The first step of any project: pencil, paper and a brain dump on sticky notes.
// Notes can be moved around (like an affinity map) and the paper takes ink:
// with a mouse or pen, visitors can sketch on it.

type Pt = [number, number];

// Smooth a freehand stroke through the midpoints of its samples.
function toPath(pts: Pt[]) {
  if (pts.length < 2) return pts.length ? `M${pts[0][0]} ${pts[0][1]} l0.1 0` : "";
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2;
    const my = (pts[i][1] + pts[i + 1][1]) / 2;
    d += ` Q${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
  }
  const last = pts[pts.length - 1];
  return `${d} L${last[0].toFixed(1)} ${last[1].toFixed(1)}`;
}

// A tiny phone wireframe for the sketch note, drawn in pencil.
const wire = [
  roughRect(34, 8, 52, 84, 3, 1),
  roughLine(42, 22, 74, 22, 4, 0.4),
  roughLine(42, 32, 66, 32, 5, 0.4),
  roughRect(42, 44, 36, 20, 6, 1),
  roughEllipse(60, 80, 13, 5, 7, 1.08),
];

export function Desk() {
  const board = useRef<HTMLDivElement>(null);
  const [strokes, setStrokes] = useState<string[]>([]);
  const [live, setLive] = useState<Pt[] | null>(null);
  const [canDraw, setCanDraw] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const update = () => setCanDraw(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const at = (e: PointerEvent): Pt => {
    const r = board.current!.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };

  const down = (e: PointerEvent<HTMLDivElement>) => {
    if (!canDraw || e.target !== e.currentTarget) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setLive([at(e)]);
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (!live) return;
    const p = at(e);
    const [lx, ly] = live[live.length - 1];
    if (Math.hypot(p[0] - lx, p[1] - ly) > 2) setLive([...live, p]);
  };
  const up = () => {
    if (live && live.length > 1) setStrokes((s) => [...s, toPath(live)]);
    setLive(null);
  };

  const notes = site.hero.notes;

  return (
    <div className="desk">
      <div
        ref={board}
        className={`desk-paper${canDraw ? " can-draw" : ""}`}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
      >
        <svg className="desk-ink pen" aria-hidden="true">
          {strokes.map((d, i) => (
            <path key={i} d={d} />
          ))}
          {live && <path d={toPath(live)} />}
        </svg>

        {notes.map((n, i) => (
          <motion.div
            key={n.text}
            className={`sticky${n.kind === "title" ? " sticky--title" : ""}`}
            style={{ left: n.x, top: n.y }}
            initial={{ opacity: 0, scale: 1.18, rotate: n.r * 2, y: -14 }}
            animate={{ opacity: 1, scale: 1, rotate: n.r, y: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.5 + i * 0.12 }}
            drag
            dragConstraints={board}
            dragElastic={0.08}
            dragMomentum={false}
            whileDrag={{ scale: 1.06, rotate: 0, zIndex: 5, boxShadow: "0 18px 30px rgba(20, 20, 19, 0.18)" }}
          >
            {n.kind === "title" ? (
              <>
                <span className="sticky-label">{n.label}</span>
                <span className="sticky-hand">{n.text}</span>
                <span className="sticky-stamp">{n.stamp}</span>
              </>
            ) : n.kind === "sketch" ? (
              <>
                <svg className="sticky-wire pencil" viewBox="0 0 120 100" aria-hidden="true">
                  {wire.map((d, j) => (
                    <path key={j} d={d} />
                  ))}
                </svg>
                <span className="sticky-hand sticky-hand--small">{n.text}</span>
              </>
            ) : (
              <span className={`sticky-hand${n.mark ? " is-marked" : ""}`}>{n.text}</span>
            )}
          </motion.div>
        ))}

        <motion.p
          className="desk-hint note"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.6 }}
          aria-hidden="true"
        >
          {canDraw ? site.hero.hint : site.hero.hintTouch}
        </motion.p>
        {strokes.length > 0 && (
          <button type="button" className="desk-clear mono" onClick={() => setStrokes([])}>
            clear
          </button>
        )}
      </div>
    </div>
  );
}
