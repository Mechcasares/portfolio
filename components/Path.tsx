"use client";

import { motion } from "motion/react";
import { site } from "@/content/site";
import { FreehandIcon } from "./FreehandIcon";

export function Path() {
  const { path, sum } = site.about;
  return (
    <div className="path" aria-labelledby="path-title">
      <div className="path-head">
        <p id="path-title" className="code-label">// how I got here</p>
        <p className="path-flow" aria-hidden="true">
          then <span className="path-flow-arrow">→</span> <strong>now</strong>
        </p>
      </div>

      <ol className="chapters">
        {path.map((c, i) => (
          <motion.li
            key={c.stage}
            className={`ch${c.now ? " ch--now" : ""}`}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="ch-node" aria-hidden="true" />
            <FreehandIcon name={c.art} className="ch-art" delay={0.2 + i * 0.08} />
            <span className="ch-era">{c.era}</span>
            <h4 className="ch-name">
              {c.stage}
              {c.now && <span className="ch-now">now</span>}
            </h4>
            <p className="ch-body">{c.body}</p>
            <span className="ch-adds">+ {c.adds}</span>
          </motion.li>
        ))}
      </ol>

      <p className="path-sum">
        <span className="path-sum-eq" aria-hidden="true">=</span>
        <span>
          {sum.map((s, i) => (
            <span key={s}>
              {i > 0 && <span className="path-sum-plus"> + </span>}
              <strong>{s}</strong>
            </span>
          ))}
        </span>
      </p>
    </div>
  );
}
