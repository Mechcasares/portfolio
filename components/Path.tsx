"use client";

import { motion } from "motion/react";
import { site } from "@/content/site";
import { DoodleIcon } from "./DoodleIcon";
import { Circled } from "./hand";

export function Path() {
  const { path, sum } = site.about;
  return (
    <div className="path" aria-labelledby="path-title">
      <div className="path-head">
        <p id="path-title" className="mono">How I got here</p>
        <p className="path-flow mono" aria-hidden="true">
          then <span className="path-flow-arrow">→</span> <strong>now</strong>
        </p>
      </div>

      <ol className="chapters" tabIndex={0} aria-label="How I got here, from my first job to today">
        {path.map((c, i) => (
          <motion.li
            key={c.stage}
            className={`ch${c.now ? " ch--now" : ""}`}
            initial={{ opacity: 0, y: -14, scale: 1.08 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ type: "spring", stiffness: 240, damping: 20, delay: i * 0.1 }}
          >
            <span className="ch-tape" aria-hidden="true" />
            <span className="ch-era">{c.era}</span>
            <h3 className="ch-name">{c.now ? <Circled seed={11} delay={0.6}>{c.stage}</Circled> : c.stage}</h3>
            <DoodleIcon name={c.art} className="ch-art" delay={0.2 + i * 0.08} />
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
